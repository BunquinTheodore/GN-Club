"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import { DuotoneImage } from "./DuotoneImage";
import { EventPhotoPlaceholder } from "./EventPhotoPlaceholder";
import { getMedia } from "@/lib/media";
import { portfolio, type CaseStudy } from "@/lib/portfolio";
import { slotPosition, tileSizes } from "./portfolioSlots";

// The preview dialog (and the Base UI primitives behind it) only matters after a click, so it is
// requested on first interaction with the grid instead of shipping with the page.
const loadDialog = () => import("./PortfolioDialog");
const PortfolioDialog = dynamic(loadDialog);

const allItems = portfolio;
const featuredItems = portfolio.filter((item) => item.featured);
// Client request: Join Mazal sits in the lower-right tile of the homepage grid. With the span
// rhythm below, that is the 7th tile at lg (the tall slot that fills column 3, rows 3-4).
featuredItems.splice(6, 0, ...featuredItems.splice(featuredItems.findIndex((item) => item.slug === "join-mazal-activation"), 1));

// Curated row-span rhythm, stepped through by photo tiles only: a tall slot on
// a `slot: null` tile would just be a taller empty placeholder. The 9-tile
// featured set is all photos, so it keeps the original rhythm (fills 4 rows at
// lg); the full 24-tile list gets 3 tall photo tiles, 27 cells, 9 full rows.
// Re-check gap-free packing whenever the photo count or list length changes.
const spans = ["lg:row-span-2", "", "", "lg:row-span-2", "", "", "lg:row-span-2", "", "", "", "", ""];

function photoSpans(list: CaseStudy[]) {
  let photoIndex = 0;
  return list.map((item) => (item.slot ? spans[photoIndex++ % spans.length] : ""));
}

// Most-used categories first, ties kept in list order (Array.sort is stable),
// so the real event categories lead the chip row ahead of one-off tags.
function tagsByFrequency(list: CaseStudy[]) {
  const counts = new Map<string, number>();
  for (const item of list) counts.set(item.tag, (counts.get(item.tag) ?? 0) + 1);
  return [...counts.keys()].sort((a, b) => (counts.get(b) ?? 0) - (counts.get(a) ?? 0));
}

const allTags = tagsByFrequency(allItems);
const featuredTags = tagsByFrequency(featuredItems);
const allSpans = photoSpans(allItems);
const featuredSpans = photoSpans(featuredItems);

type PortfolioGridProps = {
  /** Eager-load the first N tiles' images. Only true when the grid itself
   * renders above the fold (e.g. /work) — on the homepage it sits below
   * Hero/stats/ClientLogos, so eager-loading here would compete with the
   * real LCP image for early network priority. */
  priorityCount?: number;
  /** Show only the hand-picked `featured` entries (the homepage). /work
   * leaves this off and shows every case study. */
  featuredOnly?: boolean;
};

export function PortfolioGrid({ priorityCount = 0, featuredOnly = false }: PortfolioGridProps) {
  const items = featuredOnly ? featuredItems : allItems;
  const tags = featuredOnly ? featuredTags : allTags;
  const itemSpans = featuredOnly ? featuredSpans : allSpans;
  const [preview, setPreview] = useState<CaseStudy | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [activeTag, setActiveTag] = useState<string | null>(null);

  // Row spans only apply to the unfiltered list: a filtered subset would pick up arbitrary spans
  // and leave holes, so it falls back to a uniform grid instead.
  const visible = items
    .map((item, i) => ({ item, i }))
    .filter(({ item }) => !activeTag || item.tag === activeTag);

  return (
    <>
      {/* One swipeable strip on phones (15+ tags would wrap into a tall wall), wrapping from md up.
          The small padding keeps the chips' focus rings from being clipped by the scroll container.
          The gap from md up is chosen so that the row takes as many lines before the web font arrives as
          after it at the usual window widths; one line more would push the photos down. */}
      <div className="no-scrollbar mb-2 flex flex-nowrap gap-x-6 gap-y-1 overflow-x-auto px-0.5 py-1 md:mb-4 md:flex-wrap md:gap-x-[1.1875rem] md:overflow-visible md:p-0">
        {[null, ...tags].map((tag) => (
          <button
            key={tag ?? "all"}
            type="button"
            aria-pressed={activeTag === tag}
            onClick={() => setActiveTag(tag)}
            className={`gn-filter shrink-0 whitespace-nowrap rounded-sm py-3.5 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-lime md:py-1.5 md:text-sm ${
              activeTag === tag ? "text-lime" : "text-fog-dim hover:text-fog active:text-lime"
            }`}
          >
            {tag ?? "All work"}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {activeTag && `${activeTag}: ${visible.length} ${visible.length === 1 ? "event" : "events"}`}
      </p>

      <div className="gn-spotlight grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[minmax(220px,auto)] lg:gap-4">
        {visible.map(({ item, i }) => (
          <div
            key={item.slug}
            // The tile clips its content, so the focus ring sits on the tile itself, not on the button inside.
            className={`gn-spot group relative aspect-[4/3] overflow-hidden rounded-xl border border-glass-border outline-offset-2 outline-lime hover:border-lime/40 has-[button:active]:border-lime/70 has-[button:focus-visible]:outline-2 md:rounded-2xl lg:aspect-auto lg:h-full ${activeTag ? "" : itemSpans[i]}`}
          >
            <button
              type="button"
              onClick={() => {
                setPreview(item);
                setPreviewOpen(true);
              }}
              onPointerEnter={() => void loadDialog()}
              onFocus={() => void loadDialog()}
              className="absolute inset-0 z-10 h-full w-full cursor-pointer outline-none"
              aria-label={`View ${item.title}`}
            />
            {/* Scaled independently of the tile so the border/radius stays crisp */}
            <div className="gn-spot-photo">
              {item.slot ? (
                <DuotoneImage
                  src={getMedia(item.slot)}
                  alt={item.title}
                  position={slotPosition[item.slot]}
                  priority={i < priorityCount}
                  sizes={tileSizes}
                />
              ) : (
                // No confirmed photo: never fall back to getMedia's hero image. The label is lifted into
                // the top of the tile so it clears the tag/title/pill block along the bottom edge.
                <EventPhotoPlaceholder size="sm" className="[&>div:last-child]:bottom-[40%]" />
              )}
            </div>
            <div className="gn-scrim pointer-events-none absolute inset-0 [--caption:6.75rem]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 md:p-4">
              <p className="flex flex-wrap items-baseline gap-x-1.5 text-[11px] md:text-xs">
                <span className="text-lime">{item.tag}</span>
                {item.abroad && (
                  <>
                    <span aria-hidden="true" className="text-fog-dim">·</span>
                    <span className="text-fog-dim">Abroad</span>
                  </>
                )}
              </p>
              <p className="font-display text-sm tracking-tight text-fog md:text-base">{item.title}</p>
              <span className="mt-2 inline-flex w-fit items-center gap-1 text-xs font-medium text-lime">
                View event
                <ArrowRight className="h-3 w-3 transition-transform duration-200 ease-out group-hover:translate-x-1" strokeWidth={2} />
              </span>
            </div>
          </div>
        ))}
      </div>

      {preview && <PortfolioDialog item={preview} open={previewOpen} onOpenChange={setPreviewOpen} />}
    </>
  );
}
