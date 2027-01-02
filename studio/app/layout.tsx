import type { Metadata, Viewport } from "next";
import { Archivo, Bangers } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";
import "./zine.css";

const archivo = Archivo({ subsets: ["latin"], style: ["normal", "italic"], axes: ["wdth"], variable: "--font-archivo" });
const bangers = Bangers({ subsets: ["latin"], weight: "400", variable: "--font-bangers" });

const title = "GN Club | Events that move your community";

export const metadata: Metadata = {
  metadataBase: new URL("https://proposal.gnclubs.events"),
  title,
  description: site.bio,
  // A design proposal: not for search engines while gnclubs.events is the live site.
  robots: { index: false, follow: false },
  openGraph: { title, description: site.bioShort, siteName: "GN Club", type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0d110c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${bangers.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
