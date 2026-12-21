import type { NextConfig } from "next";

// Sent with every response. The CSP is limited to directives that do not restrict where scripts,
// styles or media load from, so it cannot break the statically rendered pages.
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: "base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    // Local /public images still route through Next's optimizer (resizing,
    // AVIF/WebP negotiation) — only remote Unsplash URLs skip it per-image via
    // DuotoneImage's own `unoptimized={isRemote}`, since re-fetching those
    // server-side is what exhausts Vercel's optimization quota.
  },
};

export default nextConfig;
