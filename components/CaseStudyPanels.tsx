import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { CaseStudy } from "@/lib/portfolio";
import { getMedia } from "@/lib/media";
import { CountUpValue } from "@/components/CountUpValue";
import { DuotoneImage } from "@/components/DuotoneImage";
import { PersistentPanelBackground } from "@/components/PersistentPanelBackground";
import { ScrollJackTrack, type ScrollJackPanel } from "@/components/ScrollJackTrack";
import { EventPhotoPlaceholder } from "@/components/EventPhotoPlaceholder";

type CaseStudyPanelsProps = {
  caseStudy: CaseStudy;
};

// object-cover art-direction, keyed by lib/media.ts slot. Tiles here (the
// full-bleed intro backdrop and the h-48/sm:h-64 gallery cells) are all
// short-and-wide, so a plain center crop loses any subject that sits far
// from the vertical middle of its source photo. Only slots that actually
// need a push get an entry — everything else is fine on the default center.
const positions: Record<string, string> = {
  // Founders Summit stock photo: the audience fills only the bottom ~55%
  // of the frame, with a near-empty decorative wall above — center-crop
  // wastes height on that wall and risks losing the crowd entirely.
  "work.1": "center 80%",
  // Pickleball group photo: everyone is packed into the top ~60% of the
  // frame, with empty court below — center-crop risks clipping the back
  // row of heads while keeping a slab of empty floor.
  "pickleball.1": "center 15%",
};

// The cover is already the page background, so it is left out of the gallery
// unless it is the only photo there is.
function galleryWithoutCover({ gallery, slot }: { gallery: string[]; slot: string | null }) {
  return gallery.length > 1 ? gallery.filter((key) => key !== slot) : gallery;
}

// Matches the gallery grid's md:grid-cols-3 — one row of images per
// ScrollJackTrack panel (see the Gallery panel construction below for why
// panel content must stay to a single row).
const GALLERY_ROW_SIZE = 3;

// Backdrop for a case study with no confirmed photo yet (`slot: null`).
// Same two-glow recipe as EventPhotoPlaceholder, but text-free and a touch
// stronger: its "Photos coming soon" lettering would sit dead behind the H1
// here, and each panel's own ink scrim knocks the glow back down anyway.
// Deliberately NOT getMedia(slot), whose unknown-slot fallback is the
// homepage hero photo, which would pass that photo off as this event's.
const NO_PHOTO_BACKDROP = [
  "radial-gradient(60% 55% at 15% 20%, color-mix(in srgb, var(--cyan) 20%, transparent), transparent 70%)",
  "radial-gradient(55% 50% at 88% 85%, color-mix(in srgb, var(--lime) 16%, transparent), transparent 70%)",
].join(", ");

function NoPhotoBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-ink-raised"
      style={{ backgroundImage: NO_PHOTO_BACKDROP }}
    />
  );
}

function chunkGallery(slots: string[], size: number): string[][] {
  const chunks: string[][] = [];
  for (let i = 0; i < slots.length; i += size) {
    chunks.push(slots.slice(i, i + size));
  }
  return chunks;
}

