import type { ReactNode } from "react";
import { developer } from "@/lib/data";

const NAV = [["/", "Apps"], ["/support/", "Support"], ["/about/", "About"]] as const;

export function Shell({ current, children }: { current: string; children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-head" lang="en">
        <a className="wordmark" href="/">{developer.siteName}</a>
        <nav aria-label="Site">
          {NAV.map(([href, label]) => (
            <a key={href} href={href} aria-current={current === href ? "page" : undefined}>{label}</a>
          ))}
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer className="site-foot" lang="en">
        <p>Made by {developer.displayName}. <a href={`mailto:${developer.contactEmail}`}>{developer.contactEmail}</a></p>
        <nav aria-label="Legal"><a href="/privacy/">Website privacy</a><a href="/terms/">Terms of use</a></nav>
      </footer>
    </>
  );
}
