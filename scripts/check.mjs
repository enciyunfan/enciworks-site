// Static checks on out/. Exits with an error if anything fails.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../out", import.meta.url));
const data = JSON.parse(readFileSync(new URL("../data/public-apps.json", import.meta.url), "utf8"));
const ORIGIN = `https://${data.developer.domain}`;
const errors = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const decode = (s) => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");

const files = walk(root);
// macOS ignores upper and lower case in file names, the web server does not: compare names exactly.
const names = new Set(files.map((f) => f.slice(root.length)));
const published = (path) => names.has(path) || names.has(`${path}index.html`);
const pages = new Map();
for (const f of files.filter((f) => f.endsWith(".html"))) {
  const path = f.slice(root.length).replace(/index\.html$/, "");
  const html = readFileSync(f, "utf8");
  pages.set(path, { html, ids: new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])),
    text: decode(html.replace(/<(style|script)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ") });
}
const attr = (html, re) => { const m = html.match(re); return m ? decode(m[1]) : null; };

// Nothing about unpublished apps, no private values. The private file only exists on the developer's Mac.
const privateFile = new URL("../../data/apps.json", import.meta.url);
const sourceFiles = ["app", "components", "content", "data", "lib", "scripts", "public"].flatMap((d) => walk(fileURLToPath(new URL(`../${d}`, import.meta.url))));
if (existsSync(privateFile)) {
  const raw = JSON.parse(readFileSync(privateFile, "utf8")).apps;
  const known = new Set(data.apps.map((a) => a.slug));
  const words = raw.filter((a) => !known.has(a.slug)).flatMap((a) => [a.slug, a.appId, a.bundleId, a.name, ...Object.values(a.names ?? {}), ...Object.values(a.names ?? {}).map((n) => n.split(/[:：]| - | · | ― /)[0].trim())]).filter((w) => w && w.length > 3);
  for (const f of [...files, ...sourceFiles].filter((f) => /\.(html|css|txt|xml|json|csv|mjs|ts|tsx|py|svg)$/.test(f))) {
    const body = readFileSync(f, "utf8").toLowerCase();
    for (const w of new Set(words)) if (body.includes(w.toLowerCase())) fail(f, `mentions unpublished "${w}"`);
    if (/hotmail|BEGIN [A-Z ]*PRIVATE KEY/i.test(body) && !f.endsWith("check.mjs")) fail(f, "private value");
  }
  console.log(`unpublished words searched: ${new Set(words).size}`);
} else console.log("SKIPPED: unpublished app search (private data not present)");

const FORBIDDEN = [/tested (with|on)/i, /aggregateRating/, /\b\d+ (reviews|ratings|downloads)\b/i, /award/i, /getestet (mit|auf)/i, /\bPIKO\b/i, /testflight/i, /as seen (in|on)/i];
const seen = { title: new Map(), description: new Map() };
for (const [path, { html, text }] of pages) {
  for (const re of FORBIDDEN) if (re.test(html)) fail(path, `forbidden wording ${re}`);
  if (/<script(?![^>]*ld\+json)/.test(html)) fail(path, "contains a script");
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) fail(path, `${h1} h1 elements`);
  if (!/<html lang="[a-zA-Z-]+"/.test(html)) fail(path, "no lang");
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(m[0])) fail(path, `image without alt ${m[0].slice(0, 80)}`);
    if (!/width=/.test(m[0]) || !/height=/.test(m[0])) fail(path, `image without size ${m[0].slice(0, 80)}`);
  }
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = decode(m[1]);
    if (/^(https?:|mailto:|data:)/.test(url)) continue;
    const [p, hash] = url.split("#");
    const target = p === "" ? path : p.split("?")[0];
    if (!published(target)) fail(path, `broken link ${url}`);
    else if (hash && pages.has(target) && !pages.get(target).ids.has(hash)) fail(path, `missing anchor ${url}`);
  }
  if (path === "/404.html") continue;
  const title = attr(html, /<title>([^<]*)<\/title>/), description = attr(html, /<meta name="description" content="([^"]*)"/);
  for (const [k, v] of Object.entries({ title, description })) {
    if (!v) fail(path, `no ${k}`);
    else if (seen[k].has(v)) fail(path, `${k} same as ${seen[k].get(v)}`);
    seen[k].set(v, path);
  }
  if (description && description.length > 170) fail(path, `description ${description.length} characters`);
  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
  if (canonical !== ORIGIN + path) fail(path, `canonical is ${canonical}`);
  const alt = [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)].map((m) => [m[1], m[2]]);
  if (alt.length) {
    if (!alt.some(([, u]) => u === canonical)) fail(path, "hreflang does not include itself");
    for (const [, u] of alt) if (!pages.get(u.replace(ORIGIN, ""))?.html.includes(`href="${canonical}"`)) fail(path, `hreflang not returned by ${u}`);
  }
}

