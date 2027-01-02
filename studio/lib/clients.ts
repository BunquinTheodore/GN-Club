export type Client = {
  name: string;
  /** Path under /public. Add it when a real logo file exists; the name shows until then. */
  logo?: string;
  /** Set for a dark mark that needs a white panel. */
  light?: boolean;
};

export const clients: Client[] = [
  { name: "GN Media", logo: "/images/brands/gn-media-logo.jpg" },
  { name: "GN Ventures", logo: "/images/brands/gn-ventures-logo.jpg" },
  { name: "MAZAL", logo: "/images/brands/mazal-liquid-metal.webp" },
  { name: "Chainlink", logo: "/images/brands/chainlink-logo.png", light: true },
  { name: "LBank", logo: "/images/brands/lbank-logo.png" },
  { name: "OKX Wallet", logo: "/images/brands/okx-wallet-logo.png" },
  { name: "PizzaDAO", logo: "/images/brands/pizzadao-logo.png" },
  { name: "FundedXYZ", logo: "/images/brands/fundedxyz-logo.svg" },
  { name: "Trade Paradex", logo: "/images/brands/paradex-logo.svg" },
  { name: "Worldbex", logo: "/images/brands/worldbex-logo.png" },
];
