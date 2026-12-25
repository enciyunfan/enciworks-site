import { LANG_NAMES } from "@/lib/data";
import { ui } from "@/content/ui";

/** Anchors that existed on the old one-page translations. */
const OLD_ANCHOR: Record<string, string> = { "zh-Hans": "zh" };

/** The ids keep old links such as /wattpane/#de or /split/#zh useful: they land on, and highlight, the right language. */
export function LanguageNav({ langs, lang, path }: { langs: string[]; lang: string; path: (lang: string) => string }) {
  if (langs.length < 2) return null;
  return (
    <nav className="langs" aria-label={ui[lang].languages}>
      {langs.map((l) => (
        <a key={l} id={OLD_ANCHOR[l] ?? l} href={path(l)} lang={l} hrefLang={l} aria-current={l === lang ? "page" : undefined}>{LANG_NAMES[l]}</a>
      ))}
    </nav>
  );
}
