/**
 * Named image slots -> source. Every slot below is a stock placeholder —
 * curated free-license Unsplash photography standing in for GN Club's own
 * event photography — except "hero.cover" (a real Facebook cover photo), the
 * wocee, pickleball, mazal, and brand slots (real GN Club assets, see below),
 * the about.stage, about.team, services.activations, services.studio,
 * and services.others slots (real GN Club community-event photos from the
 * Mazal Naos co-work, Aug 29, see naos/ below), and the work.1-6,
 * services.logistics, services.merch, services.digital, services.video,
 * services.online, and every listed .gallery.2/.gallery.3 slot (real GN
 * Club event photography sourced from the team's Google Drive — GN Club x
 * OKX "Trading Battlegrounds", CJC Race, and Gate Zone/Coinfest Asia — see
 * drive/ below). A few .gallery.3 slots (services.video, services.studio)
 * are still stock — no genuinely good real-photo match was found for those
 * specifically, so they were left rather than forced.
 * Swap any URL here to replace imagery site-wide without touching component
 * code.
 */
export const media: Record<string, string> = {
  "hero.cover": "/hero-cover.jpg",

  // Real GN Club community-event photography — Mazal Naos co-work (Aug 29),
  // replacing a stock Unsplash placeholder.
  "services.activations": "/images/naos/naos-activations.jpg",
  // Real GN Club event photography — Google Drive, WOCEE 2026 broadcast
  // desk, replacing a stock Unsplash placeholder.
  "services.online": "/images/drive/drive-online.jpg",
  // Real GN Club event photography — Google Drive, live event laptop/
  // trading-chart shot, replacing a stock Unsplash placeholder.
  "services.digital": "/images/drive/drive-digital.jpg",
  // Real GN Club event photography — Google Drive, WOCEE 2026 Expo Stage
  // (videographer filming the presenter interview), replacing a stock
  // Unsplash placeholder.
  "services.video": "/images/drive/drive-wocee-videographer.jpg",
  // Real GN Club event photography — Google Drive, GN Club x OKX "Trading
  // Battlegrounds" (CEX vs DEX) activation, full stage/laptop-row setup,
  // replacing a stock Unsplash placeholder.
  "services.logistics": "/images/drive/drive-logistics.jpg",
  // Real GN Club community-event photography — Mazal Naos co-work (Aug 29),
  // replacing stock Unsplash placeholders.
  "services.others": "/images/naos/naos-others.jpg",
  "services.studio": "/images/naos/naos-studio.jpg",
  // Real GN Club event photography — Google Drive, CJC Race community
  // members holding branded event merchandise, replacing a stock Unsplash
  // placeholder.
  "services.merch": "/images/drive/drive-merch.jpg",

  // Additional gallery photos for each service's /services/[slug] detail
  // page — supplements the single hero photo above with 2 more stock shots
  // per service.
  // Real GN Club event photography — Google Drive, GN Club x OKX "Trading
  // Battlegrounds" crowd/banner moments, replacing stock Unsplash placeholders.
  "services.activations.card": "/images/web3-on-campus-nu-lipa/web3-on-campus-nu-lipa-01-seated-crowd-cryptita-banners.jpg",
  "services.activations.gallery.1": "/images/coinfest-bali/coinfest-bali-03-fundedxyz-booth.jpg",
  "services.activations.gallery.2": "/images/drive/drive-activations-gallery-2.jpg",
  "services.activations.gallery.3": "/images/pickleball/pickleball-03-lbank-banner.jpg",
  // Real GN Club event photography — Google Drive, WOCEE 2026 broadcast
  // desk, replacing a stock Unsplash placeholder.
  "services.online.card": "/images/bull-vs-bear-run/bull-vs-bear-run-02-live-commentary.jpg",
  "services.online.gallery.1": "/images/cjc-race-launch/cjc-race-launch-06-keyboard-and-phone-closeup.jpg",
  "services.online.gallery.2": "/images/drive/drive-online-gallery-3.jpg",
  // Real GN Club event photography — Google Drive, Gate Zone (Coinfest Asia
  // side event) panel/host moment, replacing a stock Unsplash placeholder.
  "services.online.gallery.3": "/images/bull-vs-bear-run/bull-vs-bear-run-03-trader-reaction.jpg",
  // Real GN Club event photography — Google Drive, GN Club x OKX "Trading
  // Battlegrounds" laptop-row shots, replacing stock Unsplash placeholders.
  "services.digital.card": "/images/bull-vs-bear-run/bull-vs-bear-run-05-paradex-screen-branding.jpg",
  "services.digital.gallery.1": "/images/coffee-consensus-aster/coffee-consensus-aster-03-live-chart-analysis-whiteboard.jpg",
  "services.digital.gallery.2": "/images/coffee-consensus-aster/coffee-consensus-aster-01-wide-room-chart-session.jpg",
  "services.digital.gallery.3": "/images/coinfest-bali/coinfest-bali-01-trading-competition-winner.jpg",
  // Real GN Club event photography — Google Drive, WOCEE 2026 gimbal camera
  // filming "The Nexus Stage", replacing a stock Unsplash placeholder.
  "services.video.card": "/images/wocee/wocee-04-awarding.jpg",
  "services.video.gallery.1": "/images/drive/drive-video-gallery-2.jpg",
  "services.video.gallery.2": "/images/web3-amsterdam/web3-amsterdam-03-main-hall-screen.jpg",
  "services.video.gallery.3":
    "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=1200&auto=format&fit=crop",
  // Real GN Club event photography — Google Drive, GN Club x OKX "Trading
  // Battlegrounds" activation setup, replacing stock Unsplash placeholders.
  "services.logistics.card": "/images/cjc-race-launch/cjc-race-launch-02-gn-club-crew-in-arena.jpg",
  "services.logistics.gallery.1": "/images/drive/drive-logistics-gallery-3.jpg",
  "services.logistics.gallery.2": "/images/web3-amsterdam/web3-amsterdam-02-expo-hall-crowd.jpg",
  "services.logistics.gallery.3": "/images/wocee/wocee-08-closing-crowd.jpg",
  // Real GN Club event photography — Google Drive, GN Club x OKX post-event
  // celebration dinner and a Gate Zone stage moment, replacing stock
  // Unsplash placeholders.
  "services.others.card": "/images/coffee-consensus-las-pinas/coffee-consensus-las-pinas-04-outdoor-networking.jpg",
  "services.others.gallery.1": "/images/drive/drive-others-gallery-2.jpg",
  "services.others.gallery.2": "/images/drive/drive-others-gallery-3.jpg",
  "services.others.gallery.3": "/images/naos/naos-team.jpg",
  // Real GN Club event photography — Google Drive, Gate Zone (Coinfest Asia
  // side event) panel discussion, seated interview-style format, replacing
  // a stock Unsplash placeholder.
  "services.studio.card": "/images/coffee-consensus-aster/coffee-consensus-aster-02-host-lbank-chart-screen.jpg",
  "services.studio.gallery.1": "/images/web3-on-campus-nu-lipa/web3-on-campus-nu-lipa-03-speaker-with-mic.jpg",
  "services.studio.gallery.2": "/images/coinfest-bali/coinfest-bali-02-panel-speaker.jpg",
  "services.studio.gallery.3":
    "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=1200&auto=format&fit=crop",
  // Real GN Club event photography — Google Drive, CJC Race community
  // members holding branded event merchandise, replacing stock Unsplash
  // placeholders.
  "services.merch.card": "/images/cjc-race-launch/cjc-race-launch-01-team-and-cosplayer-with-flag.jpg",
  "services.merch.gallery.1": "/images/drive/drive-merch-gallery-2.jpg",
  "services.merch.gallery.2": "/images/drive/drive-merch-gallery-3.jpg",
  "services.merch.gallery.3": "/images/pickleball/pickleball-01-group-photo.jpg",

  // Real GN Club community-event photography — Mazal Naos co-work (Aug 29),
  // replacing stock Unsplash placeholders.
  "about.team": "/images/naos/naos-team.jpg",
  "about.stage": "/images/naos/naos-stage.jpg",

  // Real GN Club event photography — Google Drive, WOCEE 2026 Expo Stage
  // (videographer filming the presenter interview), replacing a stock
  // Unsplash placeholder.
  "work.1": "/images/drive/drive-wocee-videographer.jpg",
  // Real GN Club event photography — Google Drive, GN Club x Paradex event
  // group photo, replacing a stock Unsplash placeholder.
  "work.2": "/images/drive/drive-work-2.jpg",
  // Real GN Club event photography — Google Drive, GN Club x OKX "Trading
  // Battlegrounds" full-crowd banner photo, replacing a stock Unsplash
  // placeholder.
  "work.3": "/images/drive/drive-work-3.jpg",
  // Real GN Club event photography — Google Drive, CJC Race community
  // group moments, replacing stock Unsplash placeholders.
  "work.4": "/images/drive/drive-work-4.jpg",
  "work.5": "/images/drive/drive-work-5.jpg",
  // Real GN Club event photography — Google Drive, GN Club x OKX "Trading
  // Battlegrounds" laptop-row shot, replacing a stock Unsplash placeholder.
  "work.6": "/images/drive/drive-work-6.jpg",

  // Real GN Club photography (WOCEE 2026 closing night) — replaces a stock
  // Unsplash crowd photo that had unrelated text ("ALL I AM IS YOURS")
  // baked into the image itself, visible behind the CTA/contact copy on
  // every page.
  "contact.backdrop": "/images/wocee/wocee-07-closing-night.jpg",

  // Real GN Club event photography — WOCEE 2026 (World of Consumer
  // Electronics Expo), "The Nexus Stage" activation.
  "wocee.1": "/images/wocee/wocee-01-nexus-stage.jpg",
  "wocee.2": "/images/wocee/wocee-02-activation-floor.jpg",
  "wocee.3": "/images/wocee/wocee-03-panel-discussion.jpg",
  "wocee.4": "/images/wocee/wocee-04-awarding.jpg",
  "wocee.5": "/images/wocee/wocee-05-presenter-qa.jpg",
  "wocee.6": "/images/wocee/wocee-06-group-awarding.jpg",
  "wocee.7": "/images/wocee/wocee-07-closing-night.jpg",
  "wocee.8": "/images/wocee/wocee-08-closing-crowd.jpg",

  // Real GN Club event photography — GN Club Lifestyle: Pickleball Edition,
  // an LBank Academy-branded community activation.
  "pickleball.1": "/images/pickleball/pickleball-01-group-photo.jpg",
  "pickleball.2": "/images/pickleball/pickleball-02-crowd-sponsors.jpg",
  "pickleball.3": "/images/pickleball/pickleball-03-lbank-banner.jpg",
  "pickleball.4": "/images/pickleball/pickleball-04-court-venue.jpg",

  // Real GN Club marketing/content-design work — branded social graphics
  // produced for Mazal (weekly trading schedules, community co-work posts,
  // "Join Mazal" onboarding/QR creative). Not on-ground event photography.
  "mazal.1": "/images/mazal/mazal-01-trade-before-after.png",
  "mazal.2": "/images/mazal/mazal-02-thursday-cowork.png",
  "mazal.3": "/images/mazal/mazal-03-wednesday-cowork.png",
  "mazal.4": "/images/mazal/mazal-04-trading-schedule-v1.png",
  "mazal.5": "/images/mazal/mazal-05-trading-schedule-v2.png",
  "mazal.6": "/images/mazal/mazal-06-why-partner-with-mazal.png",
  "mazal.7": "/images/mazal/mazal-07-free-trading-guide-qr.png",
  "mazal.8": "/images/mazal/mazal-08-join-mazal-qr.png",
  "mazal.9": "/images/mazal/mazal-09-beginner-trading-submit.png",

  // Real GN Club event photography from each event's own Google Drive
  // folder (linked in the "Every GN Event" sheet). Where a folder only held
  // a few usable stills, the gallery is filled out with the same event's
  // photos already in drive/ (OKX banners, CJC Race backdrop, Paradex
  // group), never with photos from a different event.
  // Bull vs Bear Run (Paradex x GN Club), The Company Manila, Makati.
  "bvb.1": "/images/bull-vs-bear-run/bull-vs-bear-run-01-traders-at-laptops.jpg",
  "bvb.2": "/images/drive/drive-work-2.jpg",
  "bvb.3": "/images/bull-vs-bear-run/bull-vs-bear-run-02-live-commentary.jpg",
  "bvb.4": "/images/bull-vs-bear-run/bull-vs-bear-run-03-trader-reaction.jpg",
  "bvb.5": "/images/bull-vs-bear-run/bull-vs-bear-run-04-1000-usdc-winner.jpg",
  "bvb.6": "/images/bull-vs-bear-run/bull-vs-bear-run-05-paradex-screen-branding.jpg",

  // GN Club x OKX Wallet Trading Battlegrounds, High Grounds Cafe. The
  // event's Drive folder only had press graphics plus originals over the
  // connector's download limit, so this set is the OKX shots in drive/.
  "okx.1": "/images/drive/drive-logistics.jpg",
  "okx.2": "/images/drive/drive-work-3.jpg",
  "okx.3": "/images/drive/drive-digital-gallery-2.jpg",
  "okx.4": "/images/drive/drive-work-6.jpg",
  "okx.5": "/images/drive/drive-activations-gallery-2.jpg",
  "okx.6": "/images/drive/drive-others-gallery-2.jpg",

  // CJC Race Philippines Grand Launch, NAOS Esports Arena.
  "cjc.1": "/images/drive/drive-work-4.jpg",
  "cjc.2": "/images/drive/drive-merch.jpg",
  "cjc.3": "/images/drive/drive-work-5.jpg",
  "cjc.4": "/images/cjc-race-launch/cjc-race-launch-01-team-and-cosplayer-with-flag.jpg",
  "cjc.5": "/images/drive/drive-merch-gallery-2.jpg",
  "cjc.6": "/images/drive/drive-merch-gallery-3.jpg",
  "cjc.7": "/images/cjc-race-launch/cjc-race-launch-02-gn-club-crew-in-arena.jpg",
  "cjc.8": "/images/cjc-race-launch/cjc-race-launch-03-host-at-production-desk.jpg",
  "cjc.9": "/images/cjc-race-launch/cjc-race-launch-06-keyboard-and-phone-closeup.jpg",

  // LBank Coffee Consensus, Aster Business Center.
  "aster.1": "/images/coffee-consensus-aster/coffee-consensus-aster-01-wide-room-chart-session.jpg",
  "aster.2": "/images/coffee-consensus-aster/coffee-consensus-aster-02-host-lbank-chart-screen.jpg",
  "aster.3": "/images/coffee-consensus-aster/coffee-consensus-aster-03-live-chart-analysis-whiteboard.jpg",
  "aster.4": "/images/coffee-consensus-aster/coffee-consensus-aster-04-attendees-seated-venue.jpg",
  "aster.5": "/images/coffee-consensus-aster/coffee-consensus-aster-05-networking-table-discussion.jpg",

  // LBank Coffee Consensus, Unlikely Coffee x Cocktails, Las Pinas
  // (PHOTOS FOR WEBSITE / coffee concensus; storefront and LBank Academy
  // standee confirm the venue).
  "laspinas.1": "/images/coffee-consensus-las-pinas/coffee-consensus-las-pinas-01-group-photo-unlikely-coffee.jpg",
  "laspinas.2": "/images/coffee-consensus-las-pinas/coffee-consensus-las-pinas-02-attendees-at-table.jpg",
  "laspinas.3": "/images/coffee-consensus-las-pinas/coffee-consensus-las-pinas-03-hosts-under-neon.jpg",
  "laspinas.4": "/images/coffee-consensus-las-pinas/coffee-consensus-las-pinas-04-outdoor-networking.jpg",

  // 2026 Global Pizza Party (PHOTOS FOR WEBSITE / pizzadao gn in Drive).
  "pizza.1": "/images/global-pizza-party-2026/global-pizza-party-2026-01-crowd-on-the-floor.jpg",
  "pizza.2": "/images/global-pizza-party-2026/global-pizza-party-2026-02-guests-with-phones.jpg",
  "pizza.3": "/images/global-pizza-party-2026/global-pizza-party-2026-03-friends-up-front.jpg",
  "pizza.4": "/images/global-pizza-party-2026/global-pizza-party-2026-04-group-selfie.jpg",

  // Coinfest Asia, Bali: the FundedXYZ esport trading competition activation
  // (shared FundedXYZ Coinfest Bali folder).
  "coinfest.1": "/images/coinfest-bali/coinfest-bali-01-trading-competition-winner.jpg",
  "coinfest.2": "/images/coinfest-bali/coinfest-bali-02-panel-speaker.jpg",
  "coinfest.3": "/images/coinfest-bali/coinfest-bali-03-fundedxyz-booth.jpg",
  "coinfest.4": "/images/coinfest-bali/coinfest-bali-04-competition-awards.jpg",

  // Web3 On Campus at NU Lipa (Cryptita Plays), cropped from the event's
  // recap images, so these are smaller than the rest.
  "nulipa.1": "/images/web3-on-campus-nu-lipa/web3-on-campus-nu-lipa-01-seated-crowd-cryptita-banners.jpg",
  "nulipa.2": "/images/web3-on-campus-nu-lipa/web3-on-campus-nu-lipa-02-full-group-photo.jpg",
  "nulipa.3": "/images/web3-on-campus-nu-lipa/web3-on-campus-nu-lipa-03-speaker-with-mic.jpg",

  // GATE Campus Talk: Web3 Simplified, UE Manila, cropped from the event's
  // recap image.
  "gate.1": "/images/gate-campus-talk-web3-simplified/gate-campus-talk-web3-simplified-01-ue-classroom-group-photo.jpg",
  "gate.2": "/images/gate-campus-talk-web3-simplified/gate-campus-talk-web3-simplified-02-ue-classroom-attendees.jpg",

  // FUTURUM Georgia, Tbilisi (Marky Abroad folder).
  "futurum.1": "/images/futurum-georgia/futurum-georgia-01-caucasus-crypto-panel.jpg",

  // Global AI Show 2025, Abu Dhabi (Marky Abroad folder).
  "aishow.1": "/images/global-ai-show-2025/global-ai-show-2025-01-chief-ai-officer-panel.jpg",

  // Web3 Amsterdam (Marky Abroad folder).
  "w3ams.1": "/images/web3-amsterdam/web3-amsterdam-01-panel-discussion-stage.jpg",
  "w3ams.2": "/images/web3-amsterdam/web3-amsterdam-02-expo-hall-crowd.jpg",
  "w3ams.3": "/images/web3-amsterdam/web3-amsterdam-03-main-hall-screen.jpg",
  "w3ams.4": "/images/web3-amsterdam/web3-amsterdam-04-official-after-party.jpg",

  // Sister-brand marks for the "trusted by" strip.
  "brand.gnMedia": "/images/brands/gn-media-logo.jpg",
  "brand.gnVentures": "/images/brands/gn-ventures-logo.jpg",
  "brand.mazal": "/images/brands/mazal-logo.jpg",
};

export function getMedia(slot: string): string {
  return media[slot] ?? media["hero.cover"];
}
