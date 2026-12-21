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
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
    console.log(m.type(), m.text().slice(0, 320));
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
  await snap("main");
  assert(await page.locator("#loading").isHidden());
  const image = () => page.locator("#scene").screenshot();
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
    await snap("stop" + i);
  }
  assert(page.url().endsWith("#collector"));
  await page.reload();
  await page.waitForSelector("aside");
  assert.equal(await page.locator("#title").textContent(), "Коллектор");
  await page.click("#home");
  await page.setViewportSize({ width: 390, height: 844 });
  await snap("mobile");
  await page.locator("nav button").nth(0).click();
  await snap("mobileBridge");
  await page.click("#close");
  await page.click("#info");
  assert(await page.locator("dialog").isVisible());
  await page.click("#dismiss");
  await page.setViewportSize({ width: 844, height: 390 });
  await snap("landscape");
  assert.deepEqual(errors, []);
  console.log("OK: 3 modes, 8 stops, reset, dialog, 3 viewports");
} finally {
  await browser.close();
}
