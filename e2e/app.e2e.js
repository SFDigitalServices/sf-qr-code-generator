// Real-browser tests. They need Google Chrome installed. Run with: npm run test:e2e
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { after, before, describe, it } from "node:test";
import jsQR from "jsqr";
import { chromium } from "playwright-core";
import { createApp } from "../server.js";

let server;
let browser;
let base;

before(async () => {
  server = createApp();
  await new Promise((resolve) => server.listen(0, resolve));
  base = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({ channel: "chrome" });
});

after(async () => {
  await browser?.close();
  server.close();
});

async function openPage(options = {}) {
  const context = await browser.newContext({ acceptDownloads: true, ...options });
  const page = await context.newPage();
  await page.goto(base);
  return page;
}

async function decodeDownload(download) {
  const path = await download.path();
  // The PNG is drawn to a canvas in the page, so decode its pixels there.
  const bytes = readFileSync(path).toString("base64");
  const page = await browser.newPage();
  const pixels = await page.evaluate(async (data) => {
    const image = new Image();
    image.src = `data:image/png;base64,${data}`;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    const context = canvas.getContext("2d");
    context.drawImage(image, 0, 0);
    return { width: image.width, data: [...context.getImageData(0, 0, image.width, image.height).data] };
  }, bytes);
  await page.close();
  return jsQR(new Uint8ClampedArray(pixels.data), pixels.width, pixels.width)?.data;
}

describe("QR code generator in Chrome", () => {
  it("makes a downloadable PNG that scans back to the typed address, by keyboard alone", async () => {
    const page = await openPage();
    await page.keyboard.press("Tab"); // header link
    await page.keyboard.press("Tab"); // web address
    await page.keyboard.type("https://sf.gov/e2e");
    await page.keyboard.press("Tab"); // size group
    await page.keyboard.press("ArrowRight"); // 1024
    await page.keyboard.press("Tab"); // make button
    await page.keyboard.press("Enter");
    await page.waitForSelector("#preview-section:not([hidden])");
    await page.keyboard.press("Tab");
    const [download] = await Promise.all([page.waitForEvent("download"), page.keyboard.press("Enter")]);
    assert.equal(download.suggestedFilename(), "sf-qr-code-1024.png");
    assert.equal(await decodeDownload(download), "https://sf.gov/e2e");
  });

  it("keeps keyboard focus on the button after making a QR code", async () => {
    const page = await openPage();
    await page.fill("#qr-url", "https://sf.gov/focus");
    await page.focus("#generate-btn");
    await page.keyboard.press("Enter");
    await page.waitForSelector("#preview-section:not([hidden])");
    assert.equal(await page.evaluate(() => document.activeElement.id), "generate-btn");
  });

  it("says the seal did not load when the seal image fails", async () => {
    const page = await openPage();
    await page.route("**/assets/seal-black.svg", (route) => route.fulfill({ status: 500, body: "x" }));
    await page.fill("#qr-url", "https://sf.gov/seal");
    await page.click("#generate-btn");
    await page.waitForSelector("#qr-url-error:not([hidden])");
    assert.match(await page.textContent("#qr-url-error"), /seal/i);
    assert.equal(await page.locator("#preview-section").isHidden(), true);
  });

  it("says the address may be too long when it can't be encoded", async () => {
    const page = await openPage();
    await page.fill("#qr-url", `https://sf.gov/${"a".repeat(3000)}`);
    await page.click("#generate-btn");
    await page.waitForSelector("#qr-url-error:not([hidden])");
    assert.match(await page.textContent("#qr-url-error"), /too long/i);
  });

  it("shows which size is selected in high-contrast mode", async () => {
    const page = await openPage({ forcedColors: "active" });
    const borderWidth = (value) =>
      page.evaluate((v) => parseFloat(getComputedStyle(document.querySelector(`label.qr-size:has(input[value="${v}"])`)).borderTopWidth), value);
    assert.ok((await borderWidth("512")) > (await borderWidth("256")), "selected size needs a visible cue");
  });

  it("keeps the header seal visible in high-contrast mode", async () => {
    const page = await openPage({ forcedColors: "active" });
    const background = await page.evaluate(() => getComputedStyle(document.querySelector(".et-app-header")).backgroundColor);
    assert.equal(background, "rgb(0, 9, 37)");
  });
});