export function CaseStudyPanels({ caseStudy }: CaseStudyPanelsProps) {
  const { slot } = caseStudy;
  const panels: ScrollJackPanel[] = [
    {
      label: "Overview",
      content: (
        <section className="relative flex h-full flex-col justify-center px-6 pb-14 pt-24 sm:pb-16 sm:pt-16 md:pt-16 lg:px-10">
          {/* Scrim over the shared persistent background — the hero backdrop
              often carries the event's own on-site signage (e.g.
              stage/session lettering) that competes with the H1 and stat
              tiles sitting on top of it. This darkens specifically behind
              the text/stat column without further flattening the photo
              itself. */}
          <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/25 to-ink/55" />
          <div className="relative mx-auto w-full max-w-6xl">
            <div className="gn-wake [--wake:0.22s]">
              <Link
                href="/work"
                className="-my-3 inline-flex items-center gap-1.5 rounded-sm py-3 text-sm text-fog-dim transition-colors hover:text-lime active:text-lime"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to work
              </Link>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-xs font-medium text-lime">{caseStudy.tag}</span>
                {caseStudy.abroad && (
                  <span className="text-xs font-medium uppercase tracking-[0.12em] text-fog-dim">Abroad</span>
                )}
              </div>
              <h1 className="mt-3 text-balance font-display text-4xl leading-[1.05] tracking-tight text-fog sm:text-5xl">{caseStudy.title}</h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-fog-dim">{caseStudy.description}</p>
            </div>

            <div className="gn-wake mt-8 grid gap-4 [--wake:0.12s] sm:grid-cols-3 sm:gap-6">
              {caseStudy.results.map((result) => (
                <div key={result.label}>
                  <CountUpValue value={result.value} className="block text-lime font-display text-3xl" />
                  <p className="mt-1 text-sm text-fog-dim">{result.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ),
    },
    {
      // Full-bleed text panel, matching ServiceDetailPanels' "Details"
      // pattern: a faint background photo wash for visual weight, with the
      // two-column copy stretched across a max-w-7xl frame instead of a
      // narrower centered column, so it actually uses the 100vw slide.
      label: "Challenge & approach",
      content: (
        <section className="relative flex h-full flex-col justify-center px-6 pb-14 pt-24 sm:pb-16 sm:pt-16 md:pt-16 lg:px-10">
          {/* Darker than the Overview panel's scrim (this one is
              text-heavy, two columns of body copy), but no longer near-opaque
              — the persistent background behind the whole track stays
              visible through it instead of fading to nothing. */}
          <div className="absolute inset-0 bg-ink/55" />
          <div className="relative mx-auto w-full max-w-7xl">
            <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
              <div>
                <h2 className="font-display text-xl tracking-tight text-fog sm:text-2xl">The challenge</h2>
                <p className="mt-3 text-base leading-relaxed text-fog-dim sm:text-lg">{caseStudy.challenge}</p>
              </div>
              <div>
                <h2 className="font-display text-xl tracking-tight text-fog sm:text-2xl">Our approach</h2>
                <p className="mt-3 text-base leading-relaxed text-fog-dim sm:text-lg">{caseStudy.approach}</p>
              </div>
            </div>
            {/* No gallery panel exists without confirmed photos (see
                chunkGallery below), so say so honestly here instead of
                ending the track with no sign of imagery at all. Kept to a
                short strip so this panel still fits one viewport. */}
            {caseStudy.gallery.length === 0 && (
              <div className="relative mt-10 h-24 overflow-hidden rounded-2xl border border-glass-border sm:h-28">
                <EventPhotoPlaceholder size="sm" tag={caseStudy.tag} />
              </div>
            )}
          </div>
        </section>
      ),
    },
    // ScrollJackTrack pins each panel to a single viewport with
    // overflow-hidden and no inner scroll (see PanelFrame's comment there) —
    // a panel's content MUST fit in one screen or it gets hard-clipped top
    // and bottom. A 3-column grid of 9 (or 8) gallery images runs to 3 full
    // rows, which is taller than most viewports, so the previous single
    // "Gallery" panel was clipping its first and last row (badges/headings
    // cut off). Splitting into one panel per row of GALLERY_ROW_SIZE images
    // keeps every panel comfortably short regardless of viewport height,
    // and gives every image room to display in full.
    ...chunkGallery(galleryWithoutCover(caseStudy), GALLERY_ROW_SIZE).map((slots, chunkIndex, allChunks) => ({
      // Visible heading always reads plain "Gallery" (the pagination dot's
      // aria-label is the only thing that needs disambiguating when a case
      // study's photos span multiple chunked panels, so screen reader/
      // keyboard users don't get several identically-labeled "Go to
      // Gallery" buttons).
      label: allChunks.length > 1 ? `Gallery, row ${chunkIndex + 1}` : "Gallery",
      content: (
        <section className="relative flex h-full flex-col justify-center px-6 pb-14 pt-24 sm:pb-16 sm:pt-16 md:pt-16 lg:px-10">
          {/* Soft scrim only, not the near-opaque one the text panel gets —
              the gallery's own photos carry the panel, but the persistent
              hero background still bleeds through around/behind the grid so
              the cut into the gallery doesn't read as a different page. */}
          <div className="absolute inset-0 bg-ink/45" />
          <div className="relative mx-auto w-full max-w-7xl">
            <h2 className="font-display text-xl tracking-tight text-fog sm:text-2xl">
              Gallery
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-4">
              {slots.map((slot, i) => {
                const globalIndex = chunkIndex * GALLERY_ROW_SIZE + i;
                return (
                  <div
                    key={`${slot}-${globalIndex}`}
                    // These tiles hold designed marketing graphics (headings,
                    // badges, QR codes) rather than photography, so any crop
                    // risks slicing off text. The Mazal set's source files are
                    // all a uniform 940x788 canvas — aspect-[235/197] matches
                    // that exactly (940/788 reduced), so object-cover below
                    // scales without cropping instead of forcing a mismatched
                    // 4:3 box. Other case studies' galleries are real event
                    // photography, art-directed to crop via `positions`
                    // above, so they keep the original 4:3 tile.
                    className={`relative overflow-hidden rounded-2xl border border-glass-border ${
                      slot.startsWith("mazal.") ? "aspect-[235/197]" : "aspect-[4/3]"
                    }`}
                  >
                    <DuotoneImage
                      src={getMedia(slot)}
                      alt={`${caseStudy.title} photo ${globalIndex + 1}`}
                      position={positions[slot]}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ),
    })),
  ];

  return (
    <ScrollJackTrack
      panels={panels}
      background={
        slot === null ? (
          <NoPhotoBackdrop />
        ) : (
          <PersistentPanelBackground src={getMedia(slot)} alt={caseStudy.title} position={positions[slot]} />
        )
      }
    />
  );
}
