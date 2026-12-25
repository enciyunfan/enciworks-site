import { image, LANG_NAMES, longDate, shortName, type App } from "@/lib/data";
import { hasProduct, legalLangs, productPath } from "@/lib/pages";
import { content } from "@/content";
import { ui } from "@/content/ui";
import { Blocks, Text } from "./Text";

/** One page with every language, because App Store links point at anchors such as /split/privacy/#en. */
export function AppLegal({ app, type }: { app: App; type: "privacy" | "support" }) {
  const c = content[app.slug];
  const doc = c[type];
  const langs = legalLangs(app);
  const other = type === "privacy" ? "support" : "privacy";
  return (
    <div className="text-page legal">
      <nav className="langs" aria-label={ui[langs[0]].languages}>
        {langs.map((l) => <a key={l} href={`#${l}`} lang={l}>{LANG_NAMES[l]}</a>)}
      </nav>
      {langs.map((lang, i) => {
        const copy = doc.copy[lang];
        const H = i === 0 ? "h1" : "h2";
        return (
          <section key={lang} id={lang} lang={lang} className="doc">
            <p className="app-name"><img className="icon" {...image(`${app.slug}/icon.webp`)} alt="" loading={i ? "lazy" : "eager"} />{hasProduct(app.slug) ? <a href={productPath(app, lang)}>{shortName(app, lang)}</a> : <span>{shortName(app, lang)}</span>}</p>
            <H className="doc-title">{copy.title}</H>
            <p className="note">{copy.meta
              .replace("{effective}", c.privacy.effective ? longDate(c.privacy.effective, lang) : "")
              .replace("{updated}", longDate(doc.updated, lang))}</p>
            <p className="lead"><Text>{copy.intro}</Text></p>
            <Blocks blocks={copy.blocks} level={i === 0 ? 2 : 3} />
            <p className="links"><a href={`/${app.slug}/${other}/#${lang}`}>{ui[lang][other]}</a></p>
          </section>
        );
      })}
    </div>
  );
}
