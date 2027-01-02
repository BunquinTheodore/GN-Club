"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Logo } from "@/components/Logo";

/** The logo's frame colours and on around the wheel, ending next to where it starts so the loop never jumps. */
const COLORS = ["#05bee6", "#39e4e5", "#8bea9a", "#caf14a", "#fcd323", "#ff7a1a", "#ff4fae", "#a83be0", "#4b22f4", "#2372ed"];
const FRAMES = 7;
/** Frames sent out per second: at rest, and the most a click can add. */
const REST_SPEED = 0.35;
const CLICK_SPEED = 3.5;
/** How far the outermost frame leans away from the pointer, as a share of the stage. */
const LEAN = 0.09;
/** How far past the stage the frames grow, so a leaning frame still covers the far edge. */
const OVERSCAN = 1.25;
const MAX_PIXEL_RATIO = 2;

const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;

type Scene = { time: number; leanX: number; leanY: number };

/** Paints the frames from the outermost in. Each one grows from the logo's shape to the stage's. */
function paint(canvas: HTMLCanvasElement, logo: HTMLElement, { time, leanX, leanY }: Scene) {
  const pen = canvas.getContext("2d");
  if (!pen) return;
  const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }
  pen.setTransform(ratio, 0, 0, ratio, 0, 0);

  const sent = Math.floor(time);
  for (let i = FRAMES; i >= 0; i--) {
    const reach = (i + time - sent) / FRAMES;
    const grown = reach ** 1.15;
    const w = mix(logo.offsetWidth, width * OVERSCAN, grown);
    const h = mix(logo.offsetHeight, height * OVERSCAN, grown);
    const x = (width - w) / 2 - leanX * width * LEAN * grown;
    const y = (height - h) / 2 - leanY * height * LEAN * grown;
    pen.fillStyle = COLORS[(((i - sent) % COLORS.length) + COLORS.length) % COLORS.length];
    if (i === FRAMES) {
      pen.fillRect(0, 0, width, height);
      continue;
    }
    pen.beginPath();
    pen.roundRect(x, y, w, h, logo.offsetWidth * mix(0.07, 0.1, grown));
    pen.fill();
  }
}

/** The logo, with its own frame rippling out to the edges. The frames lean with the pointer and a click sends a burst. */
export function LogoStage({ className = "", logoClassName }: { className?: string; logoClassName: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const logo = useRef<HTMLButtonElement>(null);
  const boost = useRef(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const box = stage.current;
    const surface = canvas.current;
    const mark = logo.current;
    if (!box || !surface || !mark) return;

    let scene: Scene = { time: 0.5, leanX: 0, leanY: 0 };
    let aim = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      const seconds = last ? Math.min(now - last, 50) / 1000 : 0;
      last = now;
      boost.current *= Math.exp(-2.2 * seconds);
      const ease = 1 - Math.exp(-5 * seconds);
      scene = {
        time: scene.time + seconds * (REST_SPEED + boost.current),
        leanX: mix(scene.leanX, aim.x, ease),
        leanY: mix(scene.leanY, aim.y, ease),
      };
      paint(surface, mark, scene);
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      last = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const edge = box.getBoundingClientRect();
      aim = { x: ((e.clientX - edge.left) / edge.width) * 2 - 1, y: ((e.clientY - edge.top) / edge.height) * 2 - 1 };
    };
    const onLeave = () => {
      aim = { x: 0, y: 0 };
    };

    const resized = new ResizeObserver(() => paint(surface, mark, scene));
    resized.observe(box);
    if (reduced) {
      // No animation: a press moves the colours on by one frame instead.
      const step = () => {
        scene = { ...scene, time: scene.time + 1 };
        paint(surface, mark, scene);
      };
      mark.addEventListener("click", step);
      return () => {
        resized.disconnect();
        mark.removeEventListener("click", step);
      };
    }

    // Nothing is drawn while the stage is out of view.
    const seen = new IntersectionObserver((entries) => {
      stop();
      if (entries.at(-1)?.isIntersecting) frame = requestAnimationFrame(tick);
    });
    seen.observe(box);
    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerleave", onLeave);
    return () => {
      stop();
      resized.disconnect();
      seen.disconnect();
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced]);

  return (
    <div ref={stage} className={`relative grid place-items-center overflow-hidden bg-lime ${className}`}>
      <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full" />
      <motion.button
        ref={logo}
        type="button"
        onClick={() => {
          boost.current = CLICK_SPEED;
        }}
        aria-label="GN Club logo, press to send the frames flying"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scaleX: 1.12, scaleY: 0.86 }}
        transition={{ type: "spring", stiffness: 420, damping: 11 }}
        className={`relative block rounded-[7.5%/10.5%] shadow-[0_0_0_clamp(5px,0.7vw,10px)_#000] ${logoClassName}`}
      >
        <Logo className="block h-auto w-full" />
      </motion.button>
    </div>
  );
}
