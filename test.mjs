import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/google-chrome",
  args: [
    "--no-sandbox",
    "--enable-unsafe-swiftshader",
    "--use-angle=swiftshader",
  ],
});
const errors = [];
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    locale: "ru-RU",
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
    console.log(m.type(), m.text().slice(0, 320));
  });
  // Treat unversioned assets as stale: an upgrade must not request them.
  const stale = [];
  await page.route(/\/(scene\.js|style\.css)$/, (route) => {
    stale.push(route.request().url());
    return route.abort();
  });
  await page.goto(process.argv[2] || "http://127.0.0.1:8080/", {
    waitUntil: "networkidle",
  });
  const snap = async (name) => {
    if (process.env.SHOTS)
      await page.screenshot({
        path: process.env.SHOTS + "/" + name + ".jpg",
        quality: 90,
      });
  };
  assert.deepEqual(stale, []);
  const base = page.url();
  const language = async (lang) => {
    assert.equal(await page.locator("html").getAttribute("lang"), lang);
    assert.equal(
      await page.locator("#languages [aria-pressed=true]").getAttribute("lang"),
      lang,
    );
    assert.equal(
      await page.locator("#home").getAttribute("title"),
      lang === "ru" ? "Исходный ракурс" : "Reset view",
    );
    assert.equal(await page.locator("nav button").count(), 8);
    assert.equal(await page.locator("#pins b").count(), 4);
    const texts = await page
      .locator("[data-ru],nav button,#pins b,aside h2,aside p")
      .evaluateAll((nodes) =>
        nodes.map(
          (n) =>
            n.getAttribute("aria-label") ||
            n.getAttribute("content") ||
            n.textContent,
        ),
      );
    if (lang === "en") assert.doesNotMatch(texts.join(" "), /[а-яё]/i);
    else
      for (const text of texts) if (text.trim()) assert.match(text, /[а-яё]/i);
  };
  const choose = (lang) => page.click(`#languages [lang=${lang}]`);
  await language("en");
  await snap("main");
  assert(await page.locator("#loading").isHidden());
  const image = () =>
    page.screenshot({ clip: { x: 420, y: 170, width: 680, height: 470 } });
  const initial = await image();
  await page.mouse.move(620, 410);
  await page.mouse.down();
  await page.mouse.move(730, 510, { steps: 4 });
  await page.mouse.up();
  assert(!initial.equals(await image()));
  await page.click("#home");
  await page.click("#plus");
  assert(!initial.equals(await image()));
  await page.click("#home");
  await page.click("[data-mode=hull]");
  await snap("hull");
  await page.click("[data-mode=frame]");
  await snap("frame");
  await page.click("[data-mode=cut]");
  await page.click("#side");
  await snap("side");
  for (let i = 0; i < 8; i++) {
    await page.locator("nav button").nth(i).click();
    assert(await page.locator("aside").isVisible());
    await language("en");
    await snap("stop" + i);
    const link = page.url();
    await choose("ru");
    await language("ru");
    assert.equal(page.url(), link);
    await choose("en");
    assert.equal(page.url(), link);
  }
  assert(page.url().endsWith("#collector"));
  await page.reload();
  await page.waitForSelector("aside");
  assert.equal(await page.locator("#title").textContent(), "Bussard collector");
  await page.click("[data-mode=frame]");
  await page.click("#plus");
  const before = await image();
  await choose("ru");
  assert.equal(await page.locator("#title").textContent(), "Коллектор");
  assert.equal(
    await page.locator("[data-mode=frame]").getAttribute("aria-pressed"),
    "true",
  );
  assert(before.equals(await image()), "Camera changed with language");
  await page.reload({ waitUntil: "networkidle" });
  await language("ru");
  assert.equal(await page.locator("#title").textContent(), "Коллектор");
  await page.goto(base + "?lang=en#bridge", { waitUntil: "networkidle" });
  await language("en");
  assert.equal(await page.locator("#title").textContent(), "Bridge");
  await choose("ru");
  assert(page.url().endsWith("?lang=ru#bridge"));
  await page.goto(base + "?lang=ru#hangar", { waitUntil: "networkidle" });
  await language("ru");
  assert.equal(await page.locator("#title").textContent(), "Ангар");
  await choose("en");
  await language("en");

  await page.click("#home");
  await page.setViewportSize({ width: 390, height: 844 });
  await snap("mobile");
  await choose("ru");
  await snap("mobileRU");
  await choose("en");
  await page.locator("nav button").nth(0).click();
  await snap("mobileBridge");
  await page.click("#close");
  await page.click("#info");
  assert(await page.locator("#about").isVisible());
  await snap("about");
  await page.click("#dismiss");
  await page.setViewportSize({ width: 320, height: 640 });
  await snap("narrow");
  assert(
    await page.evaluate(
      () =>
        document.querySelector("header div").getBoundingClientRect().right <=
        document.querySelector(".actions").getBoundingClientRect().left,
    ),
  );

  await page.setViewportSize({ width: 340, height: 624 });
  await page.evaluate(() =>
    document.documentElement.style.setProperty("--bottom-inset", "34px"),
  );
  for (const lang of ["ru", "en"]) {
    await choose(lang);
    await language(lang);
    const collisions = await page.evaluate(() => {
      const controls = [
        ...document.querySelectorAll(
          "#tools,#side,#crew,#modes,nav,#languages,header>div:first-child,.pin:not([hidden]) b",
        ),
      ];
      const overlaps = [];
      for (const [i, node] of controls.entries()) {
        const a = node.getBoundingClientRect();
        for (const other of controls.slice(i + 1)) {
          const b = other.getBoundingClientRect();
          if (
            a.left < b.right &&
            a.right > b.left &&
            a.bottom > b.top &&
            a.top < b.bottom
          )
            overlaps.push([node.innerText, other.innerText]);
        }
      }
      return overlaps;
    });
    assert.deepEqual(collisions, []);
    assert.equal(await page.locator(".pin:not([hidden])").count(), 4);
    await snap("compact-" + lang);
  }
  await page.click("[data-mode=frame]");
  assert.equal(
    await page.locator("[data-mode=frame]").getAttribute("aria-pressed"),
    "true",
  );
  await page.click("#side");
  await page.click("[data-mode=cut]");
  await page.evaluate(() =>
    document.documentElement.style.removeProperty("--bottom-inset"),
  );
  await page.setViewportSize({ width: 844, height: 390 });
  await snap("landscape");
  assert.deepEqual(errors, []);
  console.log(
    "OK: default EN, RU, saved choice, URL overrides, camera preserved, 3 modes, 8 stops, 5 viewports, versioned assets, compact toolbar",
  );
} finally {
  await browser.close();
}
