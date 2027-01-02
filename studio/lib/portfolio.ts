export type EventPhoto = {
  title: string;
  kind: string;
  /** File name in public/images/events, without the ending. Each has a photo (.jpg) and a poster version (-poster.png). */
  image: string;
};

/** The photo wall, in order. The first two are shown largest. */
export const featuredEvents: EventPhoto[] = [
  { title: "WOCEE 2026", kind: "Consumer Electronics Expo", image: "wocee" },
  { title: "2026 Global Pizza Party", kind: "Community and meetup", image: "pizza-party" },
  { title: "GN Club Lifestyle: Pickleball Edition", kind: "Community activation", image: "pickleball-3" },
  { title: "LBank Coffee Consensus: Aster", kind: "Community and meetup", image: "coffee-aster-table-3" },
  { title: "CJC Race Launch", kind: "Product launch", image: "cjc-race-launch" },
  { title: "LBank Coffee Consensus: Las Piñas", kind: "Community and meetup", image: "coffee-las-pinas-table" },
  { title: "OKX Trading Battlegrounds", kind: "Trading and esports", image: "okx-battlegrounds" },
  { title: "Bull vs Bear Run", kind: "Trading and esports", image: "bull-vs-bear-crew" },
  { title: "Coinfest Bali", kind: "Conferences and expos", image: "coinfest-bali" },
  { title: "FUTURUM Georgia", kind: "Conferences and expos, abroad", image: "futurum-georgia" },
  { title: "Global AI Show 2025", kind: "Conferences and expos, abroad", image: "global-ai-show" },
  { title: "Web3 Amsterdam", kind: "Conferences and expos, abroad", image: "web3-amsterdam" },
];
