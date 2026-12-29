import type { MetadataRoute } from "next";
import { ORIGIN } from "@/lib/data";
import { pages } from "@/lib/pages";

export const dynamic = "force-static";
/** Dates come from the content files and change only when a text changes. */
export default (): MetadataRoute.Sitemap => [
  ...pages.map((p) => ({ url: ORIGIN + p.path, lastModified: p.updated })),
  // Standalone French documents. There is no Tarot Garde product page.
  { url: ORIGIN + "/tarotgarde/privacy/", lastModified: "2026-12-29" },
  { url: ORIGIN + "/tarotgarde/support/", lastModified: "2026-12-29" },
];
