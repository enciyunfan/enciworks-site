export interface Faq { q: string; a: string }
export interface Feature { title: string; text: string; alt: string }

export interface ProductCopy {
  title: string;
  description: string;
  h1: string;
  lead: string;
  heroAlt: string;
  /** Says that the screens show sample data, where they do. */
  demoNote?: string;
  /** The first goes with the wide screen, the other two with the phone screens. */
  features: [Feature, Feature, Feature];
  compat?: { title: string; intro: string; head: [string, string]; rows: [name: string, detail: string, how: string][]; note?: string };
  /** One line under the store button. {price} is filled in. */
  pricing?: string;
  priceTitle: string;
  priceIntro: string;
  freeTitle: string;
  free: string[];
  paidTitle?: string;
  paid?: string[];
  priceNote: string;
  limitsTitle: string;
  limits: string[];
  privacyTitle: string;
  privacy: string;
  faqTitle: string;
  faq: Faq[];
  disclaimer?: string;
}

/** `stack` turns each row into a labelled block on narrow screens. */
export interface Table { head: string[]; rows: string[][]; stack?: boolean }
/** Shown in this order: paragraphs, code, table, list, closing notes. Text in `backticks` becomes code. */
export interface Block { h: string; p?: string[]; code?: string; table?: Table; ul?: string[]; ol?: string[]; after?: string[]; file?: { href: string; label: string } }
export interface LegalCopy { title: string; meta: string; intro: string; blocks: Block[] }

export interface GuideCopy {
  title: string;
  description: string;
  h1: string;
  /** Answers the question in the title straight away. */
  lead: string;
  blocks: Block[];
  sources: { label: string; url: string }[];
  disclaimer?: string;
}

export interface AppContent {
  /** Left out until the product page is written; privacy and support can be published first. */
  product?: { updated: string; copy: Record<string, ProductCopy>; wide: string; phones: [string, string]; showEnd?: string | string[]; showWhole?: string };
  /** Order of the language sections on the privacy and support pages. Default: siteLangs. */
  legalOrder?: string[];
  privacy: { effective?: string; updated: string; copy: Record<string, LegalCopy> };
  support: { updated: string; copy: Record<string, LegalCopy> };
  guides?: Record<string, { published: string; updated: string; copy: Record<string, GuideCopy> }>;
}
