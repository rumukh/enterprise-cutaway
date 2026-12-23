import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";

const base =
  process.argv[2] || pathToFileURL("dist/Enterprise-NCC-1701.html").href;
const offline = base.startsWith("file:");
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/google-chrome",
  args: [
    "--no-sandbox",
    "--enable-unsafe-swiftshader",
    "--use-angle=swiftshader",
  ],
});
try {
  if (offline) {
    const page = await browser.newPage({ offline: true });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.setContent(
      '<iframe width="740" height="700" sandbox="allow-scripts"></iframe>',
    );
    await page.evaluate(
      (html) => {
        document.querySelector("iframe").srcdoc = html;
      },
      readFileSync(new URL(base), "utf8"),
    );
    const ui = page.frameLocator("iframe");
    await ui.locator("nav button").first().click();
    await ui.locator("#close").click();
    await ui.locator("#languages [lang=ru]").click();
    await ui.locator("#crew").click();
    await ui.locator("[data-shot=sickbay]").click();
    assert.deepEqual(errors, []);
    assert.equal(await ui.locator("#title").textContent(), "Медотсек");
    await ui.locator("#next-detail").click();
    assert.equal(await ui.locator("#title").textContent(), "Лаборатория");
    await ui
      .locator("html[data-crew=aboard]")
      .waitFor({ state: "attached", timeout: 90000 });
    await ui.locator("#close").click();
    assert(await ui.locator("aside").isHidden());
    assert.deepEqual(errors, []);
    console.log(
      "OK: offline sandboxed srcdoc, sections, language, close-ups, next and reset",
    );
    await page.close();
  }
  for (const [width, height, touch] of [
    [1280, 800, false],
    [390, 844, true],
  ]) {
    const errors = [],
      images = new Set();
    const page = await browser.newPage({
      viewport: { width, height },
      isMobile: touch,
      hasTouch: touch,
      deviceScaleFactor: touch ? 1.5 : 1,
      offline,
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("request", (r) => {
      if (offline && /^https?:/.test(r.url())) errors.push(r.url());
    });
    const hit = (s) => (touch ? page.tap(s) : page.click(s));
    const lang = touch ? "ru" : "en";
    // Everybody dressed, the still developed: from here on the picture no longer changes.
    const settle = () =>
      page.waitForSelector("html[data-crew=aboard][data-still=ready]", {
        state: "attached",
        timeout: 90000,
      });
    const snap = async (name) => {
      if (!process.env.SHOTS) return;
      await settle();
      await page.screenshot({
        path: `${process.env.SHOTS}/${width}-${name}.png`,
      });
    };
    const picture = async () => {
      await settle();
      return createHash("sha256")
        .update(
          await page.screenshot({
            clip: {
              x: Math.floor(width * 0.2),
              y: Math.floor(height * 0.32),
              width: Math.floor(width * 0.6),
              height: Math.floor(height * 0.21),
            },
          }),
        )
        .digest("hex");
    };
    const checkTitle = async (shot) => {
      assert.equal(await page.locator("#title").textContent(), shot.text);
      assert(page.url().endsWith("/" + shot.id), page.url());
      assert.equal(
        await page.getAttribute("[data-shot][aria-pressed=true]", "data-shot"),
        shot.id,
      );
      assert.equal(await page.locator("aside").isVisible(), true);
      assert.equal(await page.locator("#directory").isVisible(), false);
    };
    await page.goto(base + "?samples=1&lang=" + lang + "#bridge");
    await page.waitForSelector("#loading", { state: "hidden" });
    assert.equal(await page.locator("html").getAttribute("lang"), lang);
    await snap("bridge");
    await hit("#home");
    await snap("overview");
    await hit("[data-mode=hull]");
    await hit("#crew");
    await snap("directory");
    const shots = await page.locator("[data-shot]").evaluateAll((bs) =>
      bs.map((b) => ({
        id: b.dataset.shot,
        text: b.lastElementChild.textContent,
      })),
    );
    assert.equal(shots.length, 20);
    assert.equal(new Set(shots.map((s) => s.id)).size, 20);
    for (const [i, shot] of shots.entries()) {
      if (i) await hit("#crew");
      const selector = `[data-shot="${shot.id}"]`;
      await page
        .locator(selector)
        .evaluate((b) => b.scrollIntoView({ block: "center" }));
      await hit(selector);
      await checkTitle(shot);
      assert.equal(
        await page.getAttribute("[data-mode=cut]", "aria-pressed"),
        "true",
      );
      const clip = await picture();
      assert(!images.has(clip), "Duplicate or blank view: " + shot.id);
      images.add(clip);
      await snap(shot.id);
    }
    await hit("#next-detail");
    await checkTitle(shots[0]);
    await hit("#prev-detail");
    await checkTitle(shots.at(-1));
    await page.keyboard.press("ArrowRight");
    await checkTitle(shots[0]);
    await page.keyboard.press("ArrowLeft");
    await checkTitle(shots.at(-1));
    await page.reload();
    await page.waitForSelector("aside");
    await checkTitle(shots.at(-1));
    await hit("#crew");
    await hit("#leave-directory");
    await checkTitle(shots.at(-1));
    const old = await picture();
    await hit(`#languages [lang=${touch ? "en" : "ru"}]`);
    assert.equal(await picture(), old, "Changing language moved the close-up");
    await hit("#plus");
    assert.notEqual(await picture(), old, "Cannot zoom");
    await hit("#minus");
    if (touch) {
      const session = await page.context().newCDPSession(page);
      const gesture = async (from, to) => {
        const image = await picture();
        const send = (type, points) =>
          session.send("Input.dispatchTouchEvent", {
            type,
            touchPoints: points.map(([x, y], id) => ({ x, y, id })),
          });
        await send("touchStart", from);
        await send("touchMove", to);
        await send("touchEnd", []);
        assert.notEqual(
          await picture(),
          image,
          "Touch gesture did not change the view",
        );
      };
      await gesture([[190, 352]], [[230, 380]]);
      await gesture(
        [
          [165, 383],
          [238, 385],
        ],
        [
          [126, 385],
          [275, 386],
        ],
      );
      await page.setViewportSize({ width: 844, height: 390 });
      await snap("landscape");
      assert(page.url().endsWith("/service"));
      await page.setViewportSize({ width: 340, height: 624 });
      await page.evaluate(() =>
        document.documentElement.style.setProperty("--bottom-inset", "34px"),
      );
      await hit("#languages [lang=ru]");
      await hit("#crew");
      await snap("compact-list");
      const broken = await page
        .locator("[data-shot]")
        .evaluateAll((bs) =>
          bs
            .filter(
              (b) =>
                b.scrollWidth > b.clientWidth + 1 ||
                b.firstElementChild.getBoundingClientRect().height > 17,
            )
            .map((b) => b.innerText),
        );
      assert.deepEqual(broken, []);
      await hit("[data-shot=chess]");
      await snap("compact-chess");
    }
    await hit("#close");
    assert(!page.url().includes("#"));
    assert(await page.locator("aside").isHidden());
    assert.deepEqual(errors, []);
    console.log(
      "OK:",
      width,
      touch ? "touch" : "desktop",
      images.size,
      "different close-ups, links, paging, language, controls",
      offline ? "offline" : "served",
    );
    await page.close();
  }
} finally {
  await browser.close();
}
