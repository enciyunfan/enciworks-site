import { apps, getApp, ORIGIN, price, shortName, type App } from "./data";
import { content } from "@/content";
import { about, home, SITE_UPDATED, sitePrivacy, supportHub, terms } from "@/content/site";
import { ui } from "@/content/ui";

interface Base { path: string; lang: string; title: string; description: string; updated: string }
export type Page = Base & (
  | { kind: "home" | "about" | "support" | "privacy" | "terms" }
  | { kind: "app-privacy" | "app-support"; app: App }
  | { kind: "product"; app: App; alternates: Record<string, string> }
  | { kind: "guide"; app: App; guide: string; alternates: Record<string, string> });

export const productPath = (app: App, lang: string) =>
  lang === app.defaultLang ? `/${app.slug}/` : `/${app.slug}/${lang.toLowerCase()}/`;

/** Guides keep their old addresses for English: /wattpane/supported-inverters/, /wattpane/de/supported-inverters/. */
export const guidePath = (app: App, guide: string, lang: string) =>
  lang === "en" ? `/${app.slug}/${guide}/` : `/${app.slug}/${lang.toLowerCase()}/${guide}/`;

/** "Free to use. Pro is $12.99 once." Null for an app without a purchase. */
export function pricingLine(app: App, lang: string): string | null {
  const own = content[app.slug].product?.copy[lang].pricing, cost = price(app, lang);
  return own ? own.replace("{price}", cost ?? "") : cost && ui[lang].pricing(cost);
}

export const hasProduct = (slug: string) => Boolean(content[slug]?.product);
export const hasLegal = (slug: string) => slug in content;
export const legalLangs = (app: App) => content[app.slug].legalOrder ?? app.siteLangs;

function alternates(langs: string[], path: (lang: string) => string) {
  if (langs.length < 2) return {};
  return { ...Object.fromEntries(langs.map((l) => [l, ORIGIN + path(l)])), "x-default": ORIGIN + path("en") };
}

function requireLangs(app: App, part: string, copy: object, langs = app.siteLangs) {
  const missing = langs.filter((l) => !(l in copy));
  const extra = Object.keys(copy).filter((l) => !langs.includes(l));
  if (missing.length || extra.length) throw new Error(`${app.slug} ${part}: missing [${missing}], unexpected [${extra}]`);
}

function build(): Page[] {
  const updated = SITE_UPDATED;
  const pages: Page[] = [
    { kind: "home", path: "/", lang: "en", title: home.title, description: home.description, updated },
    { kind: "about", path: "/about/", lang: "en", title: about.title, description: about.description, updated },
    { kind: "support", path: "/support/", lang: "en", title: supportHub.title, description: supportHub.description, updated },
    { kind: "privacy", path: "/privacy/", lang: "en", title: sitePrivacy.title, description: sitePrivacy.description, updated },
    { kind: "terms", path: "/terms/", lang: "en", title: terms.title, description: terms.description, updated },
  ];
  for (const app of apps) {
    const c = content[app.slug];
    if (!c) continue;
    if (c.product) {
      const { copy } = c.product;
      requireLangs(app, "product", copy);
      for (const lang of app.siteLangs) {
        const p = copy[lang];
        if (p.limits.length !== app.limitCount) throw new Error(`${app.slug} ${lang}: ${p.limits.length} limits, data has ${app.limitCount}`);
        pages.push({ kind: "product", path: productPath(app, lang), lang, title: p.title, description: p.description, updated: c.product.updated, app,
          alternates: alternates(app.siteLangs, (l) => productPath(app, l)) });
      }
    }

    for (const [guide, g] of Object.entries(c.guides ?? {})) {
      const langs = Object.keys(g.copy);
      if (langs.some((l) => !app.siteLangs.includes(l)) || !langs.includes("en")) throw new Error(`${app.slug} ${guide}: languages ${langs}`);
      for (const lang of langs) {
        pages.push({ kind: "guide", path: guidePath(app, guide, lang), lang, app, guide, title: g.copy[lang].title, description: g.copy[lang].description, updated: g.updated,
          alternates: alternates(langs, (l) => guidePath(app, guide, l)) });
      }
    }

    requireLangs(app, "privacy", c.privacy.copy);
    requireLangs(app, "support", c.support.copy);
    const langs = legalLangs(app);
    if ([...langs].sort().join() !== [...app.siteLangs].sort().join()) throw new Error(`${app.slug}: legalOrder does not match siteLangs`);
    const lang = langs[0], t = ui[lang], name = shortName(app, lang);
    pages.push(
      { kind: "app-privacy", path: `/${app.slug}/privacy/`, lang, app, title: `${t.privacy} — ${name}`, description: t.privacyDescription(name), updated: c.privacy.updated },
      { kind: "app-support", path: `/${app.slug}/support/`, lang, app, title: `${t.support} — ${name}`, description: t.supportDescription(name), updated: c.support.updated },
    );
  }
  return pages;
}

export const pages = build();

export interface Crumb { name: string; path?: string }
/** Only pages below a product have a trail. The last entry is the page itself. */
export function crumbs(page: Page): Crumb[] {
  if (page.kind !== "guide" && page.kind !== "app-privacy" && page.kind !== "app-support") return [];
  const t = ui[page.lang];
  return [
    { name: t.apps, path: "/" },
    { name: shortName(page.app, page.lang), path: productPath(page.app, page.lang) },
    { name: page.kind === "guide" ? t.guide : page.kind === "app-privacy" ? t.privacy : t.support },
  ];
}
export const toPath = (segments?: string[]) => (segments?.length ? `/${segments.join("/")}/` : "/");
export const findPage = (segments?: string[]) => pages.find((p) => p.path === toPath(segments));
export { getApp };
