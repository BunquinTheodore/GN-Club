import {
  Sparkles,
  Radio,
  Globe2,
  Clapperboard,
  Truck,
  Hammer,
  Shirt,
  Podcast,
  type LucideIcon,
} from "lucide-react";

export type ServiceProcessStep = {
  title: string;
  description: string;
};

export type Service = {
  slug: string;
  title: string;
  blurb: string;
  icon: LucideIcon;
  items: string[];
  /** relative sizing hint for the bento grid */
  span: "lg" | "md" | "sm";
  media: string;
  /** Photo on the "What's included" card. Must differ from `media` and every gallery photo. */
  card?: string;
  /** Short line shown under the title on the /services/[slug] detail page. */
  tagline?: string;
  /** Longer-form descriptive paragraphs for the detail page. */
  overview?: string[];
  /** Short numbered process/steps list for the detail page. */
  process?: ServiceProcessStep[];
  /** lib/media.ts keys for the detail page's photo gallery. */
  gallery?: string[];
};

export const services: Service[] = [
  {
    slug: "activations-and-events",
    title: "Activations and Events",
    blurb:
      "On ground experiences built to move a crowd, from a single product reveal to a multi day convention.",
    icon: Sparkles,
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
    span: "lg",
    media: "services.activations",
    tagline:
      "Product reveals, conventions, roadshows, and everything in between: planned, built, staffed, and run in house.",
    overview: [
      "From convention booths and product launches to roadshows, concerts, and trade shows, we turn any venue into a branded experience for tech and Web3 audiences.",
      "We plan, build, staff, and run everything in house, so one team is accountable from the first layout sketch to the final teardown.",
    ],
    process: [
      {
        title: "Brief and site walk",
        description:
          "We take the format, audience size, and venue (or shortlist of venues) and map out what the space needs to become: floor plan, flow, and the moments that need to land.",
      },
      {
        title: "Design and build plan",
        description:
          "Layout, staging, branding, and run of show get locked, with our own build and fabrication teams scoped in alongside AV, staffing, and logistics.",
      },
      {
        title: "Load in and rehearsal",
        description:
          "Our crews build on site, cue the run of show, and walk it once before doors open so the team running it has already seen it happen.",
      },
      {
        title: "Live run and teardown",
        description:
          "Our own staff run the floor for the duration of the event, then strike and clear the venue on the agreed schedule.",
      },
    ],
    card: "services.activations.card",
    gallery: ["services.activations.gallery.1", "services.activations.gallery.2", "services.activations.gallery.3"],
  },
  {
    slug: "online-events",
    title: "Online Events",
    blurb: "Studio grade virtual production for audiences who never leave their seat.",
    icon: Radio,
    items: ["3D Virtual Production and Management", "Live/Prerecorded Streaming", "Hybrid Event"],
    span: "md",
    media: "services.online",
    tagline: "A studio and a control room behind every livestream, hybrid session, and virtual set.",
    overview: [
      "Livestreams, prerecorded broadcasts, hybrid events, and 3D virtual sets for tech and Web3 audiences wherever they watch.",
      "We handle it in house, from set design to stream delivery, with one team keeping the room and the stream in sync.",
    ],
    process: [
      {
        title: "Format and platform scope",
        description: "We define whether the session is fully virtual, prerecorded, or hybrid, and which platforms it needs to reach.",
      },
      {
        title: "Virtual set or stage build",
        description: "3D environments get built and tested, or the physical stage gets rigged for camera and stream alongside the in room audience.",
      },
      {
        title: "Live production and streaming",
        description: "Our crew runs camera, switch, and stream delivery through the session, managing both the room and the remote feed in real time.",
      },
      {
        title: "Delivery and edit",
        description: "Recordings get pulled, edited, and handed back on the agreed turnaround for reuse or archiving.",
      },
    ],
    card: "services.online.card",
    gallery: ["services.online.gallery.1", "services.online.gallery.2", "services.online.gallery.3"],
  },
  {
    slug: "digital",
    title: "Digital",
    blurb: "The web, app, and marketing layer behind every activation.",
    icon: Globe2,
    items: ["Website development", "Digital marketing", "App design and development", "Augmented reality"],
    span: "md",
    media: "services.digital",
    tagline: "The website, app, and marketing work that carries an activation before and after the event day.",
    overview: [
      "Ticketing websites, event apps, digital marketing, and augmented reality that turn a one day event into a full campaign.",
      "Our digital team works alongside the event team, so a last minute change on the floor shows up online the same day.",
    ],
    process: [
      {
        title: "Scope the digital surface",
        description: "We map which pieces the event needs (site, app, campaign, AR) against the activation timeline it has to support.",
      },
      {
        title: "Design and build",
        description: "Our own developers and designers build the site, app, or AR experience, keeping it tied to the physical event's branding and schedule.",
      },
      {
        title: "Campaign and launch",
        description: "Digital marketing runs in the lead up to drive registration or awareness, timed against the physical event's own milestones.",
      },
      {
        title: "Live support and wrap",
        description: "The digital layer stays live and monitored through the event, then gets handed off or archived once it's done.",
      },
    ],
    card: "services.digital.card",
    gallery: ["services.digital.gallery.1", "services.digital.gallery.2", "services.digital.gallery.3"],
  },
  {
    slug: "video-production",
    title: "Video Production",
    blurb: "Capturing and cutting the story while it's still happening: from live coverage to a dedicated studio shoot.",
    icon: Clapperboard,
    items: ["Shooting", "Same Day Edit", "Animation", "Video Editing", "Photo Ops"],
    span: "sm",
    media: "services.video",
    tagline: "Cameras rolling before the crowd arrives, cuts delivered before they've left.",
    overview: [
      "Shooting, same day edits, animation, and photo ops, with our own crew cutting highlights while the event is still live.",
      "Coverage is planned into the run of show, from camera positions to the shot list to motion graphics for the stage screen.",
    ],
    process: [
      {
        title: "Coverage plan",
        description: "We walk the run of show and agenda to map what needs a camera, what needs a same day cut, and what's a photo op moment versus a b roll moment.",
      },
      {
        title: "Crew and gear on site",
        description: "Shooters, an on site editor, and any animation or graphics work get scheduled against the actual event clock, not a separate production timeline.",
      },
      {
        title: "Live shoot and same day edit",
        description: "Footage is captured and cut in parallel during the event, so a recap or social clip can be reviewed and released before the venue empties out.",
      },
      {
        title: "Delivery",
        description: "Final cuts, raw selects, and photo op assets are handed off in the formats the brand actually needs: social, internal recap, or sponsor deliverables.",
      },
    ],
    card: "services.video.card",
    gallery: ["services.video.gallery.1", "services.video.gallery.2", "services.video.gallery.3"],
  },
  {
    slug: "logistics",
    title: "Logistics",
    blurb: "The quiet infrastructure that keeps an event on schedule.",
    icon: Truck,
    items: ["Data Processing", "Corporate Courier Servicing"],
    span: "sm",
    media: "services.logistics",
    tagline: "The backend work nobody sees, running so the front of house never stalls.",
    overview: [
      "We manage registrations, badge scans, and attendee data, and move materials, signage, and equipment to and from the venue.",
      "The same team running your event handles it, so there are fewer handoffs and fewer things that slip.",
    ],
    process: [
      {
        title: "Scope the flow",
        description: "We map what data needs to move (registrations, leads, badges) and what physical items need to move (signage, kits, equipment) before the event date.",
      },
      {
        title: "Set up processing",
        description: "Data pipelines and courier routes are built against the actual event schedule, including cutoffs for last minute changes.",
      },
      {
        title: "Run it live",
        description: "During the event, data gets processed in real time and courier runs happen on a set schedule, not on an ad hoc basis.",
      },
      {
        title: "Reconcile and hand off",
        description: "Final attendee and lead data, plus any returned materials, are reconciled and delivered back to the client in a usable format.",
      },
    ],
    card: "services.logistics.card",
    gallery: ["services.logistics.gallery.1", "services.logistics.gallery.2", "services.logistics.gallery.3"],
  },
  {
    slug: "others",
    title: "Fabrication & Build",
    blurb: "Everything an event needs to physically exist and be remembered after.",
    icon: Hammer,
    items: [
      "Fabrication",
      "Booth Fabrication",
      "Construction of Permanent Structure",
      "Permits & LGU Coordination",
      "Manpower Deployment",
      "Speaker Booking",
    ],
    span: "sm",
    media: "services.others",
    tagline: "Build it, permit it, staff it, book it: the parts an event stands on.",
    overview: [
      "Booth builds, permanent structures, permits and LGU coordination, manpower, and speaker booking.",
      "We handle the approvals, the build, and the people directly, with no chain of subcontractors in between.",
    ],
    process: [
      {
        title: "Define the build",
        description: "We scope what needs to be fabricated or constructed, whether it's a booth, a temporary structure, or something permanent.",
      },
      {
        title: "Clear the permits",
        description: "LGU coordination and permitting are handled up front, against the real timeline of the build, so approvals aren't the thing holding up install.",
      },
      {
        title: "Build and staff",
        description: "Fabrication happens in parallel with manpower deployment and any speaker booking, so the physical space and the people in it are ready together.",
      },
      {
        title: "Install and stand up",
        description: "Structures go up on site, crew is briefed and in place, and speakers are confirmed and ready before doors open.",
      },
    ],
    card: "services.others.card",
    gallery: ["services.others.gallery.1", "services.others.gallery.2", "services.others.gallery.3"],
  },
  {
    slug: "studio-and-podcast",
    title: "Studio & Podcast Production",
    blurb: "A dedicated studio space for brand shoots, podcast recording, and photoshoot sessions.",
    icon: Podcast,
    items: ["Studio Shoot", "Podcast Recording & Photoshoot"],
    span: "md",
    media: "services.studio",
    tagline: "A room built for record, not rented for a day.",
    overview: [
      "Brand shoots, podcast recording, and product or portrait photography in our own studio, booked alone or as part of a bigger activation.",
      "Lighting, backdrops, cameras, and multi mic audio are set up for you, so you can leave with an episode and a set of stills in one session.",
    ],
    process: [
      {
        title: "Brief",
        description: "Walk through the format (brand shoot, podcast episode, or photoshoot) and lock the shot list, guest count, and run of show.",
      },
      {
        title: "Set",
        description: "Lighting, backdrop, and mic setup are built to the brief before anyone walks in, so the session starts on time.",
      },
      {
        title: "Record",
        description: "Studio Shoot and Podcast Recording & Photoshoot run with a crew present the whole time, not just for setup and teardown.",
      },
      {
        title: "Handoff",
        description: "Raw footage, audio, and stills are delivered for the brand's own editing team or GN Club's Video Production service to cut.",
      },
    ],
    card: "services.studio.card",
    gallery: ["services.studio.gallery.1", "services.studio.gallery.2", "services.studio.gallery.3"],
  },
  {
    slug: "brand-merchandising",
    title: "Brand Merchandising",
    blurb: "Custom apparel and shirt printing to put a brand on every attendee.",
    icon: Shirt,
    items: ["Custom Merch Design", "Shirt Printing", "Bulk Fulfillment"],
    span: "md",
    media: "services.merch",
    tagline: "Put the brand on people, not just on a screen.",
    overview: [
      "Shirts, giveaways, and staff uniforms, from custom design through printing and bulk fulfillment.",
      "Design, printing, and delivery run under the same team as your event, so the merch arrives on the event timeline.",
    ],
    process: [
      {
        title: "Design",
        description: "Custom Merch Design takes the brand's logo and colors and works out what actually prints well at the intended quantity and garment type.",
      },
      {
        title: "Sample",
        description: "A proof or physical sample is signed off before the full run goes to print, so there are no surprises at scale.",
      },
      {
        title: "Print",
        description: "Shirt Printing runs the approved design across the full order quantity.",
      },
      {
        title: "Fulfill",
        description: "Bulk Fulfillment sorts, packs, and delivers merch to the venue or distribution point ahead of the event date.",
      },
    ],
    card: "services.merch.card",
    gallery: ["services.merch.gallery.1", "services.merch.gallery.2", "services.merch.gallery.3"],
  },
];
