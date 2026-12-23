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
  // Remember every canvas something is painted on: see the crash below.
  await page.addInitScript(() => {
    globalThis.painted = [];
    const create = document.createElement;
    document.createElement = function (...args) {
      const node = create.apply(this, args);
      if (args[0] === "canvas") globalThis.painted.push(node);
      return node;
    };
  });
  await page.route(/\/(scene\.js|style\.css|crew[\w-]*\.\w+)$/, (route) => {
    stale.push(route.request().url());
    return route.abort();
  });
  const base = process.argv[2] || "http://127.0.0.1:8080/";
  // One sample per still is enough to compare pictures and keeps software rendering quick.
  // Do not wait for "networkidle": the crew's files load after the page first falls silent, and
  // Playwright may then withdraw that signal for good.
  await page.goto(base + "?samples=1");
  // A picture counts once everybody is dressed and its still has developed.
  const settle = () =>
    page.waitForSelector("html[data-crew=aboard][data-still=ready]", {
      state: "attached",
      timeout: 90000,
    });
  const snap = async (name) => {
    if (!process.env.SHOTS) return;
    await settle();
    await page.screenshot({
      path: process.env.SHOTS + "/" + name + ".jpg",
      quality: 90,
    });
  };
  await settle();
  assert.deepEqual(stale, []);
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
  const image = async () => {
    await settle();
    // Stay below the header's shading, 180 px tall: Chrome rounds its faint end differently from
    // one capture to the next.
    return page.screenshot({
      clip: { x: 420, y: 190, width: 680, height: 450 },
    });
  };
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
  await page.reload();
  await language("ru");
  assert.equal(await page.locator("#title").textContent(), "Коллектор");
  await page.goto(base + "?samples=1&lang=en#bridge");
  await language("en");
  assert.equal(await page.locator("#title").textContent(), "Bridge");
  await choose("ru");
  assert(page.url().endsWith("&lang=ru#bridge"));
  await page.goto(base + "?samples=1&lang=ru#hangar");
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

  // The graphics process may crash or be restarted. The same pictures come back by themselves, with
  // all that is painted on canvases: instruments, insignia, the ship's name and the stars.
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.click("#home");
  const ship = await image();
  await page.evaluate(() => (location.hash = "bridge/watch"));
  await page.waitForSelector('[data-shot=watch][aria-pressed="true"]', {
    state: "attached",
  });
  const bridge = await image();
  const lost = page.evaluate(
    () =>
      new Promise((ok) =>
        document
          .querySelector("#scene")
          .addEventListener("webglcontextlost", () => ok(), { once: true }),
      ),
  );
  const devtools = await browser.newBrowserCDPSession();
  await devtools.send("Browser.crashGpuProcess");
  await lost;
  // Chrome blanks painted canvases together with the process, but not in every graphics mode.
  await page.evaluate(() => {
    for (const canvas of [
      ...globalThis.painted,
      document.querySelector("#sky"),
    ]) {
      canvas.width = canvas.width;
      canvas.dispatchEvent(new Event("contextrestored"));
    }
  });
  assert(bridge.equals(await image()), "Bridge differs after a crash");
  await page.click("#home");
  assert(ship.equals(await image()), "Ship differs after a crash");
  assert.deepEqual(errors, []);

  // Without the crew's files the ship still opens, with plain figures on duty.
  const bare = await browser.newPage({ viewport: { width: 900, height: 600 } });
  bare.on("pageerror", (e) => errors.push(e.message));
  await bare.route(/\/crew[\w-]*\.\w+/, (route) => route.abort());
  await bare.goto(base + "?samples=1#bridge/watch");
  await bare.waitForSelector("html[data-crew=ashore][data-still=ready]", {
    state: "attached",
    timeout: 90000,
  });
  assert.equal(await bare.locator("#title").textContent(), "Command chair");
  if (process.env.SHOTS)
    await bare.screenshot({ path: process.env.SHOTS + "/ashore.jpg" });
  assert.deepEqual(errors, []);
  console.log(
    "OK: default EN, RU, saved choice, URL overrides, camera preserved, 3 modes, 8 stops, 5 viewports, versioned assets, compact toolbar, lost graphics context, missing crew files",
  );
} finally {
  await browser.close();
}
