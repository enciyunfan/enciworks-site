import { image, osVersion, price, shortName, type App } from "@/lib/data";
import { guidePath, pricingLine, productPath } from "@/lib/pages";
import { theme } from "@/lib/themes";
import { content } from "@/content";
import { ui } from "@/content/ui";
import { LanguageNav } from "./LanguageNav";

export function Product({ app, lang }: { app: App; lang: string }) {
  const { product, guides = {} } = content[app.slug];
  const { copy, wide, phones, showEnd, showWhole } = product!;
  const c = copy[lang];
  const t = ui[lang];
  const name = shortName(app, lang);
  const cost = price(app, lang);
  const pricing = pricingLine(app, lang);
  const shot = (file: string) => image(`${app.slug}/${lang}/${file}.webp`);
  const [main, ...more] = c.features;
  const guideLinks = Object.entries(guides).filter(([, g]) => lang in g.copy);
  return (
    <article className="product" style={theme(app.slug)}>
      <div className="hero">
        <div className="hero-in">
          <LanguageNav langs={app.siteLangs} lang={lang} path={(l) => productPath(app, l)} />
          <div className="hero-text">
            <p className="app-name"><img className="icon" {...image(`${app.slug}/icon.webp`)} alt="" /><span>{name}</span></p>
            <h1>{c.h1}</h1>
            <p className="lead">{c.lead}</p>
            {app.storeUrl
              ? <a className="badge" href={app.storeUrl}><img src={`/badges/${lang}.svg`} width={150} height={50} alt={t.badgeAlt} /></a>
              : <p className="coming">{t.coming}</p>}
            <p className="facts">{pricing && <>{pricing}<br /></>}{t.systems(osVersion(app), app.devices.join(", "))}</p>
          </div>
          <img className="screen" {...shot("iphone-01")} alt={c.heroAlt} fetchPriority="high" />
        </div>
      </div>

      <div className="wrap">
        <section className="wall">
          <div>
            <h2>{main.title}</h2>
            <p>{main.text}</p>
            {c.demoNote && <p className="note">{c.demoNote}</p>}
          </div>
          <img className="tablet" {...shot(wide)} alt={main.alt} loading="lazy" decoding="async" />
        </section>

        <div className="pair">
          {phones.map((file, i) => [file, more[i]] as const).map(([file, f]) => (
            <section key={file}>
              <div className={[showEnd].flat().includes(file) ? "peek peek-end" : file === showWhole ? "peek peek-whole" : "peek"}><img className="screen" {...shot(file)} alt={f.alt} loading="lazy" decoding="async" /></div>
              <h2>{f.title}</h2>
              <p>{f.text}</p>
            </section>
          ))}
        </div>

        {c.compat && (
          <section className="split">
            <div>
              <h2>{c.compat.title}</h2>
              <p>{c.compat.intro}</p>
            </div>
            <div>
              <table>
                <thead><tr>{c.compat.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>
                  {c.compat.rows.map(([name, detail, how]) => (
                    <tr key={name}><th scope="row">{name}{detail && <span>{detail}</span>}</th><td>{how}</td></tr>
                  ))}
                </tbody>
              </table>
              {c.compat.note && <p className="note">{c.compat.note}</p>}
            </div>
          </section>
        )}

        <section className="split">
          <div>
            <h2>{c.priceTitle}</h2>
            <p>{c.priceIntro.replace("{price}", cost ?? "")}</p>
            <p className="note">{c.priceNote}</p>
          </div>
          <div className="plans">
            <div><h3>{c.freeTitle}</h3><ul>{c.free.map((x) => <li key={x}>{x}</li>)}</ul></div>
            {c.paid && <div><h3>{c.paidTitle}</h3><ul>{c.paid.map((x) => <li key={x}>{x}</li>)}</ul></div>}
          </div>
        </section>

        <section className="split">
          <h2>{c.limitsTitle}</h2>
          <ul className="limits">{c.limits.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>

        <section className="split">
          <div>
            <h2>{c.faqTitle}</h2>
            {guideLinks.map(([slug, g]) => <p key={slug}>{t.guide}: <a href={guidePath(app, slug, lang)}>{g.copy[lang].h1}</a></p>)}
          </div>
          <div className="faq">{c.faq.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}</div>
        </section>

        <section className="split">
          <h2>{c.privacyTitle}</h2>
          <div>
            <p>{c.privacy}</p>
            <p className="links"><a href={`/${app.slug}/privacy/#${lang}`}>{t.privacy}</a><a href={`/${app.slug}/support/#${lang}`}>{t.support}</a></p>
          </div>
        </section>

        {c.disclaimer && <p className="disclaimer">{c.disclaimer}</p>}
      </div>
    </article>
  );
}
