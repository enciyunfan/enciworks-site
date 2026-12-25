import type { Metadata, Viewport } from "next";
import { findPage } from "@/lib/pages";
import { ORIGIN } from "@/lib/data";
import { sans } from "@/lib/fonts";
import "../globals.css";

type Params = { params: Promise<{ path?: string[] }> };

export const metadata: Metadata = {
  metadataBase: new URL(ORIGIN),
  icons: { icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/icon.svg", type: "image/svg+xml" }], apple: "/apple-touch-icon.png" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, colorScheme: "light dark" };

export default async function RootLayout({ children, params }: Params & { children: React.ReactNode }) {
  const page = findPage((await params).path);
  return (
    <html lang={page?.lang ?? "en"} className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
