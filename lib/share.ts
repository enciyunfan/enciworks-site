import { developer, shortName } from "./data";
import type { Page } from "./pages";

/** One picture per app, made by scripts/make_share.mjs. */
export const shareImage = (page: Page) => "app" in page
  ? { url: `/share/${page.app.slug}.jpg`, width: 1200, height: 630, alt: `${shortName(page.app, page.lang)}, ${developer.siteName}` }
  : { url: "/share/site.jpg", width: 1200, height: 630, alt: `${developer.siteName}, ${developer.displayName}` };
