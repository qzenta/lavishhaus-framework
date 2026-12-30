// Browser test of the room planner against a LOCAL server. Never submits a form.
// Usage: node scripts/test-planner.mjs <baseUrl> [screenshotDir]
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3100";
const shots = process.argv[3];
if (!/^http:\/\/(localhost|127\.0\.0\.1)/.test(base)) throw new Error("Refusing to run against a non-local URL");
if (shots) mkdirSync(shots, { recursive: true });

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
const status = page.getByRole("status");
const drawing = page.locator("figure svg");
const shot = async (name) => {
  if (!shots) return;
  await status.scrollIntoViewIfNeeded();
  await status.evaluate((el) => window.scrollBy(0, el.getBoundingClientRect().top - 90));
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${shots}/${name}.png` });
};

await page.goto(`${base}/room-planner`, { waitUntil: "networkidle" });
check("opens with an example that fits", (await status.innerText()).includes("fits comfortably"));
await shot("bed");
await page.getByLabel("Width (cm)", { exact: true }).fill("290");
check("a narrow room is tight", (await status.innerText()).includes("tight"));
await page.getByRole("button", { name: "King" }).click();
check("drawing describes the numbers", (await drawing.getAttribute("aria-label")).includes("183 by 188"));
await page.getByRole("button", { name: "Push into the corner" }).click();
check("corner opens up one side", (await page.getByText("107 cm").count()) > 0);
await page.getByLabel("Width (cm)", { exact: true }).fill("");
check("an empty field asks for a number", (await status.innerText()).startsWith("Fill in"));
await page.getByLabel("Width (cm)", { exact: true }).fill("150");
check("too small says so", (await status.innerText()).includes("doesn't fit"));
await shot("bed-no");
for (const name of ["Dining table", "Sofa", "TV wall", "Kitchen island"]) {
  await page.getByRole("button", { name, exact: true }).click();
  check(`${name}: example fits`, (await status.innerText()).includes("fits comfortably"));
  await shot(name.toLowerCase().replaceAll(" ", "-"));
}
await page.getByRole("button", { name: "Sofa", exact: true }).click();
await page.getByLabel("Sofa height (cm)").fill("85");
await page.getByLabel("Narrowest door (cm)").fill("80");
check("door check", await page.getByText(/narrowest side is 85 cm. Ask us/).isVisible());
await page.getByRole("button", { name: "Quote me with this plan" }).click();
await page.waitForURL(/\/quote\?brief=1/);
await page.waitForTimeout(400);
const message = await page.locator("textarea[name=message]").inputValue();
check("plan carries into the quote form", message.includes("Room: 400 x 360 cm") && message.includes("220 x 95 x 85 cm"), JSON.stringify(message));
check("no page errors", errors.length === 0, errors.join(" | "));
await browser.close();
process.exitCode = failed ? 1 : 0;
