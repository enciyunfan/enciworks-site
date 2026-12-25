// The pages need no JavaScript: navigation, language links and FAQs are plain HTML.
// Next.js still emits its client runtime, so it is removed from the export here.
import { readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = new URL("../out", import.meta.url).pathname.replace(/%20/g, " ");
const root = decodeURIComponent(out);
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));

let html = 0, removed = 0;
for (const file of walk(root)) {
  const name = file.slice(root.length);
  if (file.endsWith(".html")) {
    const before = readFileSync(file, "utf8");
    const after = before
      .replace(/<script(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/g, "")
      .replace(/<link[^>]*as="script"[^>]*>/g, "");
    if (/<script(?![^>]*ld\+json)/.test(after)) throw new Error(`script left in ${name}`);
    writeFileSync(file, after);
    html++;
  } else if (file.endsWith(".js") || (file.endsWith(".txt") && !["/robots.txt", "/llms.txt", "/llms-full.txt"].includes(name))) {
    rmSync(file);
    removed++;
  }
}
for (const extra of ["/_not-found.html", "/_not-found", "/404"]) rmSync(root + extra, { recursive: true, force: true });
writeFileSync(join(root, ".nojekyll"), "");
if (!statSync(join(root, "404.html")).size) throw new Error("404.html missing");
console.log(`postbuild: ${html} HTML files without scripts, ${removed} runtime files removed`);
