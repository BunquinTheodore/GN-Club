import type { Metadata, Viewport } from "next";
import { Anybody, Figtree } from "next/font/google";
import { site } from "@/lib/site";
import { Motion } from "@/components/motion";
import "./globals.css";

const display = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display-face" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });

const title = "GN Club | Events that move your community";

export const metadata: Metadata = {
  metadataBase: new URL("https://proposal.gnclubs.events"),
  title,
  description: site.bio,
  // A design proposal: not for search engines while gnclubs.events is the live site.
  robots: { index: false, follow: false },
  openGraph: { title, description: site.bioShort, siteName: "GN Club", type: "website" },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased">
        <Motion>{children}</Motion>
      </body>
    </html>
  );
}
