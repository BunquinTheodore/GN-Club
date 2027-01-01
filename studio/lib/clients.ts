/**
 * "Trusted by" strip entries. `logo` (a lib/media.ts key) renders a real
 * mark; entries without one fall back to a text wordmark.
 */
export type Client = {
  name: string;
  logo?: string;
};

export const clients: Client[] = [
  { name: "GN Media", logo: "brand.gnMedia" },
  { name: "GN Ventures", logo: "brand.gnVentures" },
  { name: "MAZAL", logo: "brand.mazal" },
  { name: "Chainlink" },
  { name: "LBank" },
  { name: "OKX Wallet" },
  { name: "PizzaDAO" },
  { name: "FundedXYZ" },
  { name: "Trade Paradex" },
  { name: "Worldbex" },
  { name: "Studio One" },
  { name: "Founders Summit" },
];
