export type Photo = {
  src: string;
  alt: string;
};

export type Service = {
  slug: string;
  title: string;
  blurb: string;
  items: string[];
  photos: Photo[];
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
      "Flagship Events",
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
    photos: [
      { src: "/images/services/party-selfie.jpg", alt: "Friends crowding into a group selfie at the pizza party" },
      { src: "/images/services/cjc-crowd.jpg", alt: "A large crowd posing together in front of the CJC Race backdrop" },
      { src: "/images/services/table-crew.jpg", alt: "Friends posing together around a cafe table" },
    ],
  },
  {
    slug: "online-events",
    title: "Online Events",
    blurb: "Studio grade virtual production for audiences who never leave their seat.",
    items: ["3D Virtual Production and Management", "Live/Prerecorded Streaming", "Hybrid Event"],
    photos: [
      { src: "/images/services/drive-online.jpg", alt: "Crew member in a headset at the streaming control desk" },
      { src: "/images/services/crew-in-arena.jpg", alt: "Three GN Club crew members posing in the arena" },
      { src: "/images/services/bull-vs-bear-run-02-live-commentary.jpg", alt: "Commentator speaking into a microphone beside traders at laptops" },
    ],
  },
  {
    slug: "digital",
    title: "Digital",
    blurb: "The web, app, and marketing layer behind every activation.",
    items: ["Website development", "Digital marketing", "App design and development", "Augmented reality"],
    photos: [
      { src: "/images/services/drive-digital.jpg", alt: "Laptop showing a trading chart at an event table" },
      { src: "/images/services/drive-digital-gallery-2.jpg", alt: "Participants on laptops under a live chart screen" },
    ],
  },
  {
    slug: "video-production",
    title: "Video Production",
    blurb:
      "Capturing and cutting the story while it's still happening: from live coverage to a dedicated studio shoot.",
    items: ["Shooting", "Same Day Edit", "Animation", "Video Editing", "Photo Ops"],
    photos: [
      { src: "/images/services/drive-wocee-videographer.jpg", alt: "Videographer filming a stage from the audience" },
      { src: "/images/services/drive-video-gallery-2.jpg", alt: "Camera screen framing the stage during a show" },
      { src: "/images/services/crew-portrait.jpg", alt: "Attendee laughing beside the lit GN Club sign" },
    ],
  },
  {
    slug: "logistics",
    title: "Logistics",
    blurb: "The quiet infrastructure that keeps an event on schedule.",
    items: ["Data Processing", "Corporate Courier Servicing"],
    photos: [
      { src: "/images/services/drive-logistics-gallery-3.jpg", alt: "Row of laptops set up and running at a long event table" },
      { src: "/images/services/drive-logistics.jpg", alt: "Competition tables and screens set up in the venue" },
      { src: "/images/services/race-arena.jpg", alt: "Players at their desks facing three screens at a CJC Race event" },
    ],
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
    photos: [
      { src: "/images/services/wocee-01-nexus-stage.jpg", alt: "The Nexus Stage set with lighting truss and screens" },
      { src: "/images/services/battlegrounds-set.jpg", alt: "Trading Battlegrounds stage backdrop and screens" },
    ],
  },
  {
    slug: "studio-and-podcast",
    title: "Studio & Podcast Production",
    blurb: "A dedicated studio space for brand shoots, podcast recording, and photoshoot sessions.",
    items: ["Studio Shoot", "Podcast Recording & Photoshoot"],
    photos: [
      { src: "/images/services/naos-studio.jpg", alt: "Host holding a microphone beside studio equipment" },
      { src: "/images/services/naos-stage.jpg", alt: "Host speaking into a microphone in front of a backdrop" },
    ],
  },
  {
    slug: "brand-merchandising",
    title: "Brand Merchandising",
    blurb: "Custom apparel and shirt printing to put a brand on every attendee.",
    items: ["Custom Merch Design", "Shirt Printing", "Bulk Fulfillment"],
    photos: [
      { src: "/images/services/drive-work-4.jpg", alt: "Group holding printed event shirts" },
      { src: "/images/services/drive-merch-gallery-2.jpg", alt: "Guests showing printed shirts at CJC Race" },
      { src: "/images/services/drive-merch.jpg", alt: "Group holding a branded jacket" },
    ],
  },
];
