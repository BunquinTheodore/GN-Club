import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { site } from "@/lib/site";
import { SmoothScroll } from "@/components/motion";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://proposal.gnclubs.events"),
  title: "GN Club Studio | Event Production, Activations & Community Experiences",
  description: site.bio,
  // A design proposal: not for search engines while gnclubs.events is the live site.
  robots: { index: false, follow: false },
  openGraph: {
    title: "GN Club Studio | Event Production, Activations & Community Experiences",
    description: site.bioShort,
    siteName: "GN Club Studio",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-paper font-sans text-ink antialiased">
        {children}
        <SmoothScroll />
      </body>
    </html>
  );
}
