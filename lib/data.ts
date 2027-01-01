import raw from "@/data/public-apps.json";
import media from "@/data/media.json";

export type Status = "live" | "in_review" | "pre_release";
export interface App {
  slug: string;
  status: Status;
  names: Record<string, string>;
  /** Used on pages in languages the store name does not cover. */
  romanName: string | null;
  oneLiner: string;
  storeUrl: string | null;
  version: string | null;
  minIOS: string;
  devices: string[];
  schemaApplicationCategory: string;
  defaultLang: string;
  siteLangs: string[];
  /** Languages of the app itself. The website may have more. */
  appLangs: string[];
  price: Record<string, number>;
  free: boolean;
  paidDownload?: boolean;
  familySharing: boolean | null;
  limitCount: number;
  trademarks: string[];
}

export const developer = raw.developer;
/** Apps with their own websites. Named once on the about page, never listed with the others. */
export const otherApps = raw.otherApps;
export const checkedAt = raw.checkedAt;
export const apps = raw.apps as unknown as App[];
export const ORIGIN = `https://${developer.domain}`;

export const LANG_NAMES: Record<string, string> = {
  en: "English", de: "Deutsch", fr: "Français", it: "Italiano", es: "Español", nl: "Nederlands",
  "pt-BR": "Português (Brasil)", ja: "日本語", ko: "한국어", "zh-Hant": "繁體中文", "zh-Hans": "简体中文",
};

export function getApp(slug: string): App {
  const app = apps.find((a) => a.slug === slug);
  if (!app) throw new Error(`Unknown app ${slug}`);
  return app;
}

/** "Wattpane: Local Solar Display" -> "Wattpane" */
const brand = (name: string) => name.split(/\s*[:：]\s*|\s+[-·―]\s+/)[0];
/** The full name in the App Store. */
export const storeName = (app: App, lang: string) => app.names[lang] ?? app.names.en ?? app.names[app.defaultLang];
/** The name used in that language: SplitLap in English, SPLIT in Chinese. */
export const shortName = (app: App, lang = "en") => app.names[lang] ? brand(app.names[lang]) : app.romanName ?? brand(storeName(app, lang));

/** Adds the name used in other languages when it differs: "SplitLap (SPLIT)". */
export function fullShortName(app: App) {
  const others = [...new Set(Object.values(app.names).map(brand))].filter((n) => n !== shortName(app));
  return others.length ? `${shortName(app)} (${others.join(", ")})` : shortName(app);
}

const EURO = new Set(["de", "fr", "it", "es", "nl"]);

/** Only prices that were actually checked. Never converts between currencies. */
export function price(app: App, lang: string): string | null {
  const known = Object.keys(app.price);
  if (!known.length) return null;
  const currency = EURO.has(lang) && "EUR" in app.price ? "EUR" : known[0];
  const amount = app.price[currency];
  // Swiss francs are written the Swiss way (CHF 14.90) in every language.
  return new Intl.NumberFormat(currency === "CHF" ? "de-CH" : lang === "en" ? "en-US" : lang, {
    style: "currency", currency, minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}

export const longDate = (iso: string, lang: string) =>
  new Intl.DateTimeFormat(lang, { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));

export const osVersion = (app: App) => app.minIOS.replace(/\.0$/, "");

export function image(path: string) {
  const size = (media as Record<string, { w: number; h: number }>)[path];
  if (!size) throw new Error(`Missing image ${path}. Run scripts/make_media.py`);
  return { src: `/media/${path}`, width: size.w, height: size.h };
}
