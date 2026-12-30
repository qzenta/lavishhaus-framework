// Browser test of the "build your piece" helper against a LOCAL server.
// Fills the quote form from the choices but never submits it.
// Usage: node scripts/test-builder.mjs <baseUrl> [screenshotDir]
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
const press = (name, exact = true) => page.getByRole("button", { name, exact }).click();
const shot = async (name) => {
  if (!shots) return;
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${shots}/${name}.png` });
};

await page.goto(`${base}/build-your-piece`, { waitUntil: "networkidle" });
check("later steps wait for a piece", await page.getByRole("button", { name: "Size", exact: true }).isDisabled());
await press("Bed or headboard");
check("choosing a piece moves on", await page.getByText("Any upholstery pattern you like?").isVisible());
check("the step is brought to the top", await page.evaluate(() => document.activeElement?.getAttribute("aria-label")?.startsWith("Step 2")));
await press("Chevron");
await shot("2-look");
await press("Next: size");
await press("Queen (152 x 188 cm)");
await page.getByLabel("Wall width (cm)").fill("320");
await press("Home");
await shot("3-size");
await press("Next: colour");
await press("Green");
await press("Velvet look");
await shot("4-colour");
await press("Next: details");
await press("Not sure yet");
await shot("5-details");

const summary = page.getByRole("complementary", { name: "Your piece so far" });
const text = await summary.innerText();
check("summary holds the choices", ["Chevron", "Queen", "320 cm", "Green", "Velvet look", "Home"].every((t) => text.includes(t)));
await summary.scrollIntoViewIfNeeded();
await shot("6-summary");
const href = await summary.getByRole("link", { name: /WhatsApp/ }).getAttribute("href");
const whatsapp = new URL(href).searchParams.get("text") ?? "";
check("WhatsApp message carries the choices", whatsapp.includes("Pattern: Chevron") && whatsapp.includes("Wall width: 320 cm"));

await press("Piece");
await press("TV wall");
check("changing the piece drops answers that no longer fit", !(await summary.innerText()).includes("Chevron"));
check("and keeps the ones that do", (await summary.innerText()).includes("Green"));
await summary.getByRole("button", { name: "Continue to the quote form" }).click();
await page.waitForURL(/\/quote\?brief=1/);
await page.waitForTimeout(500);
const message = await page.locator("textarea[name=message]").inputValue();
check("quote form message is filled in", message.includes("Piece: TV wall") && message.includes("Colour: Green"), JSON.stringify(message));
const chosen = await page.locator("form [role=combobox]").allInnerTexts();
check("quote form dropdowns are chosen", ["TV Wall Units", "Residential", "Not sure yet"].every((t) => chosen.includes(t)), chosen.join(" | "));
await page.locator("form").scrollIntoViewIfNeeded();
await shot("7-form");
check("no page errors", errors.length === 0, errors.join(" | "));
await browser.close();
process.exitCode = failed ? 1 : 0;
