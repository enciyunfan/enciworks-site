import { content } from "@/content";
import { home } from "@/content/site";
import { developer, image, ORIGIN, osVersion, shortName, storeName, type App } from "./data";
import { crumbs, productPath, type Page } from "./pages";
import { shareImage } from "./share";

/* schema.org data. Everything here is also visible on the page. There are no ratings or reviews, so none are claimed. */
const url = (path: string) => ORIGIN + path;
const PERSON = `${ORIGIN}/#person`, SITE = `${ORIGIN}/#website`;
const author = { "@type": "Person", "@id": PERSON, name: developer.displayName, url: url("/about/") };

const person = { ...author, alternateName: developer.storeSellerName, sameAs: [developer.developerPage, `https://${developer.legacyHost}/`] };
const website = { "@type": "WebSite", "@id": SITE, name: developer.siteName, url: url("/"), description: home.lead, inLanguage: "en", publisher: { "@id": PERSON } };

function software(app: App, lang: string, page: Page) {
  const c = content[app.slug].product!.copy[lang];
  const game = app.schemaApplicationCategory === "GameApplication";
  return {
    "@type": game ? ["VideoGame", "MobileApplication"] : "SoftwareApplication",
    "@id": `${url(productPath(app, app.defaultLang))}#app`,
    name: shortName(app, lang),
    alternateName: storeName(app, lang), // the name in the App Store
    description: c.lead,
    url: url(page.path),
    image: url(shareImage(page).url),
    screenshot: url(image(`${app.slug}/${lang}/iphone-01.webp`).src),
    applicationCategory: app.schemaApplicationCategory,
    operatingSystem: `iOS ${osVersion(app)}, iPadOS ${osVersion(app)}`,
    availableOnDevice: app.devices.join(", "),
    inLanguage: app.appLangs,
    featureList: c.features.map((f) => f.title),
    author,
    // List the download price only. Optional upgrades are described in the text.
    ...(app.storeUrl && {
      downloadUrl: app.storeUrl,
      offers: { "@type": "Offer", price: app.paidDownload ? String(Object.values(app.price)[0]) : "0", priceCurrency: Object.keys(app.price)[0] ?? "USD", url: app.storeUrl },
    }),
  };
}

export function jsonLd(page: Page) {
  const graph: object[] = [];
  if (page.kind === "home" || page.kind === "about") graph.push(website, person);
  if (page.kind === "product") graph.push(software(page.app, page.lang, page));
  if (page.kind === "guide") {
    const g = content[page.app.slug].guides![page.guide], c = g.copy[page.lang];
    graph.push({
      "@type": "TechArticle", headline: c.h1, description: c.lead.replaceAll("`", ""), url: url(page.path), mainEntityOfPage: url(page.path), image: url(shareImage(page).url),
      inLanguage: page.lang, datePublished: g.published, dateModified: g.updated, author, citation: c.sources.map((s) => s.url),
    });
  }
  const trail = crumbs(page);
  if (trail.length) {
    graph.push({ "@type": "BreadcrumbList", itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: url(t.path ?? page.path) })) });
  }
  if (!graph.length) graph.push({ "@type": "WebPage", name: page.title, url: url(page.path), inLanguage: page.lang, dateModified: page.updated, isPartOf: { "@type": "WebSite", "@id": SITE, name: developer.siteName, url: url("/") } });
  return { "@context": "https://schema.org", "@graph": graph };
}
