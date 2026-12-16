"use client";
import { useRef } from "react";
import { BOOK } from "@/lib/content";
import { heroSceneReady } from "@/lib/intro";
import { gsap, reduced, useGSAP } from "@/lib/motion";
import type { ReliefHandle } from "@/lib/relief-scene";
import { Relief } from "./Relief";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const relief = useRef<ReliefHandle>(null);

  useGSAP(() => {
    if (reduced()) return;
    const s = { v: 0 };
    gsap.to(s, {
      v: 0.95, ease: "none",
      onUpdate: () => { if (relief.current) relief.current.dolly.value = s.v; },
      scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 },
    });
  }, { scope: root });

  return (
    <section id="top" ref={root} tabIndex={-1} className="sec hero">
      <div className="hero-copy">
        <h1>Refresh your senses</h1>
        <p className="lead">
          149 rooms and suites in an unspoiled river valley north of Ubud, looking out over the forests of Payangan.
        </p>
        <div className="actions">
          <a className="btn btn-gold" href={BOOK} target="_blank" rel="noopener">Book Your Stay</a>
          <a className="link" href="#rooms">See the Rooms</a>
        </div>
      </div>
      <div className="hero-frame">
        <Relief
          name="aerial" eager mist={0.62} water={1} focus={[0.5, 0.54]} sizes="(min-width: 900px) 110vw, 170vw" handle={relief}
          alt="Aerial view of Padma Resort Ubud and its curving infinity pool above a misty forest valley"
          onReady={heroSceneReady}
        />
      </div>
    </section>
  );
}
