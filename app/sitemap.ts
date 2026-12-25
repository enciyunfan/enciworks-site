import type { MetadataRoute } from "next";
import { ORIGIN } from "@/lib/data";
import { pages } from "@/lib/pages";

export const dynamic = "force-static";
/** Dates come from the content files and change only when a text changes. */
export default (): MetadataRoute.Sitemap => pages.map((p) => ({ url: ORIGIN + p.path, lastModified: p.updated }));
