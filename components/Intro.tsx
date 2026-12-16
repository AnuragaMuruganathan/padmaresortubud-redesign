"use client";
import { useEffect, useRef } from "react";
import { heroScene, INTRO_END } from "@/lib/intro";
import { gsap, SplitText, useGSAP } from "@/lib/motion";
import type { ReliefHandle } from "@/lib/relief-scene";
import { blend, shape } from "@/lib/shapes";
import { getLenis } from "./Motion";

/**
 * The Padma mark is a lotus above its own reflection. The logo surfaces from a waterline, a petal
 * opens where the lotus stood and shows the valley, and the petal widens to fill the screen
 * while the logo takes its place in the header. Nothing covers the page: these are its own parts.
 */
const LOGO_H = 222;
const WATER = 54;
/** Rows of the original logo file, and where each one starts from (in % of the logo's height). */
const ROWS = [
  { top: 0, bottom: WATER, from: 25 },
  { top: WATER, bottom: 108, from: -25 },
  { top: 130, bottom: 186, from: 27 },
  { top: 196, bottom: LOGO_H, from: 13 },
];

export function Intro() {
  const ripples = useRef<SVGSVGElement>(null);
  const playing = useRef(false);
  const skip = useRef<() => void>(() => {});

  useGSAP(() => {
    const html = document.documentElement;
    const logo = document.querySelector<HTMLElement>(".logo");
    const img = logo?.querySelector("img");
    const frame = document.querySelector<HTMLElement>(".hero-frame");
    const title = document.querySelector<HTMLElement>(".hero-copy h1");
    if (!html.classList.contains("intro") || !logo || !img || !frame || !title) return;

    playing.current = true;
    let finished = false;
    const vw = html.clientWidth;
    const vh = window.innerHeight;

    // The logo in pieces, cut from the original file, stacked exactly over it.
    const pieces = ROWS.map((r) => {
      const row = document.createElement("span");
      row.className = "logo-row";
      row.setAttribute("aria-hidden", "true");
      row.style.clipPath = `inset(${(r.top / LOGO_H) * 100}% -4% ${100 - (r.bottom / LOGO_H) * 100}% -4%)`;
      const copy = img.cloneNode() as HTMLImageElement;
      copy.alt = "";
      copy.style.clipPath = row.style.clipPath; // so a moving row never shows its neighbours
      row.append(copy);
      logo.append(row);
      return copy;
    });

    const l = logo.getBoundingClientRect();
    const f = frame.getBoundingClientRect();
    const size = Math.min(290, vw * 0.56) / l.width;
    const waterY = vh * 0.45;
    const start = {
      x: vw / 2 - (l.left + l.width / 2),
      y: waterY - (l.top + l.height / 2 + (WATER / LOGO_H - 0.5) * l.height * size),
    };
    // The window is the whole screen, so the petal is fitted to keep its proportions on any shape of screen.
    const side = Math.min(f.width * 1.2, f.height);
    const petal = shape("petal").map((v, i) => 50 + (v - 50) * (i % 2 ? (side * 1.08) / f.height : side / f.width));
    const open = { scale: 0, t: 0 };
    const to = shape("full");
    const cut = () => {
      frame.style.clipPath = blend(petal, to, open.t, open.scale);
      frame.style.setProperty("--shade", open.t.toFixed(3)); // the text shading arrives with the full picture
    };

    const chrome = gsap.utils.toArray<HTMLElement>(".nav li, .header > .btn, .menu-btn");
    const rest = gsap.utils.toArray<HTMLElement>(".hero-copy .lead, .hero-copy .actions");
    const split = SplitText.create(title, { type: "lines", mask: "lines", linesClass: "line" });

    gsap.set(img, { opacity: 0 });
    gsap.set(logo, { x: start.x, y: start.y, scale: size });
    gsap.set(pieces, { yPercent: (i) => ROWS[i].from });
    gsap.set(chrome, { autoAlpha: 0, y: -12 });
    gsap.set(rest, { autoAlpha: 0, y: 26 });
    gsap.set(split.lines, { yPercent: 108 });
    gsap.set(frame, { x: vw / 2 - (f.left + f.width / 2), y: waterY - (f.top + f.height / 2) });
    gsap.set(ripples.current, { top: waterY });
    cut();
    html.classList.add("intro-run");
    html.classList.remove("intro");

    const rings = gsap.utils.toArray<SVGElement>("ellipse", ripples.current);
    gsap.set(rings, { svgOrigin: "0 0" });
    const ring = (from: number, to_: number) => (i: number) => (i % 3) * from + to_;

    let scene: ReliefHandle | null = null;
    const finish = () => {
      finished = true;
      playing.current = false;
      pieces.forEach((p) => p.parentElement?.remove());
      split.revert();
      gsap.set([img, logo, frame, ...chrome, ...rest], { clearProps: "transform,translate,rotate,scale,opacity,visibility" });
      frame.style.removeProperty("clip-path");
      frame.style.removeProperty("--shade");
      html.classList.remove("intro-run");
      getLenis()?.start();
      window.dispatchEvent(new Event(INTRO_END));
    };

    const tl = gsap.timeline({ onComplete: finish });
    tl.fromTo(rings.slice(0, 3), { scale: 0, opacity: 0.9 }, { scale: ring(0.16, 0.42), opacity: 0, duration: 1.7, stagger: 0.16, ease: "power2.out" }, 0)
      .to(pieces.slice(0, 2), { yPercent: 0, duration: 1.15, ease: "power3.out" }, 0.12)
      .to(pieces.slice(2), { yPercent: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" }, 0.62)
      .add("bloom", 1.5)
      .addPause("bloom", () => { if (scene || waited) tl.play(); })
      .to(logo, { x: 0, y: 0, scale: 1, duration: 1.05, ease: "power4.inOut" }, "bloom")
      .fromTo(rings.slice(3), { scale: 0, opacity: 0.9 }, { scale: ring(0.3, 0.75), opacity: 0, duration: 1.6, stagger: 0.12, ease: "power2.out" }, "bloom+=0.4")
      .to(open, { scale: 0.62, duration: 0.95, ease: "power3.out", onUpdate: cut }, "bloom+=0.52")
      .to(open, { t: 1, duration: 1.3, ease: "expo.inOut", onUpdate: cut }, "bloom+=1.12")
      .to(frame, { x: 0, y: 0, duration: 1.2, ease: "expo.inOut" }, "bloom+=1.12")
      .to(split.lines, { yPercent: 0, duration: 1, stagger: 0.09, ease: "power4.out" }, "bloom+=1.75")
      .to(rest, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" }, "bloom+=1.95")
      .to(chrome, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.045, ease: "power3.out" }, "bloom+=1.65");

    // Wait for the 3D scene, but never for long; the photograph underneath is a complete stand-in.
    let waited = false;
    const go = () => { if (tl.paused()) tl.play(); };
    const timer = window.setTimeout(() => { waited = true; go(); }, 2600);
    void heroScene.then((h) => {
      if (finished) return;
      scene = h;
      const at = tl.labels.bloom;
      if (tl.time() > at + 0.5) return; // arrived late: leave it exactly matching the photograph
      h.dolly.value = 1;
      gsap.to(h.dolly, { value: 0, duration: 2.6, ease: "power2.inOut", delay: Math.max(0, at - tl.time()) / tl.timeScale() });
      go();
    });

    // Any sign of impatience hurries it along.
    skip.current = () => { waited = true; tl.timeScale(5); go(); };
    const hurry = () => skip.current();
    const events = ["wheel", "touchmove", "pointerdown", "keydown"] as const;
    events.forEach((e) => window.addEventListener(e, hurry, { passive: true }));

    return () => {
      window.clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, hurry));
      if (finished) return;
      pieces.forEach((p) => p.parentElement?.remove());
      split.revert();
      html.classList.remove("intro-run");
      html.classList.add("intro");
    };
  });

  useEffect(() => {
    if (playing.current) getLenis()?.stop();
  }, []);

  return (
    <svg ref={ripples} className="intro-ripples" viewBox="-500 -100 1000 200" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} rx="480" ry="72" vectorEffect="non-scaling-stroke" />)}
    </svg>
  );
}
