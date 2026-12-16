"use client";
import { useRef, type ReactNode } from "react";
import { blend, shape, still, type ShapeName } from "@/lib/shapes";
import { gsap, headerHeight, reduced, useGSAP } from "@/lib/motion";

type Props = { from?: ShapeName; to: ShapeName; scale?: number; className?: string; children: ReactNode };

/** A window that starts as the lotus petal of the logo and settles into its own shape as its section arrives. */
export function Opening({ from = "petal", to, scale = 0.5, className = "", children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const a = shape(from);
    const b = shape(to);
    const s = { t: 0 };
    gsap.to(s, {
      t: 1,
      ease: "power1.inOut",
      onUpdate: () => { el.style.clipPath = blend(a, b, s.t, scale); },
      scrollTrigger: {
        trigger: el.closest("section"),
        start: "top 85%",
        end: () => `top ${headerHeight()}px`,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
  }, { scope: ref });
  return (
    <div ref={ref} className={`opening ${className}`} style={{ clipPath: still(to) }}>
      {children}
    </div>
  );
}
