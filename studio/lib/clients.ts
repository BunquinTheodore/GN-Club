export type Client = {
  name: string;
  /** Path under /public. Add it when a real logo file exists; the name shows until then. */
  logo?: string;
  /** Set for a dark mark that needs a white panel. */
  light?: boolean;
  /** A white logo that is shown black on its white panel. */
  ink?: boolean;
};

export const clients: Client[] = [
  { name: "Bitunix", logo: "/images/brands/bitunix-logo.png" },
  { name: "WOCEE", logo: "/images/brands/wocee-logo.png", light: true },
  { name: "LBank", logo: "/images/brands/lbank-logo.png" },
  { name: "BingX", logo: "/images/brands/bingx-logo.png", light: true },
  { name: "OKX Wallet", logo: "/images/brands/okx-wallet-logo-black.png", light: true },
  { name: "PizzaDAO", logo: "/images/brands/pizzadao-logo.png" },
  { name: "Trade Paradex", logo: "/images/brands/paradex-logo.svg", light: true, ink: true },
  { name: "FundedXYZ", logo: "/images/brands/fundedxyz-logo.svg" },
];
