import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import { sans } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = { title: "Page not found — Enci Works", description: "This address does not lead to a page." };

export default function NotFound() {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <Shell current="">
          <div className="text-page">
            <h1>This page does not exist</h1>
            <p className="lead">The address may be mistyped, or the page may have moved.</p>
            <p><a href="/">See all apps</a> or <a href="/support/">get support</a>.</p>
          </div>
        </Shell>
      </body>
    </html>
  );
}
