// node scripts/shots.mjs <outdir> <path:width:height:scheme:full|view> ...
import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";
const [dir, ...jobs] = process.argv.slice(2);
mkdirSync(dir, { recursive: true });
const browser = await puppeteer.launch({ executablePath: process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", args: ["--hide-scrollbars"] });
try {
  for (const job of jobs) {
    const [path, w, h_, scheme, mode] = job.split(":");
    const page = await browser.newPage();
    await page.setViewport({ width: +w, height: +h_, deviceScaleFactor: +w < 700 ? 2 : 1 });
    await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: scheme }]);
    await page.goto(`http://localhost:4321${path}`, { waitUntil: "networkidle0" });
    await page.evaluate(async () => {
      document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager"));
      await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
      await document.fonts.ready;
    });
    // Decoding does not mean painted: walk down the page once so every image is on screen before the capture.
    for (let y = 0, h = await page.evaluate(() => document.documentElement.scrollHeight); y < h; y += +h_) {
      await page.evaluate((top) => scrollTo(0, top), y);
      await new Promise((r) => setTimeout(r, 80));
    }
    await page.evaluate(() => scrollTo(0, 0));
    await new Promise((r) => setTimeout(r, 200));
    const name = `${path.replace(/^\/|\/$/g, "").replace(/\//g, "-") || "home"}-${w}-${scheme}${mode === "view" ? "-first" : ""}.png`;
    await page.screenshot({ path: `${dir}/${name}`, fullPage: mode !== "view" });
    await page.close();
  }
} finally { await browser.close(); }
