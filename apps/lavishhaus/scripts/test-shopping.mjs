// Browser test of the shopping path against a LOCAL server: gallery, zoom,
// quote bar, room filter. Opens the quote form but never submits it.
// Usage: node scripts/test-shopping.mjs <baseUrl>
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3100";
if (!/^http:\/\/(localhost|127\.0\.0\.1)/.test(base)) throw new Error("Refusing to run against a non-local URL");

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
await context.addInitScript(() => localStorage.setItem("lh-analytics-consent", "denied"));
const page = await context.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
let failed = 0;
const check = (name, ok, detail = "") => {
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` (${detail})` : ""}`);
};
const dialog = page.getByRole("dialog");
const barShown = () => page.evaluate(() => document.body.hasAttribute("data-quote-bar"));

await page.goto(`${base}/collections/living-room/tv-wall-units/marble-effect-fluted-tv-wall`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Show photo 3" }).click();
await page.waitForTimeout(700);
check("thumbnail moves the photo strip", (await page.getByText("3 of 3, tap to zoom").count()) === 1);
await page.getByRole("button", { name: /Look closer/ }).nth(2).click();
await dialog.waitFor();
check("viewer opens on the same photo", await dialog.getByText("3 of 3").isVisible());
await page.getByRole("button", { name: "Zoom in" }).click();
check("zoom in", await page.getByRole("button", { name: "Zoom out" }).isVisible());
await page.getByRole("button", { name: "Zoom out" }).click();
await page.getByRole("button", { name: "Next photo" }).click();
check("next goes round to the first photo", await dialog.getByText("1 of 3").isVisible());
await page.keyboard.press("Escape");
await page.waitForTimeout(300);
check("Esc closes the viewer", (await dialog.count()) === 0);
await page.evaluate(() => window.scrollTo({ top: 1500, behavior: "instant" }));
await page.waitForTimeout(500);
check("quote bar shows when the buttons are off screen", await barShown());
check("round WhatsApp button steps aside", !(await page.locator(".whatsapp-fab").isVisible()));
await page.locator("[data-quote-bar] a", { hasText: "Get a quote" }).last().click();
await page.waitForURL(/\/quote\?/);
check("quote form names the piece", await page.getByText("Marble-Effect Fluted TV Wall").first().isVisible());
check("quote bar gone on the quote page", !(await barShown()));

await page.goto(`${base}/collections`, { waitUntil: "networkidle" });
const cards = () => page.locator("#pieces ul li a[href*='/collections/']").count();
const first = await cards();
await page.getByRole("button", { name: /^Show all/ }).click();
check("show all reveals more pieces", (await cards()) > first, `${first} then ${await cards()}`);
await page.getByRole("button", { name: /^Dining Room/ }).click();
check("room filter", (await cards()) === 3);
await page.close();
const wide = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await wide.goto(base, { waitUntil: "networkidle" });
const rooms = wide.locator("#collections-menu");
await wide.getByRole("button", { name: "Collections" }).focus();
await wide.keyboard.press("Enter");
check("rooms menu opens from the keyboard", await rooms.isVisible());
await wide.keyboard.press("Tab");
await wide.keyboard.press("Escape");
check("Esc closes it", !(await rooms.isVisible()));
await wide.getByRole("button", { name: "Collections" }).hover();
check("rooms menu opens on hover", await rooms.isVisible());
await rooms.getByRole("link", { name: /^Bedroom/ }).click();
await wide.waitForURL(/\/collections\/bedroom$/);
await wide.mouse.move(700, 700);
check("and closes after a choice", !(await rooms.isVisible()));

check("no page errors", errors.length === 0, errors.join(" | "));
await browser.close();
process.exitCode = failed ? 1 : 0;
