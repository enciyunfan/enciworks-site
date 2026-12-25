import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { developer } from "@/lib/data";
import { findPage, pages } from "@/lib/pages";
import { Shell } from "@/components/Shell";
import { Crumbs } from "@/components/Crumbs";
import { jsonLd } from "@/lib/jsonld";
import { shareImage } from "@/lib/share";
import { Home } from "@/components/Home";
import { Product } from "@/components/Product";
import { Guide } from "@/components/Guide";
import { AppLegal } from "@/components/AppLegal";
import { About, SitePrivacy, SupportHub, Terms } from "@/components/SitePages";

type Params = { params: Promise<{ path?: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () => pages.map((p) => ({ path: p.path.split("/").filter(Boolean) }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const page = findPage((await params).path);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path, languages: "alternates" in page ? page.alternates : undefined },
    openGraph: {
      type: page.kind === "guide" ? "article" : "website", siteName: developer.siteName, title: page.title, description: page.description, url: page.path,
      images: [shareImage(page)],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function Route({ params }: Params) {
  const page = findPage((await params).path);
  if (!page) notFound();
  return (
    <Shell current={page.path}>
      {/* Data for search engines. "<" is escaped so no text can end the element. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(page)).replace(/</g, "\\u003c") }} />
      <Crumbs page={page} />
      {page.kind === "home" && <Home />}
      {page.kind === "about" && <About />}
      {page.kind === "support" && <SupportHub />}
      {page.kind === "privacy" && <SitePrivacy />}
      {page.kind === "terms" && <Terms />}
      {page.kind === "product" && <Product app={page.app} lang={page.lang} />}
      {page.kind === "guide" && <Guide app={page.app} guide={page.guide} lang={page.lang} />}
      {page.kind === "app-privacy" && <AppLegal app={page.app} type="privacy" />}
      {page.kind === "app-support" && <AppLegal app={page.app} type="support" />}
    </Shell>
  );
}
