export type Project = {
  slug: string;
  /** lib/media.ts key for the cover photo, or null when no confirmed photo exists yet. */
  slot: string | null;
  title: string;
  tag: string;
  /** International events from GN Club's events sheet. */
  abroad?: boolean;
  description: string;
  results: { label: string; value: string }[];
};

/**
 * Case study content — the same real events as the main site's lib/portfolio.ts,
 * trimmed to what this one-page studio site renders (cover, title, tag,
 * description, results). Full write-ups stay on gnclubs.events/work.
 */
export const portfolio: Project[] = [
  {
    slug: "wocee-2026",
    slot: "wocee.1",
    title: "WOCEE 2026",
    tag: "Consumer Electronics Expo",
    description:
      "GN Club produced and activated \"The Nexus Stage\" for the World of Consumer Electronics Expo: programming, branded staging, and on ground crew for a multi day convention floor.",
    results: [
      { label: "Programming Days", value: "Multi Day" },
      { label: "Sessions Hosted", value: "20+" },
      { label: "Stage Build", value: "Custom" },
    ],
  },
  {
    slug: "pickleball-edition",
    slot: "pickleball.1",
    title: "GN Club Lifestyle: Pickleball Edition",
    tag: "Community Activation",
    description:
      "GN Club ran a community pickleball activation on court for LBank Academy: a branded pop up, player giveaways, and on site content capture.",
    results: [
      { label: "Format", value: "On Court Activation" },
      { label: "Activation Type", value: "Community Pop Up" },
      { label: "Sponsor", value: "LBank Academy" },
    ],
  },
  {
    slug: "join-mazal-activation",
    slot: null,
    title: "Join Mazal",
    tag: "Community Marketing & Activation",
    description:
      "GN Club is the events activation and marketing agency behind Mazal, a free Philippine trading community: designing the campaign creative and community programming that turns followers into active members.",
    results: [
      { label: "Weekly Content Cadence", value: "Recurring" },
      { label: "Programs Shipped", value: "Onboarding + Coworking + Schedule Series" },
      { label: "Partner", value: "Mazal (powered by GN Ventures)" },
    ],
  },
  {
    slug: "fundedxyz-online-trading-competition",
    slot: null,
    title: "FundedXYZ Online Trading Competition",
    tag: "Trading & Esports",
    description:
      "GN Club and Mazal led an online trading tournament in partnership with FundedXYZ, where community traders competed virtually for the top performance rankings.",
    results: [
      { label: "Format", value: "Online" },
      { label: "Partner", value: "FundedXYZ" },
      { label: "Led by", value: "GN Club & Mazal" },
    ],
  },
  {
    slug: "coffee-consensus-aster",
    slot: "aster.1",
    title: "LBank Coffee Consensus: Aster",
    tag: "Community & Meetup",
    description:
      "An intimate Coffee Consensus community gathering at the Aster Business Center in partnership with LBank, built around live chart analysis and networking over coffee.",
    results: [
      { label: "Venue", value: "Aster Business Center" },
      { label: "Partner", value: "LBank" },
      { label: "Format", value: "Live Chart Analysis" },
    ],
  },
  {
    slug: "bsu-lipa-web3-seminar",
    slot: null,
    title: "BSU Lipa Web3 Seminar",
    tag: "Educational & Campus",
    description:
      "An educational campus outreach seminar at Batangas State University Lipa covering blockchain fundamentals and the career paths opening up in Web3.",
    results: [
      { label: "Venue", value: "Batangas State University Lipa" },
      { label: "Partner", value: "BSU Lipa" },
      { label: "Focus", value: "Blockchain & Web3 Careers" },
    ],
  },
  {
    slug: "cryptita-showcase",
    slot: null,
    title: "Cryptita Showcase",
    tag: "Conferences & Expos",
    description:
      "GN Club and Mazal co-led the Cryptita Showcase with CrypTita Plays: a Builder Highlight session that brought the local Web3 ecosystem, software developers, and decentralized tech enthusiasts together to test emerging builds.",
    results: [
      { label: "Venue", value: "Aster Business Center, Mandaluyong" },
      { label: "Format", value: "Builder Highlight Session" },
      { label: "Co-Led by", value: "Cryptita, GN Club & Mazal" },
    ],
  },
  {
    slug: "cjc-race-launch",
    slot: "cjc.1",
    title: "CJC Race Launch",
    tag: "Product Launch",
    description:
      "GN Club and CrypTita Plays led the CJC Race Philippines Grand Launch: the on ground event marking the regional rollout of CJC Race, an Arbitrum based, play to earn NFT horse racing platform.",
    results: [
      { label: "Venue", value: "NAOS Esports Arena, Pasay City" },
      { label: "Event Hours", value: "11:00 AM to 7:00 PM" },
      { label: "Led by", value: "GN Club & CrypTita Plays" },
    ],
  },
  {
    slug: "coffee-consensus-alabang",
    slot: null,
    title: "LBank Coffee Consensus: Alabang",
    tag: "Community & Meetup",
    description:
      "GN Club and Mazal hosted the LBank Coffee Consensus at Coffee Syndicate in Alabang: an in person educational workshop for Web3 traders and enthusiasts over artisan brews.",
    results: [
      { label: "Venue", value: "Coffee Syndicate, Alabang" },
      { label: "Partner", value: "LBank" },
      { label: "Led by", value: "GN Club & Mazal" },
    ],
  },
  {
    slug: "traderfest-2026",
    slot: null,
    title: "TraderFest 2026",
    tag: "Conferences & Expos",
    description:
      "GN Club joined TraderFest 2026 as Industry Partner: an esports style live trading tournament that brought a competitive video game format to crypto and forex markets.",
    results: [
      { label: "Venue", value: "Brooklyn Warehouse" },
      { label: "GN Club Role", value: "Industry Partner" },
      { label: "Main Organizer", value: "Crypto Esports League PH" },
    ],
  },
  {
    slug: "wocee-2026-radio-guesting",
    slot: null,
    title: "WOCEE 2026 Radio Guesting",
    tag: "Media & PR",
    description:
      "GN Club co-organized a live radio guesting from the Magic 89.9 studio with Worldbex and Museigen.io, kicking off the countdown to WOCEE 2026.",
    results: [
      { label: "Station", value: "Magic 89.9" },
      { label: "Format", value: "Live Radio Broadcast" },
      { label: "Co-Organizers", value: "GN Club & Museigen.io" },
    ],
  },
  {
    slug: "coffee-consensus-las-pinas",
    slot: "laspinas.1",
    title: "LBank Coffee Consensus: Las Piñas",
    tag: "Community & Meetup",
    description:
      "GN Club hosted the LBank Coffee Consensus at Unlikely Coffee in Las Piñas alongside LBank Academy, BUDI, and Tela Park Pickleball Center: an in person educational workshop for Web3 traders and enthusiasts.",
    results: [
      { label: "Venue", value: "Unlikely Coffee, Las Piñas" },
      { label: "Partner", value: "LBank" },
      { label: "Hosted by", value: "GN Club" },
    ],
  },
  {
    slug: "global-pizza-party-2026",
    slot: "pizza.1",
    title: "2026 Global Pizza Party",
    tag: "Community & Meetup",
    description:
      "GN Club led a hub of PizzaDAO's 6th annual Global Pizza Party, the worldwide celebration marking the anniversary of the first commercial Bitcoin transaction.",
    results: [
      { label: "Host", value: "PizzaDAO" },
      { label: "Cities Worldwide", value: "460+" },
      { label: "Countries", value: "100+" },
    ],
  },
  {
    slug: "blockforge-code-camp",
    slot: null,
    title: "BlockForge Code Camp",
    tag: "Educational & Campus",
    description:
      "GN Club partnered on BlockForge Code Camp, a hands on blockchain and Web3 boot camp organized by Cryptita Plays with local student organizations and supported by the MEXC SEA Foundation.",
    results: [
      { label: "Venue", value: "PHINMA-St. Jude College, Dasmariñas" },
      { label: "Organizer", value: "Cryptita Plays" },
      { label: "Supported by", value: "MEXC SEA Foundation" },
    ],
  },
  {
    slug: "bitcon-2026",
    slot: null,
    title: "BITCON 2026",
    tag: "Event",
    description:
      "BITCON 2026 was a regional technology convention organized by the Batangas Information Technology Society (BITS), focused on putting AI and blockchain to practical use in smart cities, businesses, and governance.",
    results: [
      { label: "Organizer", value: "BITS" },
      { label: "Venue", value: "LASCA Convention Center" },
      { label: "Location", value: "Lipa City, Batangas" },
    ],
  },
  {
    slug: "gate-campus-talk-web3-simplified",
    slot: "gate.1",
    title: "GATE Campus Talk",
    tag: "Educational & Campus",
    description:
      "GN Club partnered on GATE Campus Talk: Web3 Simplified, an educational blockchain seminar at the University of the East Manila organized by GATE Web3, Cryptita Plays, and the UE CCSS Student Council.",
    results: [
      { label: "Venue", value: "University of the East Manila" },
      { label: "Organizers", value: "GATE Web3, Cryptita Plays & UE CCSS" },
      { label: "GN Club Role", value: "Partner" },
    ],
  },
  {
    slug: "okx-wallet-trading-battlegrounds",
    slot: "okx.1",
    title: "OKX Trading Battlegrounds",
    tag: "Trading & Esports",
    description:
      "GN Club hosted the Trading Battlegrounds in partnership with OKX Wallet: a live crypto trading tournament where community traders showcased their strategies on stage.",
    results: [
      { label: "Champion", value: "Aldrin \"Crypto4chun\" Rabino" },
      { label: "Finals Venue", value: "High Grounds Cafe, Quezon City" },
      { label: "Partner", value: "OKX Wallet" },
    ],
  },
  {
    slug: "bull-vs-bear-run",
    slot: "bvb.1",
    title: "Bull vs Bear Run",
    tag: "Trading & Esports",
    description:
      "GN Club co-hosted the inaugural Bull vs Bear Run with Trade Paradex: a live, real money crypto trading esports competition presented by Paradex.",
    results: [
      { label: "Prize Pool", value: "1,000 USDC" },
      { label: "Format", value: "Live Team Trading" },
      { label: "Venue", value: "The Company Manila, Makati" },
    ],
  },
  {
    slug: "web3-on-campus-nu-lipa",
    slot: "nulipa.1",
    title: "Web3 On Campus: NU Lipa",
    tag: "Educational & Campus",
    description:
      "A Web3 campus event at National University Lipa with Cryptita Plays, bringing blockchain fundamentals and builder showcases to students.",
    results: [
      { label: "Venue", value: "National University Lipa" },
      { label: "Organizer", value: "Cryptita Plays" },
      { label: "GN Club Role", value: "Partner" },
    ],
  },
  {
    slug: "coinfest-bali",
    slot: "coinfest.1",
    title: "Coinfest Bali",
    tag: "Conferences & Expos",
    description:
      "The FundedXYZ esport trading competition activation at Coinfest Asia in Bali.",
    results: [
      { label: "Location", value: "Bali, Indonesia" },
      { label: "Format", value: "Trading Competition" },
      { label: "Partner", value: "FundedXYZ" },
    ],
  },
  {
    slug: "bitunix-trader-meetup-malaysia-vietnam",
    slot: null,
    title: "Buidlers/Bitunix Trader Meetup",
    tag: "Community & Meetup",
    abroad: true,
    description:
      "The Buidlers/Bitunix Trader Meetup brought together local crypto traders and Web3 developers across Malaysia and Vietnam for community networking and market strategy discussions.",
    results: [
      { label: "Location", value: "Kuala Lumpur & Ho Chi Minh City" },
      { label: "Format", value: "Meetup Series" },
    ],
  },
  {
    slug: "futurum-georgia",
    slot: "futurum.1",
    title: "FUTURUM Georgia",
    tag: "Conferences & Expos",
    abroad: true,
    description:
      "FUTURUM Payments Georgia brought together banking, fintech, payments, and digital asset leaders in the Caucasus for panel discussions, roundtables, and executive networking sessions.",
    results: [
      { label: "Location", value: "Tbilisi, Georgia" },
      { label: "Venue", value: "Paragraph Golf & Spa Resort Tabori" },
      { label: "Format", value: "International Conference" },
    ],
  },
  {
    slug: "global-blockchain-show-2025",
    slot: null,
    title: "Global Blockchain Show 2025",
    tag: "Conferences & Expos",
    abroad: true,
    description:
      "The Global Blockchain Show Abu Dhabi convened institutional investors, Web3 founders, and policymakers to discuss digital assets, DeFi, and blockchain technology adoption.",
    results: [
      { label: "Location", value: "Abu Dhabi, UAE" },
      { label: "Venue", value: "Space42 Arena" },
      { label: "Format", value: "International Conference" },
    ],
  },
  {
    slug: "global-games-show-2025",
    slot: null,
    title: "Global Games Show 2025",
    tag: "Conferences & Expos",
    abroad: true,
    description:
      "The Global Games Show Abu Dhabi brought together video game studios, publishers, investors, and esports leaders to showcase next generation gaming and interactive tech.",
    results: [
      { label: "Location", value: "Abu Dhabi, UAE" },
      { label: "Venue", value: "Space42 Arena" },
      { label: "Format", value: "International Conference" },
    ],
  },
  {
    slug: "global-ai-show-2025",
    slot: "aishow.1",
    title: "Global AI Show 2025",
    tag: "Conferences & Expos",
    abroad: true,
    description:
      "The Global AI Show Abu Dhabi connected artificial intelligence pioneers, enterprise leaders, and researchers to explore AI governance frameworks, generative AI, and intelligent systems.",
    results: [
      { label: "Location", value: "Abu Dhabi, UAE" },
      { label: "Venue", value: "Space42 Arena" },
      { label: "Format", value: "International Conference" },
    ],
  },
  {
    slug: "web3-amsterdam",
    slot: "w3ams.1",
    title: "Web3 Amsterdam",
    tag: "Conferences & Expos",
    abroad: true,
    description:
      "Web3 Amsterdam is an annual conference centered on inclusivity, networking, education, and onboarding into the Web3 ecosystem, bringing together industry professionals and builders.",
    results: [
      { label: "Location", value: "Amsterdam, Netherlands" },
      { label: "Venue", value: "Circa Amsterdam" },
      { label: "Format", value: "International Conference" },
    ],
  },
  {
    slug: "web3-dubai",
    slot: null,
    title: "Web3 Dubai",
    tag: "Conferences & Expos",
    abroad: true,
    description:
      "Web3 Dubai is an annual international conference focused on digital assets, networking, education, and onboarding into the Web3 and blockchain ecosystem, with global experts and founders.",
    results: [
      { label: "Location", value: "Dubai, UAE" },
      { label: "Venue", value: "Le Méridien Dubai Hotel & Conference Centre" },
      { label: "Format", value: "International Conference" },
    ],
  },
  {
    slug: "web3-berlin",
    slot: null,
    title: "Web3 Berlin",
    tag: "Conferences & Expos",
    abroad: true,
    description:
      "Web3 Berlin brings together developers, researchers, founders, and creators across the decentralized ecosystem, featuring workshops, unconference sessions, open collaboration spaces, and networking.",
    results: [
      { label: "Location", value: "Berlin, Germany" },
      { label: "Format", value: "International Conference" },
    ],
  },
  {
    slug: "founders-summit",
    slot: null,
    title: "Founders Summit",
    tag: "Conference",
    description: "GN Club brought founders and operators together for a day of talks and networking.",
    results: [
      { label: "Attendees", value: "350+" },
      { label: "Livestream Peak Viewers", value: "2,400" },
      { label: "Setup to Strike", value: "3 Days" },
    ],
  },
  {
    slug: "neon-rooftop-launch",
    slot: null,
    title: "Neon Rooftop Launch",
    tag: "Product Launch",
    description: "A rooftop product launch produced end to end by GN Club.",
    results: [
      { label: "Attendees", value: "180" },
      { label: "Press Mentions", value: "6" },
      { label: "Build Time", value: "36 Hrs" },
    ],
  },
  {
    slug: "regional-roadshow",
    slot: null,
    title: "Regional Roadshow",
    tag: "Trade Show",
    description: "GN Club's trade show presence on a multi city regional roadshow.",
    results: [
      { label: "Cities", value: "5" },
      { label: "Total Attendees", value: "6,000+" },
      { label: "Avg. Setup Time", value: "5 Hrs" },
    ],
  },
];

/** Entries with confirmed real photography, in grid order. */
export const projectsWithPhotos = portfolio.filter((p) => p.slot !== null);
