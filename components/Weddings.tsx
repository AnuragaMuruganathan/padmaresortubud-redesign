"use client";
import { useRef } from "react";
import { SITE } from "@/lib/content";
import { gsap, headerHeight, reduced, useGSAP } from "@/lib/motion";
import type { ReliefHandle } from "@/lib/relief-scene";
import { blend, shape, still } from "@/lib/shapes";
import { Relief } from "./Relief";

export function Weddings() {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const relief = useRef<ReliefHandle>(null);
  useGSAP(() => {
    const el = frame.current;
    if (!el || reduced()) return;
    const a = shape("nest"), b = shape("full"), s = { t: 0 };
    gsap.to(s, {
      t: 1, ease: "none",
      onUpdate: () => {
        el.style.clipPath = blend(a, b, gsap.parseEase("power2.in")(s.t), 0.35 + s.t * 0.65);
        if (relief.current) relief.current.dolly.value = (1 - s.t) * 0.6;
      },
      scrollTrigger: { trigger: root.current, start: "top 90%", end: () => `top ${headerHeight()}px`, scrub: true, invalidateOnRefresh: true },
    });
    gsap.from(".seats i", { clipPath: "inset(0 100% 0 0)", duration: 1.4, stagger: 0.15, ease: "steps(20)", scrollTrigger: { trigger: root.current, start: "top 35%", once: true } });
  }, { scope: root });

  return (
    <section id="weddings" ref={root} tabIndex={-1} className="sec weddings">
      <div className="wed-copy">
        <h2 data-lines>Say it in the Bamboo Nest</h2>
        <p>A natural, sustainable cocoon over the river valley, in a quiet and private part of the resort. For larger gatherings, the Wedding Lawn opens to the sky.</p>
        <dl className="seats">
          <div><dt>Bamboo Nest</dt><dd><i className="s80" aria-hidden="true" /><span><b>80</b> guests</span></dd></div>
          <div><dt>Wedding Lawn</dt><dd><i className="s600" aria-hidden="true" /><span><b>600</b> guests</span></dd></div>
        </dl>
        <div className="actions">
          <a className="btn btn-dark" href={`${SITE}/events/wedding.php`} target="_blank" rel="noopener">Plan a Wedding</a>
          <a className="link" href={`${SITE}/events/meeting.php`} target="_blank" rel="noopener">Meetings & Events</a>
        </div>
      </div>
      <div ref={frame} className="wed-view" style={{ clipPath: still("full") }}>
        <Relief name="nest" mist={0.2} focus={[0.5, 0.5]} sizes="(min-width: 900px) 62vw, 100vw" handle={relief} alt="The Bamboo Nest set for a ceremony, seen from above among the treetops" />
      </div>
    </section>
  );
}
