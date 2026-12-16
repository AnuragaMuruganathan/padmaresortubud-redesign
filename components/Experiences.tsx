"use client";
import { useRef } from "react";
import { EXPERIENCES, SITE } from "@/lib/content";
import { gsap, headerHeight, useGSAP } from "@/lib/motion";
import { still } from "@/lib/shapes";
import { getLenis } from "./Motion";
import { Pic } from "./Pic";

const idr = new Intl.NumberFormat("en-US");

export function Experiences() {
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)", () => {
      const sec = root.current, r = rail.current, t = track.current;
      if (!sec || !r || !t) return;
      const travel = () => Math.max(0, t.scrollWidth - r.clientWidth);
      const fit = () => { sec.style.height = `${window.innerHeight - headerHeight() + travel()}px`; };
      fit();
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: sec, start: () => `top ${headerHeight()}px`, end: "bottom bottom", scrub: 0.4, invalidateOnRefresh: true, onRefreshInit: fit },
      });
      tl.to(t, { x: () => -travel() }, 0).fromTo(".trip img", { xPercent: -5 }, { xPercent: 5 }, 0);
      const onFocus = (e: FocusEvent) => {
        const card = (e.target as Element).closest<HTMLElement>(".trip");
        if (!card || !(e.target as Element).matches(":focus-visible")) return;
        const top = sec.getBoundingClientRect().top + window.scrollY - headerHeight();
        const y = top + Math.min(travel(), Math.max(0, card.offsetLeft - r.clientWidth * 0.3));
        const l = getLenis();
        if (l) l.scrollTo(y, { duration: 0.6 }); else window.scrollTo(0, y);
      };
      t.addEventListener("focusin", onFocus);
      return () => { t.removeEventListener("focusin", onFocus); sec.style.height = ""; };
    });
  }, { scope: root });

  return (
    <section id="experiences" ref={root} tabIndex={-1} className="trips">
      <div className="stage">
        <div className="trips-head">
          <h2 data-lines>Out beyond the lobby</h2>
          <p>Prices are in Indonesian rupiah, plus 10% government tax. Please reserve 1 or 2 days ahead. <a href={`${SITE}/activities/activities.php`} target="_blank" rel="noopener">All Activities</a></p>
        </div>
        <div ref={rail} className="rail" role="region" aria-label="Experiences">
          <ul ref={track}>
            {EXPERIENCES.map((e) => (
              <li key={e.name} className={`trip trip-${e.shape}`}>
                <a href={e.href} target="_blank" rel="noopener">
                  <div className="trip-view" style={{ clipPath: e.shape === "full" ? undefined : still(e.shape) }}>
                    <Pic name={e.img} alt={e.alt} sizes="(min-width: 900px) 40vw, 80vw" />
                  </div>
                  <h3>{e.name}</h3>
                  <p>{e.text}</p>
                  <p className="price">{e.price ? <>IDR&nbsp;{idr.format(e.price)} <span>{e.unit}</span></> : <span>Advance booking required</span>}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
