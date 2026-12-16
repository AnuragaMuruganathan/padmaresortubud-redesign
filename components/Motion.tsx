"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { INTRO_END, introPlaying } from "@/lib/intro";
import { gsap, headerHeight, reduced, ScrollTrigger, SplitText, useGSAP } from "@/lib/motion";

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

/** Smooth scrolling, in-page links, and settling so a section always comes to rest filling the screen. */
export function Motion() {
  useEffect(() => {
    const calm = reduced();
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!calm) {
      lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
      lenis.on("scroll", ScrollTrigger.update);
    }
    const raf = (t: number) => lenis?.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const topOf = (el: HTMLElement) => Math.round(el.getBoundingClientRect().top + window.scrollY - headerHeight());
    const go = (y: number, duration = 1.1) => {
      if (lenis) lenis.scrollTo(y, { duration, easing: (t) => 1 - Math.pow(1 - t, 4) });
      else window.scrollTo(0, y);
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]');
      const target = a && document.getElementById(a.hash.slice(1));
      if (!a || !target) return;
      e.preventDefault();
      history.pushState(null, "", a.hash);
      const travel = () => go(target.id === "top" ? 0 : topOf(target), 1.3);
      // Scrolling is held until the opening ends; a link pressed before then is followed right after.
      if (introPlaying()) window.addEventListener(INTRO_END, travel, { once: true });
      else travel();
      target.focus({ preventScroll: true });
    };
    const onPop = () => {
      const target = document.getElementById(location.hash.slice(1) || "top");
      if (target) go(topOf(target));
    };
    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPop);

    let timer = 0;
    let dir = 1;
    let before = window.scrollY;
    const settle = () => {
      const view = window.innerHeight - headerHeight();
      const y = window.scrollY;
      const all = [...document.querySelectorAll<HTMLElement>("main > section")];
      for (let i = 0; i < all.length - 1; i++) {
        const rest = topOf(all[i]) + Math.max(0, all[i].offsetHeight - view);
        const next = topOf(all[i + 1]);
        if (y > rest + 2 && y < next - 2) {
          const t = (y - rest) / (next - rest);
          go(dir > 0 ? (t > 0.16 ? next : rest) : t < 0.84 ? rest : next, 0.8);
          return;
        }
      }
    };
    const onScroll = () => {
      const y = window.scrollY;
      if (y !== before) dir = y > before ? 1 : -1;
      before = y;
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 170);
    };
    if (fine && !calm) window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
      gsap.ticker.remove(raf);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  useGSAP(() => {
    if (reduced()) return;
    document.querySelectorAll<HTMLElement>("[data-lines]").forEach((el) => {
      SplitText.create(el, {
        type: "lines", mask: "lines", linesClass: "line", autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 105, duration: 1, ease: "power4.out", stagger: 0.09,
            scrollTrigger: { trigger: el.closest("section"), start: "top 45%", once: true },
          }),
      });
    });
  });
  return null;
}
