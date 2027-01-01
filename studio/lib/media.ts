/**
 * Named image slots -> source, all real GN Club photography copied from the
 * main site's public/ folder into studio/public/.
 */
export const media: Record<string, string> = {
  "hero.cover": "/images/wocee/wocee-07-closing-night.jpg",
  "hero.group": "/hero-cover.jpg",

  // Stage & crowd photography used on the big panels.
  "panel.showreel": "/images/wocee/wocee-01-nexus-stage.jpg",
  "panel.crowd": "/images/wocee/wocee-08-closing-crowd.jpg",
  "panel.contact": "/images/wocee/wocee-07-closing-night.jpg",
  "about.team": "/images/naos/naos-team.jpg",
  "about.stage": "/images/naos/naos-stage.jpg",
  "case.wocee": "/images/drive/drive-wocee-videographer.jpg",

  // Projects grid covers (real GN Club event photography and campaign work).
  "wocee.1": "/images/wocee/wocee-01-nexus-stage.jpg",
  "wocee.3": "/images/wocee/wocee-03-panel-discussion.jpg",
  "wocee.4": "/images/wocee/wocee-04-awarding.jpg",
  "pickleball.1": "/images/pickleball/pickleball-01-group-photo.jpg",
  "pickleball.4": "/images/pickleball/pickleball-04-court-venue.jpg",
  "mazal.1": "/images/mazal/mazal-01-trade-before-after.png",
  "mazal.8": "/images/mazal/mazal-08-join-mazal-qr.png",
  "cjc.1": "/images/drive/drive-work-4.jpg",
  "cjc.7": "/images/cjc-race-launch/cjc-race-launch-02-gn-club-crew-in-arena.jpg",
  "bvb.1": "/images/bull-vs-bear-run/bull-vs-bear-run-01-traders-at-laptops.jpg",
  "bvb.4": "/images/bull-vs-bear-run/bull-vs-bear-run-04-1000-usdc-winner.jpg",
  "okx.1": "/images/drive/drive-logistics.jpg",
  "okx.2": "/images/drive/drive-work-3.jpg",
  "aster.1": "/images/coffee-consensus-aster/coffee-consensus-aster-01-wide-room-chart-session.jpg",
  "laspinas.1": "/images/coffee-consensus-las-pinas/coffee-consensus-las-pinas-01-group-photo-unlikely-coffee.jpg",
  "pizza.1": "/images/global-pizza-party-2026/global-pizza-party-2026-01-crowd-on-the-floor.jpg",
  "pizza.4": "/images/global-pizza-party-2026/global-pizza-party-2026-04-group-selfie.jpg",
  "coinfest.1": "/images/coinfest-bali/coinfest-bali-01-trading-competition-winner.jpg",
  "coinfest.3": "/images/coinfest-bali/coinfest-bali-03-fundedxyz-booth.jpg",
  "gate.1": "/images/gate-campus-talk-web3-simplified/gate-campus-talk-web3-simplified-01-ue-classroom-group-photo.jpg",
  "nulipa.1": "/images/web3-on-campus-nu-lipa/web3-on-campus-nu-lipa-01-seated-crowd-cryptita-banners.jpg",
  "futurum.1": "/images/futurum-georgia/futurum-georgia-01-caucasus-crypto-panel.jpg",
  "aishow.1": "/images/global-ai-show-2025/global-ai-show-2025-01-chief-ai-officer-panel.jpg",
  "w3ams.1": "/images/web3-amsterdam/web3-amsterdam-01-panel-discussion-stage.jpg",
  "w3ams.2": "/images/web3-amsterdam/web3-amsterdam-02-expo-hall-crowd.jpg",
  "work.2": "/images/drive/drive-work-2.jpg",
  "work.5": "/images/drive/drive-work-5.jpg",
  "work.6": "/images/drive/drive-work-6.jpg",

  // Sister-brand marks for the client strip.
  "brand.gnMedia": "/images/brands/gn-media-logo.jpg",
  "brand.gnVentures": "/images/brands/gn-ventures-logo.jpg",
  "brand.mazal": "/images/brands/mazal-logo.jpg",
};

export function getMedia(slot: string): string {
  return media[slot] ?? media["hero.cover"];
}
