"use client";
import { useRef } from "react";
import { gsap, headerHeight, useGSAP } from "@/lib/motion";
import type { ReliefHandle } from "@/lib/relief-scene";
import { Opening } from "./Opening";
import { Relief } from "./Relief";

const CENTRE = "M12 58 C 120 92 190 70 270 48 S 420 10 520 34 S 690 84 790 54 S 930 18 988 40";
const FACTS = [
  { at: 0, name: "Heated all day", text: "Warm enough for a morning swim in the mountain air." },
  { at: 0.4, name: "Salt-chlorinated", text: "With loungers and parasols along the curve." },
  { at: 0.68, name: "Sunken bar", text: "Cold beer, smoothies and cocktails, served in the water." },
];

export function Pool() {
  const root = useRef<HTMLElement>(null);
  const metres = useRef<HTMLSpanElement>(null);
  const line = useRef<SVGPathElement>(null);
  const swimmer = useRef<SVGCircleElement>(null);
  const relief = useRef<ReliefHandle>(null);

  useGSAP(() => {
    const path = line.current;
    const sec = root.current;
    if (!path || !sec) return;
    const len = path.getTotalLength();
    const facts = gsap.utils.toArray<HTMLElement>(".fact", sec);
    path.style.strokeDasharray = `${len}`;
    const s = { p: 0 };
    const update = () => {
      path.style.strokeDashoffset = `${len * (1 - s.p)}`;
      const pt = path.getPointAtLength(len * s.p);
      swimmer.current?.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
      if (metres.current) metres.current.textContent = String(Math.round(s.p * 89));
      facts.forEach((f, i) => { f.dataset.on = String(s.p >= FACTS[i].at); });
      const r = relief.current;
      if (r) { r.dolly.value = s.p * 0.95; r.dolly.x = Math.sin(s.p * Math.PI) * -0.07; r.render(); }
    };
    gsap.to(s, {
      p: 1, ease: "none", onUpdate: update,
      scrollTrigger: {
        trigger: sec, start: () => `top ${headerHeight()}px`, end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true,
      },
    });
    update();
  }, { scope: root });

  return (
    <section id="pool" ref={root} tabIndex={-1} className="pool">
      <div className="stage">
        <Opening to="full" scale={0.7} className="pool-view">
          <Relief
            name="pool" water={1} focus={[0.5, 0.42]} sizes="100vw" handle={relief}
            alt="The 89-metre infinity pool curving between sun loungers and palm trees towards the valley"
          />
        </Opening>
        <div className="pool-strip">
          <h2 data-lines>Swim the valley’s edge</h2>
          <p className="metres"><span ref={metres}>89</span><small>of 89&nbsp;metres</small></p>
          <ul className="facts">
            {FACTS.map((f) => (
              <li key={f.name} className="fact" data-on="true"><h3>{f.name}</h3><p>{f.text}</p></li>
            ))}
          </ul>
          <svg className="course" viewBox="0 6 1000 84" aria-hidden="true">
            <path d={CENTRE} className="course-bed" />
            <path d={CENTRE} className="course-water" ref={line} />
            <circle r="7" ref={swimmer} className="course-swimmer" transform="translate(988 40)" />
          </svg>
        </div>
      </div>
    </section>
  );
}
