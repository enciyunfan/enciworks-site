import { content } from "@/content";
import { home } from "@/content/site";
import type { Block } from "@/content/types";
import { apps, checkedAt, developer, fullShortName, LANG_NAMES, ORIGIN, osVersion, price, storeName, type App } from "./data";
import { guidePath, pricingLine, productPath } from "./pages";

/* Plain-text summaries built from the same English texts as the pages. */
const url = (path: string) => ORIGIN + path;
const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");
const table = (head: string[], rows: string[][]) =>
  [head, head.map(() => "---"), ...rows].map((r) => `| ${r.map((c) => c.replaceAll("|", "\\|")).join(" | ")} |`).join("\n");
const cost = (app: App) => pricingLine(app, "en") ?? "Free, with no in-app purchases.";
const store = (app: App) => app.storeUrl ? `App Store: ${app.storeUrl}` : "Not released yet, coming to the App Store.";
const languages = (app: App) => app.appLangs.map((l) => LANG_NAMES[l]).join(", ");
const guides = (app: App) => Object.entries(content[app.slug].guides ?? {}).map(([slug, g]) => ({ slug, ...g, en: g.copy.en }));
const intro = `# ${developer.siteName}

> ${home.lead}

- Developer: ${developer.displayName} (App Store seller name: ${developer.storeSellerName})
- Contact: ${developer.contactEmail}
- Facts checked on ${checkedAt}. Prices differ by country, and the App Store price applies.`;

export function llms(): string {
  const line = (app: App) => `- [${fullShortName(app)}](${url(productPath(app, "en"))}): ${app.oneLiner} ${cost(app)} ${store(app)}`;
  const live = apps.filter((a) => a.storeUrl), coming = apps.filter((a) => !a.storeUrl);
  return [
    intro,
    `Full text of the product pages and guides: ${url("/llms-full.txt")}`,
    `## Apps\n\n${live.map(line).join("\n")}`,
    coming.length && `## Coming to the App Store\n\n${coming.map(line).join("\n")}`,
    `## Guides\n\n${apps.flatMap((a) => guides(a).map((g) => `- [${g.en.h1}](${url(guidePath(a, g.slug, "en"))}): ${g.en.description}`)).join("\n")}`,
    `## Privacy and support\n\n${apps.map((a) => `- ${fullShortName(a)}: [privacy policy](${url(`/${a.slug}/privacy/#en`)}), [support](${url(`/${a.slug}/support/#en`)})`).join("\n")}`,
  ].filter(Boolean).join("\n\n") + "\n";
}

const block = (b: Block) => [
  `#### ${b.h}`, ...(b.p ?? []), b.code && "```\n" + b.code + "\n```", b.table && table(b.table.head, b.table.rows), b.ul && list(b.ul),
  b.ol && b.ol.map((t, i) => `${i + 1}. ${t}`).join("\n"), ...(b.after ?? []), b.file && `[${b.file.label}](${url(b.file.href)})`,
].filter(Boolean).join("\n\n");

function full(app: App): string {
  const c = content[app.slug].product!.copy.en;
  const amount = price(app, "en") ?? "";
  return [
    `## ${fullShortName(app)}`,
    list([
      `Page: ${url(productPath(app, "en"))}`, store(app), `Name in the App Store: ${storeName(app, "en")}`,
      `Devices: ${app.devices.join(", ")} with iOS or iPadOS ${osVersion(app)} or later`, `Languages: ${languages(app)}`,
      `Privacy policy: ${url(`/${app.slug}/privacy/#en`)}`, `Support: ${url(`/${app.slug}/support/#en`)}`,
    ]),
    c.lead,
    ...c.features.map((f) => `### ${f.title}\n\n${f.text}`),
    c.compat && [`### ${c.compat.title}`, c.compat.intro, table(c.compat.head, c.compat.rows.map(([n, d, how]) => [d ? `${n} (${d})` : n, how])), c.compat.note].filter(Boolean).join("\n\n"),
    `### ${c.priceTitle}\n\n${c.priceIntro.replace("{price}", amount)} ${c.priceNote}\n\n${c.freeTitle}:\n\n${list(c.free)}`,
    c.paid && `${c.paidTitle}:\n\n${list(c.paid)}`,
    `### ${c.limitsTitle}\n\n${list(c.limits)}`,
    `### ${c.faqTitle}\n\n${c.faq.map((f) => `**${f.q}** ${f.a}`).join("\n\n")}`,
    `### ${c.privacyTitle}\n\n${c.privacy}`,
    c.disclaimer,
    ...guides(app).map((g) => [
      `### Guide: ${g.en.h1}`, `${url(guidePath(app, g.slug, "en"))} (first published ${g.published}, last updated ${g.updated})`, g.en.lead,
      ...g.en.blocks.map(block), `#### Sources\n\n${list(g.en.sources.map((s) => `[${s.label}](${s.url})`))}`, g.en.disclaimer,
    ].filter(Boolean).join("\n\n")),
  ].filter(Boolean).join("\n\n");
}

export const llmsFull = () => [intro, ...apps.map(full)].join("\n\n") + "\n";
