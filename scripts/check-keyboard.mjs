// Walks pages with the Tab key and JavaScript turned off: every link is reachable in order, focus is visible,
// a language link opens with Enter and the store button is a real link. Needs the local server.
import puppeteer from "puppeteer-core";
const base = process.env.BASE ?? "http://localhost:4321";
const errors = [];
const browser = await puppeteer.launch({ executablePath: process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
const jobs = [["/", null], ["/keypane/", "de"], ["/split/zh-hans/", "en"], ["/jasscoach/", "fr"], ["/evenhead/privacy/", "ja"], ["/evenhead/pt-br/", "ko"], ["/split/onboard-video-csv-guide/", "zh-Hans"]];
await Promise.all(jobs.map(async ([path, lang]) => {
  const page = await browser.newPage();
  await page.setJavaScriptEnabled(false);
  await page.setViewport({ width: 390, height: 844 });
  await page.goto(base + path);
  const total = await page.evaluate(() => document.querySelectorAll("a[href], [tabindex='0']").length);
  let store = false;
  for (let i = 0; i < total; i++) {
    await page.keyboard.press("Tab");
    const f = await page.evaluate((n) => {
      const e = document.activeElement, all = [...document.querySelectorAll("a[href], [tabindex='0']")];
      const s = getComputedStyle(e), panel = e.closest(".panel"), p = panel && getComputedStyle(panel), r = e.getBoundingClientRect();
      const ring = (x) => x && x.outlineStyle !== "none" && parseFloat(x.outlineWidth) >= 2;
      return { ok: all.indexOf(e) === n, ring: ring(s) || ring(p), text: e.textContent.trim().slice(0, 30), store: e.href?.includes("apps.apple.com"), seen: r.bottom > 0 && r.top < innerHeight };
    }, i);
    if (!f.ok) { errors.push(`${path}: Tab ${i + 1} did not reach the next link (${f.text})`); break; }
    if (!f.ring) errors.push(`${path}: no visible focus on "${f.text}"`);
    if (!f.seen) errors.push(`${path}: focus outside the screen on "${f.text}"`);
    store ||= f.store;
  }
  if (lang) {
    await page.goto(base + path);
    const n = await page.evaluate((l) => [...document.querySelectorAll("a[href], [tabindex='0']")].findIndex((a) => a.closest(".langs") && a.lang === l), lang);
    for (let i = 0; i <= n; i++) await page.keyboard.press("Tab");
    const target = await page.evaluate(() => document.activeElement.href);
    if (target.includes("#")) await page.keyboard.press("Enter");
    else await Promise.all([page.waitForNavigation(), page.keyboard.press("Enter")]);
    await new Promise((r) => setTimeout(r, 100));
    if (page.url() !== target) errors.push(`${path}: Enter on ${lang} went to ${page.url()}`);
  }
  console.log(`${path}: ${total} stops, store button ${store ? "reached" : "none"}, language ${lang ?? "-"}`);
  await page.close();
}));
await browser.close();
errors.forEach((e) => console.log("FAIL", e));
console.log(`${errors.length} problems`);
process.exit(errors.length ? 1 : 0);
