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

export type Feature = {
  title: string;
  text: string;
  photos: { image: string; label: string }[];
};

/** The two events told at more length, above the wall. */
export const features: Feature[] = [
  {
    title: "30 cities, one pizza party",
    text: "The 2026 Global Pizza Party, held across 30 cities with Anytime Fitness as our main partner.",
    photos: [
      { image: "pizza-gym-boxes", label: "Six people at Anytime Fitness holding open pizza boxes and smiling" },
      { image: "pizza-gym-crew", label: "A gym crew eating pizza together around a stack of pizza boxes" },
    ],
  },
  {
    title: "our side event in singapore",
    text: "An international side event with panel talks, filmed interviews and a packed networking floor.",
    photos: [
      { image: "singapore-floor", label: "A packed networking floor at the Singapore side event" },
      { image: "singapore-panel", label: "Three speakers on stools during a panel talk" },
      { image: "singapore-studio", label: "Two people in the interview room, next to a camera and table mics" },
    ],
  },
];

export const moreEvents = [
  "Join Mazal",
  "FundedXYZ Online Trading Competition",
  "Cryptita Showcase",
  "LBank Coffee Consensus: Alabang",
  "TraderFest 2026",
  "WOCEE 2026 Radio Guesting",
  "BITCON 2026",
  "Buidlers/Bitunix Trader Meetup",
  "Global Blockchain Show 2025",
];
