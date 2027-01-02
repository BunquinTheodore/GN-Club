"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { getMedia } from "@/lib/media";
import { Logo } from "@/components/Logo";

/** Photos scattered around the logo. Tapping the logo deals them again. */
const photos = [
  { slot: "wocee.1", alt: "The Nexus Stage at WOCEE 2026", at: "left-[2%] top-[3%] md:left-[5%] md:top-[8%]", tilt: -8 },
  { slot: "pizza.4", alt: "A group selfie at the Global Pizza Party", at: "right-[2%] top-[1%] md:right-[6%] md:top-[5%]", tilt: 7 },
  { slot: "bvb.1", alt: "Traders at the Bull vs Bear Run", at: "left-[4%] top-[35%] md:left-[11%] md:top-[46%]", tilt: 6 },
  { slot: "laspinas.1", alt: "Coffee Consensus in Las Piñas", at: "right-[4%] top-[34%] md:right-[10%] md:top-[42%]", tilt: -6 },
];

const deals = [
  [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]],
  [[30, 40, 16], [-40, 30, -18], [20, -50, -14], [-30, -40, 18]],
  [[-10, 20, -20], [20, 50, 14], [50, -10, 22], [-50, 10, -12]],
];

const finePointer = "(pointer: fine) and (min-width: 768px)";
function subscribe(onChange: () => void) {
  const query = window.matchMedia(finePointer);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [deal, setDeal] = useState(0);
  const reduced = useReducedMotion();
  // Dragging is for a mouse only: on a touch screen it would stop the page from scrolling.
  const canDrag = useSyncExternalStore(subscribe, () => window.matchMedia(finePointer).matches, () => false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const grow = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.5]);
  const spread = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -220]);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-16, 16]), { stiffness: 120, damping: 14 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [12, -12]), { stiffness: 120, damping: 14 });

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-clip px-4 pt-16 md:px-8"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || reduced) return;
        const box = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - box.left) / box.width - 0.5);
        py.set((e.clientY - box.top) / box.height - 0.5);
      }}
    >
      <div className="relative h-[clamp(20rem,46svh,34rem)] max-md:h-[clamp(20rem,58svh,32rem)]">
        {photos.map((photo, i) => (
          <motion.div
            key={photo.slot}
            style={{ y: spread }}
            className={`absolute w-[34vw] max-w-64 md:w-[20vw] ${photo.at}`}
          >
            <motion.div
              drag={canDrag}
              dragConstraints={ref}
              dragElastic={0.15}
              whileDrag={{ scale: 1.08, zIndex: 20 }}
              animate={{ x: deals[deal][i][0], y: deals[deal][i][1], rotate: photo.tilt + deals[deal][i][2] }}
              transition={{ type: "spring", stiffness: 140, damping: 11 }}
              className={`rounded-2xl bg-white p-1.5 shadow-2xl md:p-2 ${canDrag ? "cursor-grab active:cursor-grabbing" : ""}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src={getMedia(photo.slot)}
                  alt={photo.alt}
                  fill
                  draggable={false}
                  sizes="(max-width: 768px) 34vw, 20vw"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        ))}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center md:top-0 md:items-center">
          <motion.div style={{ scale: grow, perspective: 900 }} className="w-[min(74vw,32rem,54svh)]">
            <motion.button
              type="button"
              onClick={() => setDeal((deal + 1) % deals.length)}
              aria-label="Shuffle the photos"
              style={{ rotateX, rotateY }}
              whileTap={{ scaleX: 1.14, scaleY: 0.84 }}
              whileHover={{ scale: 1.04 }}
              transition={{ type: "spring", stiffness: 500, damping: 12 }}
              className="pointer-events-auto block w-full rounded-3xl text-lime"
            >
              <Logo running className="drop-in h-auto w-full drop-shadow-[0_24px_40px_rgb(0_0_0/0.7)]" />
            </motion.button>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 pb-14 pt-6 md:pb-20">
        <h1 className="display text-[clamp(2.75rem,10.4vw,10rem)] md:text-[clamp(3rem,min(9vw,13svh),10rem)]">
          <span className="stretch-in block [animation-delay:150ms]">events that</span>
          <span className="stretch-in block text-lime [animation-delay:300ms]">move your</span>
          <span className="stretch-in block [animation-delay:450ms]">community</span>
        </h1>
        <div className="mt-8 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-lg font-medium leading-snug">
            One in house team plans, builds and runs your event, from the first brief to the last cable packed.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="btn bg-lime [--shadow:var(--pink)]">
              Plan an event
            </a>
            <a href="#work" className="btn bg-white [--shadow:var(--cyan)]">
              See our events
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
