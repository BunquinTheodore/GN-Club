import type { NextConfig } from "next";

// What a page may load, by exact host. Whatever is not listed falls back to this site itself (fonts, video, requests).
// A new embed, video host or analytics script needs its host here, and tests/headers.test.mjs fails until it has one.
const contentSecurityPolicy = [
  "default-src 'self'",
  // The pages are static, so the inline scripts Next puts in them cannot carry a per-request nonce. React only needs
  // eval in development.
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  // data: is for the button rings (metal-fx). Unsplash serves the stock photos in lib/media.ts.
  "img-src 'self' data: https://images.unsplash.com",
  "frame-src 'none'",
  "worker-src 'none'",
  "object-src 'none'",
  "base-uri 'none'",
  // The contact form is sent by script. The browser itself never submits a form, so what a visitor typed cannot end up
  // in an address.
  "form-action 'none'",
  "frame-ancestors 'none'",
].join("; ");

// Sent with every response.
const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), hid=(), midi=(), display-capture=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  images: {
    // Only our own /public pictures go through the image service. Remote stock photos skip it (`unoptimized` in
    // DuotoneImage), so no outside host is listed. Picture names are plain: letters, digits, dash and underscore.
    localPatterns: [{ pathname: "/+([a-zA-Z0-9_./-]).+([a-zA-Z0-9])", search: "" }],
    // A resized picture is kept for a month, which spares Vercel's monthly allowance. Give a picture that changes a new
    // file name, or visitors can keep seeing the old one for up to that long.
    minimumCacheTTL: 31 * 24 * 60 * 60,
  },
};

export default nextConfig;
