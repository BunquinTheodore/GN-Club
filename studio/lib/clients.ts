export type Client = {
  name: string;
  /** Path under /public. Add it when a real logo file exists; the name shows until then. */
  logo?: string;
};

export const clients: Client[] = [
  { name: "GN Media", logo: "/images/brands/gn-media-logo.jpg" },
  { name: "GN Ventures", logo: "/images/brands/gn-ventures-logo.jpg" },
  { name: "MAZAL", logo: "/images/brands/mazal-logo.jpg" },
  { name: "Chainlink" },
  { name: "LBank" },
  { name: "OKX Wallet" },
  { name: "PizzaDAO" },
  { name: "FundedXYZ" },
  { name: "Trade Paradex" },
  { name: "Worldbex" },
];
