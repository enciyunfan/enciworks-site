// Draws the 1200x630 pictures shown when a page is shared: node scripts/make_share.mjs
// Uses the real icons and app screens in public/media. Needs Chrome. Output is committed.
import puppeteer from "puppeteer-core";
import { mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { theme } from "../lib/themes.ts";

const site = fileURLToPath(new URL("..", import.meta.url));
const { apps, developer } = JSON.parse(readFileSync(`${site}data/public-apps.json`, "utf8"));
const b64 = (path, type) => `data:${type};base64,${readFileSync(site + path).toString("base64")}`;
const media = (path) => b64(`public/media/${path}`, "image/webp");
const brand = (a) => (a.names.en ?? a.romanName ?? a.names[a.defaultLang]).split(/\s*[:：]\s*|\s+[-·]\s+/)[0];
const css = `@font-face { font-family: H; src: url(${b64("app/fonts/hanken-grotesk-latin-wght-normal.woff2", "font/woff2")}); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; } body { width: 1200px; height: 630px; overflow: hidden; font-family: H; background: var(--bg); color: var(--ink); position: relative; }
.t { position: absolute; left: 80px; top: 0; bottom: 0; width: 600px; display: flex; flex-direction: column; justify-content: center; gap: 30px; }
.i { width: 132px; height: 132px; border-radius: 30px; } h1 { font-size: 91px; overflow-wrap: anywhere; line-height: 1; font-weight: 680; letter-spacing: -0.03em; } p { font-size: 34px; color: var(--soft); }
.s { position: absolute; right: 90px; top: 64px; width: 360px; border: 11px solid var(--bezel); border-radius: 46px; background: var(--bezel); } .s img { width: 100%; display: block; border-radius: 35px; }
.row { display: flex; flex-wrap: wrap; gap: 22px; max-width: 806px; } .row img { width: 92px; height: 92px; border-radius: 21px; }`;
const vars = (o) => Object.entries(o).map(([k, v]) => `${k}:${v}`).join(";");
const html = (style, body) => `<!doctype html><meta charset="utf-8"><style>${css}</style><body style="${style}">${body}`;

mkdirSync(`${site}public/share`, { recursive: true });
const browser = await puppeteer.launch({ executablePath: process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630 });
  const draw = async (name, markup) => {
    await page.setContent(markup);
    await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode())); });
    await page.screenshot({ path: `${site}public/share/${name}.jpg`, type: "jpeg", quality: 86 });
  };
  for (const a of apps) {
    if (process.argv.length > 2 && !process.argv.slice(2).includes(a.slug)) continue;
    await draw(a.slug, html(vars(theme(a.slug)), `<div class="t"><img class="i" src="${media(`${a.slug}/icon.webp`)}"><h1>${brand(a)}</h1><p>${developer.domain}</p></div><div class="s"><img src="${media(`${a.slug}/en/iphone-01.webp`)}"></div>`));
  }
  await draw("site", html("--bg:#ffffff;--ink:#15181c;--soft:#565d66", `<div class="t" style="width:1040px"><h1>${developer.siteName}</h1><p>iPhone and iPad apps by ${developer.displayName}</p><div class="row">${apps.map((a) => `<img src="${media(`${a.slug}/icon.webp`)}">`).join("")}</div></div>`));
} finally { await browser.close(); }
console.log(`${apps.length + 1} pictures`);
