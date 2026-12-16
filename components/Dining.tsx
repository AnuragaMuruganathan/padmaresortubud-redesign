"use client";
import { useRef, useState } from "react";
import { DINING } from "@/lib/content";
import { gsap, headerHeight, reduced, useGSAP } from "@/lib/motion";
import { Pic } from "./Pic";

export function Dining() {
  const root = useRef<HTMLElement>(null);
  const [on, setOn] = useState(0);
  useGSAP(() => {
    if (reduced()) return;
    gsap.from(".table-view", {
      yPercent: (i) => 26 + i * 16, ease: "none",
      scrollTrigger: { trigger: root.current, start: "top bottom", end: () => `top ${headerHeight()}px`, scrub: true, invalidateOnRefresh: true },
    });
  }, { scope: root });

  return (
    <section id="dining" ref={root} tabIndex={-1} className="sec dining">
      <div className="dining-head">
        <h2 data-lines>Dine beside the valley</h2>
        <p>Balinese brick, open sides and the valley beyond. Choose where the day takes you.</p>
      </div>
      <div className="tables">
        {DINING.map((d, i) => (
          <article key={d.name} className="table" data-on={i === on}>
            <div className="table-clip">
              <div className="table-view"><Pic name={d.img} alt={d.alt} sizes="(min-width: 900px) 55vw, 100vw" /></div>
            </div>
            <h3><button type="button" aria-expanded={i === on} aria-controls={`table-${i}`} onClick={() => setOn(i)}>{d.name}</button></h3>
            <div id={`table-${i}`} className="table-text" inert={i !== on}>
              <p>{d.text}</p>
              <p className="hours">{d.hours}. <a href={d.href} target="_blank" rel="noopener" aria-label={`Menus for ${d.name}`}>See Menus</a></p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
