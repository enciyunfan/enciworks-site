import { developer, image, longDate, shortName, type App } from "@/lib/data";
import { guidePath, productPath } from "@/lib/pages";
import { theme } from "@/lib/themes";
import { content } from "@/content";
import { ui } from "@/content/ui";
import { LanguageNav } from "./LanguageNav";
import { Blocks, Text } from "./Text";

export function Guide({ app, guide, lang }: { app: App; guide: string; lang: string }) {
  const g = content[app.slug].guides![guide];
  const c = g.copy[lang];
  const t = ui[lang];
  return (
    <article className="text-page guide" style={theme(app.slug)}>
      <LanguageNav langs={Object.keys(g.copy)} lang={lang} path={(l) => guidePath(app, guide, l)} />
      <p className="app-name"><img className="icon" {...image(`${app.slug}/icon.webp`)} alt="" /><a href={productPath(app, lang)}>{shortName(app, lang)}</a></p>
      <h1>{c.h1}</h1>
      <p className="note">{developer.displayName}. {t.published.replace("{date}", longDate(g.published, lang))}. {t.updated.replace("{date}", longDate(g.updated, lang))}</p>
      <p className="lead"><Text>{c.lead}</Text></p>
      <Blocks blocks={c.blocks} />
      <section>
        <h2>{t.sources}</h2>
        <ul>{c.sources.map((s) => <li key={s.url}><a href={s.url}>{s.label}</a></li>)}</ul>
      </section>
      {c.disclaimer && <p className="disclaimer">{c.disclaimer}</p>}
    </article>
  );
}
