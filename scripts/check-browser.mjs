// Opens every page in Chrome: overflow at four widths in both colour schemes, axe, requests, cookies, weight.
// Needs the local server (npm run serve). Uses four tabs at a time.
import puppeteer from "puppeteer-core";
import { readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const base = process.env.BASE ?? "http://localhost:4321";
const root = fileURLToPath(new URL("../out", import.meta.url));
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const paths = walk(root).filter((f) => f.endsWith(".html")).map((f) => f.slice(root.length).replace(/index\.html$/, "")).sort();
const axe = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const errors = [], weights = [];
const browser = await puppeteer.launch({ executablePath: process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });

async function check(path) {
  const page = await browser.newPage();
  const fail = (m) => errors.push(`${path}: ${m}`);
  let bytes = 0, foreign = 0;
  const sizes = [];
  page.on("request", (r) => { if (!r.url().startsWith(base) && !r.url().startsWith("data:")) { foreign++; fail(`request to ${r.url()}`); } });
  page.on("response", (r) => sizes.push(r.buffer().then((b) => (bytes += b.length), () => {})));
  page.on("pageerror", (e) => fail(`error ${e.message}`));
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await page.goto(base + path, { waitUntil: "networkidle0" });
  await Promise.all(sizes);
  weights.push([Math.round(bytes / 1024), path]);
  if (bytes > 500 * 1024) fail(`first load ${Math.round(bytes / 1024)} KB`);
  for (const scheme of ["light", "dark"]) {
    await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: scheme }]);
    for (const width of [320, 390, 768, 1280]) {
      await page.setViewport({ width, height: 900 });
      const wide = await page.evaluate(() => {
        const w = document.documentElement.clientWidth;
        const clipped = [...document.querySelectorAll("h1,h2,h3,p,li,td,th,a")].filter((e) => {
          const r = e.getBoundingClientRect();
          // Column headings that a stacked table keeps for screen readers only.
          if (e.closest("thead") && getComputedStyle(e.closest("thead")).clipPath !== "none") return false;
          return r.width && !e.classList.contains("skip") && (r.right > w + 1 || r.left < -1 || e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== "inline");
        }).map((e) => e.textContent.slice(0, 40));
        return { scroll: document.documentElement.scrollWidth - w, clipped };
      });
      if (wide.scroll > 0) fail(`${width}px ${scheme}: scrolls ${wide.scroll}px sideways`);
      if (wide.clipped.length) fail(`${width}px ${scheme}: cut off: ${wide.clipped.join(" | ")}`);
    }
    await page.evaluate(axe);
    for (const width of [390, 1280]) {
      await page.setViewport({ width, height: 900 });
      const { violations, incomplete } = await page.evaluate(() => window.axe.run(document, { resultTypes: ["violations", "incomplete"] }));
      for (const v of violations) fail(`axe ${scheme} ${width}px ${v.impact} ${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(", ")}`);
      for (const v of incomplete) if (process.env.VERBOSE) console.log(`unsure ${path} ${v.id}: ${v.nodes.length}`);
    }
  }
  const cookies = await page.evaluate(() => document.cookie);
  if (cookies) fail(`cookie ${cookies}`);
  await page.close();
}
try {
  const queue = [...paths];
  await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await check(queue.shift()); }));
  const jar = await browser.cookies();
  if (jar.length) errors.push(`browser holds ${jar.length} cookies`);
} finally { await browser.close(); }
for (const e of [...new Set(errors)]) console.log("FAIL", e);
console.log(weights.sort((a, b) => b[0] - a[0]).slice(0, 6).map(([k, p]) => `${k} KB ${p}`).join("\n"));
console.log(`${paths.length} pages opened, ${errors.length} problems`);
process.exit(errors.length ? 1 : 0);
