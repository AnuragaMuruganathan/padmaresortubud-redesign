"use client";
import { useEffect, useRef, type RefObject } from "react";
import type { ReliefHandle } from "@/lib/relief-scene";
import { INTRO_END, introPlaying } from "@/lib/intro";
import { reduced } from "@/lib/motion";
import { Pic } from "./Pic";

type Props = {
  name: "aerial" | "pool" | "nest";
  alt: string;
  sizes: string;
  eager?: boolean;
  mist?: number;
  water?: number;
  focus?: [number, number];
  handle?: RefObject<ReliefHandle | null>;
  onReady?: (h: ReliefHandle) => void;
};

/** The photograph renders first; the three-dimensional version fades in over it once ready. */
export function Relief({ name, alt, sizes, eager, mist = 0, water = 0, focus = [0.5, 0.5], handle, onReady }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const ready = useRef(onReady);

  useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    let dead = false;
    let started = false;
    let seen = false;
    let scene: ReliefHandle | null = null;

    const sync = () => scene?.setActive(seen && !document.hidden);
    const start = async () => {
      started = true;
      // The opening sequence gets the GPU to itself; later scenes build once it has finished.
      if (!eager && introPlaying()) await new Promise((r) => window.addEventListener(INTRO_END, r, { once: true }));
      if (dead) return;
      try {
        const { createRelief } = await import("@/lib/relief-scene");
        if (dead) return;
        const made = await createRelief(cv, {
          photo: name === "nest" ? "/img/nest-1600.webp" : `/img/${name}-1920.webp`,
          map: `/img/${name}-map.png`, mist, water, focus, still: reduced(),
          onReady: () => cv.classList.add("is-ready"),
        });
        if (dead) return made.dispose();
        scene = made;
        if (handle) handle.current = made;
        ready.current?.(made);
        sync();
      } catch {
        // No WebGL: the photograph underneath stays in place.
      }
    };

    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting && !started) void start(); }, { rootMargin: "60% 0px" });
    const here = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); });
    if (eager) void start(); // clipped shut during the opening, so visibility cannot trigger it
    else near.observe(el);
    here.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      dead = true;
      near.disconnect();
      here.disconnect();
      document.removeEventListener("visibilitychange", sync);
      scene?.dispose();
      if (handle) handle.current = null;
    };
    // Scene options are constants for each section.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={box} className="relief">
      <Pic name={name} alt={alt} sizes={sizes} eager={eager} position={`${focus[0] * 100}% ${(1 - focus[1]) * 100}%`} />
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
}
