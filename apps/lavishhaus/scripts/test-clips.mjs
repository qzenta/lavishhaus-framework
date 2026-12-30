// Browser test of the motion clips against a LOCAL server.
// Usage: node scripts/test-clips.mjs <baseUrl>
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3100";
if (!/^http:\/\/(localhost|127\.0\.0\.1)/.test(base)) throw new Error("Refusing to run against a non-local URL");
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
let failed = 0;
const check = (name, ok) => {
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
};

for (const reducedMotion of ["no-preference", "reduce"]) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion });
  await context.addInitScript(() => localStorage.setItem("lh-analytics-consent", "denied"));
  const page = await context.newPage();
  const requests = [];
  page.on("request", (r) => r.url().endsWith(".mp4") && requests.push(r.url()));
  for (const path of ["/", "/craftsmanship"]) {
    requests.length = 0;
    await page.goto(base + path, { waitUntil: "networkidle" });
    const video = page.locator("video");
    check(`${path} (${reducedMotion}): nothing downloads at first`, requests.length === 0);
    await video.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200);
    const paused = await video.evaluate((v) => v.paused);
    if (reducedMotion === "reduce") {
      check(`${path}: stays still when less motion is asked for`, paused && requests.length === 0);
    } else {
      check(`${path}: plays in view`, !paused);
      await page.getByRole("button", { name: "Pause the clip" }).click();
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await page.waitForTimeout(300);
      await video.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      check(`${path}: stays paused once paused`, await video.evaluate((v) => v.paused));
    }
  }
  await context.close();
}
await browser.close();
process.exitCode = failed ? 1 : 0;
