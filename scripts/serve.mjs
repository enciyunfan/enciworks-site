// Serves out/ the way GitHub Pages does: directory indexes, slash redirects, 404.html.
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../out", import.meta.url));
const port = Number(process.env.PORT ?? 4321);
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png",
  ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".csv": "text/csv; charset=utf-8", ".ico": "image/x-icon" };

createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  let file = join(root, normalize(decodeURIComponent(url.pathname)));
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!url.pathname.endsWith("/")) return res.writeHead(301, { Location: url.pathname + "/" }).end();
    file = join(file, "index.html");
  }
  const ok = file.startsWith(root) && existsSync(file);
  if (!ok) file = join(root, "404.html");
  if (!existsSync(file)) return res.writeHead(404).end();
  res.writeHead(ok ? 200 : 404, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream" }).end(readFileSync(file));
}).listen(port, "127.0.0.1", () => console.log(`http://localhost:${port}`));
