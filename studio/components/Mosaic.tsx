"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { startMosaic } from "@/lib/mosaic";

/** The moving wall of event photos. Pressing it flips every tile, in a wave from the middle. */
export function Mosaic({ className, children }: { className?: string; children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const mosaic = useRef<ReturnType<typeof startMosaic>>(null);

  useEffect(() => {
    if (!canvas.current) return;
    const running = startMosaic(canvas.current);
    mosaic.current = running;
    return () => {
      running.stop();
      mosaic.current = null;
    };
  }, []);

  return (
    <button type="button" className={className} aria-label="GN Club logo. Press to flip the crowd" onClick={() => mosaic.current?.flipAll()}>
      <canvas ref={canvas} aria-hidden="true" />
      {children}
    </button>
  );
}