const section = (page, lang) => page.html.match(new RegExp(`<section id="${lang}" lang="${lang}" class="doc">([\\s\\S]*?)(?=<section id="[^"]+" lang="[^"]+" class="doc">|</main>)`))?.[1];
let products = 0, sections = 0;
// A store link may only appear on the pages of the app it belongs to, and only once that app is live.
for (const [path, { html }] of pages) {
  const app = data.apps.find((a) => path.startsWith(`/${a.slug}/`));
  for (const m of html.matchAll(/https:\/\/apps\.apple\.com\/[^"<\s]*/g)) {
    if (m[0] === data.developer.developerPage && (path === "/" || path === "/about/")) continue;
    if (!app?.storeUrl || m[0] !== app.storeUrl) fail(path, `unexpected store link ${m[0]}`);
  }
}
for (const app of data.apps) {
  const privacy = pages.get(`/${app.slug}/privacy/`), support = pages.get(`/${app.slug}/support/`);
  for (const [part, page] of Object.entries({ privacy, support })) {
    const path = `/${app.slug}/${part}/`;
    if (!page) { fail(path, "missing"); continue; }
    for (const lang of app.siteLangs) {
      const body = section(page, lang);
      if (!body) { fail(path, `no #${lang} section`); continue; }
      sections++;
      if (!body.includes(`mailto:${data.developer.contactEmail}`)) fail(path, `${lang}: contact address missing`);
      if (part === "support" && !body.includes("https://reportaproblem.apple.com")) fail(path, `${lang}: refund link missing`);
      if (part === "privacy" && !body.includes("https://www.apple.com/legal/privacy/")) fail(path, `${lang}: Apple privacy link missing`);
      if (!/<p class="note">[^<]*20\d\d/.test(body)) fail(path, `${lang}: no date`);
      if (/\{(price|updated|effective|date)\}|undefined/.test(body)) fail(path, `${lang}: unfilled placeholder`);
    }
    if (page.ids.size && [...page.html.matchAll(/<section id="([^"]+)"/g)].length !== app.siteLangs.length) fail(path, "unexpected language sections");
  }
  const en = support && section(support, "en") || "";
  if (app.familySharing === true && !en.includes("can be shared with your family group")) fail(app.slug, "Family Sharing should be offered");
  if (app.familySharing === false && !en.includes("Family Sharing is not available")) fail(app.slug, "Family Sharing should be ruled out");
  if (app.free && /Family Sharing|Restore Purchase/.test(en)) fail(app.slug, "purchase text on a free app");

  if (!pages.has(`/${app.slug}/`)) {
    if (app.status === "live") fail(`/${app.slug}/`, "live app without a product page");
    else console.log(`no product page yet: ${app.slug} (${app.status})`);
    continue;
  }
  for (const lang of app.siteLangs) {
    const path = lang === app.defaultLang ? `/${app.slug}/` : `/${app.slug}/${lang.toLowerCase()}/`;
    const page = pages.get(path);
    if (!page) { fail(path, "missing"); continue; }
    products++;
    const hasStore = page.html.includes("apps.apple.com/");
    if (app.storeUrl ? !page.html.includes(`href="${app.storeUrl}"`) : hasStore) fail(path, "store link does not match the status");
    if (app.storeUrl && !page.html.includes(`src="/badges/${lang}.svg"`)) fail(path, "no store badge");
    if (!page.html.includes(`<html lang="${lang}"`)) fail(path, "wrong html lang");
    const limits = page.html.match(/<ul class="limits">([\s\S]*?)<\/ul>/)?.[1].match(/<li/g)?.length;
    if (limits !== app.limitCount) fail(path, `${limits} limits, expected ${app.limitCount}`);
    if (app.trademarks.length) {
      const note = page.html.match(/<p class="disclaimer">([^<]*)</)?.[1] ?? "";
      if (!note) fail(path, "no disclaimer");
      // Makers named in the disclaimer; Harmony is Logitech's product name.
      if (app.trademarks.some((t) => !page.text.includes(t))) fail(path, "trademark missing from page");
    }
    if (/\{(price|updated|effective|date)\}|undefined/.test(page.html)) fail(path, "unfilled placeholder");
    const NUM = String.raw`\d{1,3}(?:,\d{3})+|\d+(?:[.,]\d+)?`;
    const toNumber = (s) => Number(/^\d{1,3}(,\d{3})+$/.test(s) ? s.replaceAll(",", "") : s.replace(",", "."));
    const shown = [...page.text.matchAll(new RegExp(String.raw`(?:(?:US)?[$€¥￥₩£]|CHF|USD|GBP|KRW)\s?(${NUM})|(${NUM})\s?(?:€|\$|US\$|USD|CHF|円|£|GBP|₩|KRW|원)`, "g"))].map((m) => toNumber(m[1] ?? m[2]));
    for (const p of shown) if (!Object.values(app.price).includes(p)) fail(path, `price ${p} is not in the data`);
    if (Object.keys(app.price).length && !shown.length) fail(path, "no price");
    if (app.status === "live" && !app.free && !shown.length) fail(path, "live app without a price");
    if (app.free && shown.length) fail(path, "price on a free app");
  }
}
console.log(`${products} product pages, ${sections} privacy and support sections`);

// Structured data: valid, matches what the page shows, and claims nothing about unreleased apps.
const squash = (s) => s.replace(/`/g, "").replace(/\s+/g, " ").trim();
const inPage = (page, s) => squash(page.html.replace(/<(style|script)[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, "").replace(/&[#\w]+;/g, decode)).includes(squash(s));
const localFile = (u) => u.startsWith(`${ORIGIN}/`) && published(u.slice(ORIGIN.length).split("#")[0]);
const longDate = (iso, lang) => new Intl.DateTimeFormat(lang, { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));
const kinds = {};
for (const [path, page] of pages) {
  if (path === "/404.html") continue;
  const blocks = [...page.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (blocks.length !== 1) { fail(path, `${blocks.length} JSON-LD blocks`); continue; }
  let graph;
  try { const d = JSON.parse(blocks[0][1]); if (d["@context"] !== "https://schema.org") throw 0; graph = d["@graph"]; } catch { fail(path, "JSON-LD is not valid"); continue; }
  if (/"(aggregateRating|\w*Rating|rating\w+|reviews?|reviewCount)":/i.test(JSON.stringify(graph))) fail(path, "JSON-LD has a rating or review");
  const lang = attr(page.html, /<html lang="([^"]+)"/), app = data.apps.find((a) => path.startsWith(`/${a.slug}/`));
  const types = graph.map((n) => [n["@type"]].flat()[0]);
  for (const k of types) kinds[k] = (kinds[k] ?? 0) + 1;
  const isGuide = page.html.includes('<article class="text-page guide"'), isProduct = page.html.includes('<article class="product"'), isLegal = Boolean(app) && !isGuide && !isProduct;
  const need = isProduct ? (app.schemaApplicationCategory === "GameApplication" ? "VideoGame" : "SoftwareApplication") : isGuide ? "TechArticle" : isLegal ? "BreadcrumbList" : path === "/" || path === "/about/" ? "Person" : "WebPage";
  if (!types.includes(need)) fail(path, `JSON-LD lacks ${need}`);
  for (const n of graph) {
    const say = (m) => fail(path, `JSON-LD ${types.join("+")}: ${m}`);
    for (const k of ["image", "screenshot"]) if (n[k] && !localFile(n[k])) say(`${k} does not exist`);
    if (need === [n["@type"]].flat()[0] && isProduct) {
      if (n.url !== ORIGIN + path) say("wrong url");
      if (n.alternateName !== (app.names[lang] ?? app.names.en ?? app.names[app.defaultLang])) say("name differs from the data");
      for (const s of [n.name, n.description, ...n.featureList]) if (!inPage(page, s)) say(`not on the page: ${s}`);
      if (n.inLanguage.join() !== app.appLangs.join() || n.applicationCategory !== app.schemaApplicationCategory) say("languages or category differ from the data");
      if (!n.operatingSystem.includes(app.minIOS.replace(/\.0$/, ""))) say("wrong iOS version");
      if (app.storeUrl ? n.downloadUrl !== app.storeUrl || n.offers?.price !== (app.paidDownload ? String(Object.values(app.price)[0]) : "0") || !n.offers.priceCurrency : "downloadUrl" in n || "offers" in n) say("offer does not match the status");
    }
    if (n["@type"] === "TechArticle") {
      for (const s of [n.headline, n.description, n.author.name, longDate(n.datePublished, lang), longDate(n.dateModified, lang)]) if (!inPage(page, s)) say(`not on the page: ${s}`);
      for (const u of n.citation) if (!page.html.includes(`href="${u.replaceAll("&", "&amp;")}"`)) say(`source not on the page: ${u}`);
    }
    if (n["@type"] === "BreadcrumbList") {
      const nav = page.html.match(/<nav class="crumbs"[\s\S]*?<\/nav>/)?.[0] ?? "";
      const shown = [...nav.matchAll(/<li>(?:<a href="([^"]+)">|<span[^>]*>)([^<]*)/g)].map((m) => [decode(m[2]), ORIGIN + (m[1] ?? path)].join());
      if (shown.join("|") !== n.itemListElement.map((i) => [i.name, i.item].join()).join("|") || !shown.length) say("differs from the visible trail");
      if (n.itemListElement.some((i, k) => i.position !== k + 1)) say("wrong positions");
    }
    if (n["@type"] === "Person" && path === "/about/") for (const s of [n.name, n.alternateName]) if (!inPage(page, s)) say(`not on the page: ${s}`);
  }
  // Picture shown when the page is shared.
  const og = attr(page.html, /<meta property="og:image" content="([^"]*)"/);
  if (og !== `${ORIGIN}/share/${app?.slug ?? "site"}.jpg` || !localFile(og)) fail(path, `share picture is ${og}`);
  if (attr(page.html, /<meta property="og:url" content="([^"]*)"/) !== ORIGIN + path) fail(path, "wrong og:url");
  const x = [...page.html.matchAll(/<link rel="alternate" hrefLang="x-default" href="([^"]+)"/gi)].map((m) => m[1])[0];
  if (x && !pages.get(x.replace(ORIGIN, ""))?.html.includes('<html lang="en"')) fail(path, "x-default is not English");
}
for (const f of files.filter((f) => f.includes("/share/"))) {
  // JPEG size sits in the first SOF marker.
  const b = readFileSync(f); let i = 2;
  while (b[i] === 0xff && !(b[i + 1] >= 0xc0 && b[i + 1] <= 0xc2)) i += 2 + b.readUInt16BE(i + 2);
  if (b.readUInt16BE(i + 7) !== 1200 || b.readUInt16BE(i + 5) !== 630) fail(f, "share picture is not 1200x630");
}
console.log("structured data:", Object.entries(kinds).map(([k, n]) => `${k} ${n}`).join(", "));

// Files for crawlers.
const text = (name) => existsSync(join(root, name)) ? readFileSync(join(root, name), "utf8") : (fail(`/${name}`, "missing"), "");
const sitemap = [...text("sitemap.xml").matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>(\d{4}-\d\d-\d\d)<\/lastmod>/g)].map((m) => m[1]);
const indexable = [...pages.keys()].filter((p) => p !== "/404.html").map((p) => ORIGIN + p);
for (const u of indexable) if (!sitemap.includes(u)) fail("/sitemap.xml", `lacks ${u}`);
for (const u of sitemap) if (!indexable.includes(u) || /noindex/.test(pages.get(u.slice(ORIGIN.length))?.html ?? "")) fail("/sitemap.xml", `should not list ${u}`);
if (new Set(sitemap).size !== sitemap.length) fail("/sitemap.xml", "duplicates");
const robots = text("robots.txt");
if (/^disallow:\s*\S/im.test(robots) || !/^user-agent: \*\s+allow: \/$/im.test(robots)) fail("/robots.txt", "blocks something");
if (!robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) fail("/robots.txt", "no sitemap");
for (const name of ["llms.txt", "llms-full.txt"]) {
  const body = text(name);
  if (/undefined|\[object|\{(price|date|updated)\}/.test(body)) fail(`/${name}`, "unfilled placeholder");
  for (const re of FORBIDDEN) if (re.test(body)) fail(`/${name}`, `forbidden wording ${re}`);
  for (const a of data.apps) if (!body.includes(a.oneLiner) && name === "llms.txt" || !body.includes(`${ORIGIN}/${a.slug}/`)) fail(`/${name}`, `lacks ${a.slug}`);
  for (const m of body.matchAll(/https:\/\/enciworks\.top(\/[^\s)#]*)(?:#([\w-]+))?/g)) {
    if (!published(m[1])) fail(`/${name}`, `broken link ${m[0]}`);
    else if (m[2] && !pages.get(m[1])?.ids.has(m[2])) fail(`/${name}`, `missing anchor ${m[0]}`);
  }
  for (const m of body.matchAll(/https:\/\/apps\.apple\.com\/[^\s)]*/g)) if (!data.apps.some((a) => a.storeUrl === m[0])) fail(`/${name}`, `unexpected store link ${m[0]}`);
}
console.log(`sitemap: ${sitemap.length} pages`);

for (const e of errors) console.log("FAIL", e);
console.log(`${pages.size} pages, ${errors.length} problems`);
process.exit(errors.length ? 1 : 0);
