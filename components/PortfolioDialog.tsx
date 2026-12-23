"use client";

import Link from "next/link";
import { DuotoneImage } from "./DuotoneImage";
import { EventPhotoPlaceholder } from "./EventPhotoPlaceholder";
import { getMedia } from "@/lib/media";
import type { CaseStudy } from "@/lib/portfolio";
import { slotPosition, tileSizes } from "./portfolioSlots";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { MetalRing } from "@/components/ui/MetalRing";
import { Button } from "@/components/ui/button";

type PortfolioDialogProps = {
  /** Stays set while the dialog closes, so it leaves with its content instead of collapsing first. */
  item: CaseStudy;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/** Case-study preview dialog. Loaded on the first card click (see PortfolioGrid), so the dialog
 * and its Base UI primitives stay out of the initial page JavaScript. */
export default function PortfolioDialog({ item, open, onOpenChange }: PortfolioDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100svh-2rem)] overflow-y-auto overscroll-contain ease-out sm:max-w-lg data-open:slide-in-from-bottom-3 data-open:duration-200 data-closed:duration-150">
        <div className="relative aspect-video w-full overflow-hidden rounded-xl">
          {item.slot ? (
            <DuotoneImage
              src={getMedia(item.slot)}
              alt={item.title}
              position={slotPosition[item.slot]}
              sizes={tileSizes}
            />
          ) : (
            // No confirmed photo yet: never fall back to getMedia's hero image.
            <EventPhotoPlaceholder size="md" />
          )}
        </div>
        <DialogHeader>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-lime">{item.tag}</span>
            {item.abroad && <span className="text-xs text-fog-dim">Abroad</span>}
          </div>
          <DialogTitle>{item.title}</DialogTitle>
          <DialogDescription>{item.description}</DialogDescription>
        </DialogHeader>
        <MetalRing className="mt-2 w-full sm:w-auto">
          <Button
            render={<Link href={`/work/${item.slug}`} />}
            className="min-h-11 w-full rounded-full bg-lime text-ink transition-colors duration-200 hover:bg-[#d7ff66] sm:w-auto"
          >
            View full case study
          </Button>
        </MetalRing>
      </DialogContent>
    </Dialog>
  );
}
