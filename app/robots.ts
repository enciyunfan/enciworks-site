import type { MetadataRoute } from "next";
import { ORIGIN } from "@/lib/data";

export const dynamic = "force-static";
/** Everything is open to every crawler, including those that train AI models, as on the old site. */
export default (): MetadataRoute.Robots => ({ rules: { userAgent: "*", allow: "/" }, sitemap: `${ORIGIN}/sitemap.xml` });
