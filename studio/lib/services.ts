export type Service = {
  slug: string;
  title: string;
  blurb: string;
  items: string[];
  /** lib/media.ts key for the row thumbnail. */
  media: string;
};

/** Same eight services as the main site, trimmed for the accordion rows. */
export const services: Service[] = [
  {
    slug: "activations-and-events",
    title: "Activations and Events",
    blurb:
      "On ground experiences built to move a crowd, from a single product reveal to a multi day convention.",
    items: [
      "Various Activations",
      "Flagship Tech Events",
      "Trading Competitions",
      "Running Events",
      "Concerts",
      "Consumer & Trade Shows",
      "Conventions",
      "Product Launches",
      "Press and Influencer Events",
      "Parties",
      "Roadshow Presentations",
    ],
    media: "wocee.3",
  },
  {
    slug: "online-events",
    title: "Online Events",
    blurb: "Studio grade virtual production for audiences who never leave their seat.",
    items: ["3D Virtual Production and Management", "Live/Prerecorded Streaming", "Hybrid Event"],
    media: "case.wocee",
  },
  {
    slug: "digital",
    title: "Digital",
    blurb: "The web, app, and marketing layer behind every activation.",
    items: ["Website development", "Digital marketing", "App design and development", "Augmented reality"],
    media: "aster.1",
  },
  {
    slug: "video-production",
    title: "Video Production",
    blurb:
      "Capturing and cutting the story while it's still happening: from live coverage to a dedicated studio shoot.",
    items: ["Shooting", "Same Day Edit", "Animation", "Video Editing", "Photo Ops"],
    media: "wocee.4",
  },
  {
    slug: "logistics",
    title: "Logistics",
    blurb: "The quiet infrastructure that keeps an event on schedule.",
    items: ["Data Processing", "Corporate Courier Servicing"],
    media: "okx.1",
  },
  {
    slug: "fabrication-and-build",
    title: "Fabrication & Build",
    blurb: "Everything an event needs to physically exist and be remembered after.",
    items: [
      "Fabrication",
      "Booth Fabrication",
      "Construction of Permanent Structure",
      "Permits & LGU Coordination",
      "Manpower Deployment",
      "Speaker Booking",
    ],
    media: "about.stage",
  },
  {
    slug: "studio-and-podcast",
    title: "Studio & Podcast Production",
    blurb: "A dedicated studio space for brand shoots, podcast recording, and photoshoot sessions.",
    items: ["Studio Shoot", "Podcast Recording & Photoshoot"],
    media: "nulipa.1",
  },
  {
    slug: "brand-merchandising",
    title: "Brand Merchandising",
    blurb: "Custom apparel and shirt printing to put a brand on every attendee.",
    items: ["Custom Merch Design", "Shirt Printing", "Bulk Fulfillment"],
    media: "cjc.7",
  },
];
