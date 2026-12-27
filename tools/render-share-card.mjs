import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import path from "node:path";

const input = path.resolve("tools/share-card.html");
const output = path.resolve("og-image.jpg");

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(input).href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(500);
await page.screenshot({ path: output, type: "jpeg", quality: 86 });
await browser.close();
console.log("Rendered", output);
