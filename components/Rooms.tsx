"use client";
import { useRef, useState } from "react";
import { BOOK, ROOMS } from "@/lib/content";
import { gsap, reduced, useGSAP } from "@/lib/motion";
import { blend, shape } from "@/lib/shapes";
import { Opening } from "./Opening";
import { Pic } from "./Pic";

const LARGEST = 177;

export function Rooms() {
  const root = useRef<HTMLElement>(null);
  const [on, setOn] = useState(0);
  const depth = useRef(1);
  const room = ROOMS[on];

  const { contextSafe } = useGSAP({ scope: root });
  const choose = contextSafe((i: number) => {
    if (i === on) return;
    setOn(i);
    const el = root.current?.querySelectorAll<HTMLElement>(".room-layer")[i];
    if (!el) return;
    gsap.killTweensOf(el);
    el.style.zIndex = String(++depth.current);
    if (reduced()) return;
    const s = { t: 0 };
    const a = shape("petal");
    const b = shape("full");
    el.style.clipPath = blend(a, b, 0, 0);
    gsap.to(s, { t: 1, duration: 0.95, ease: "power3.inOut", onUpdate: () => { el.style.clipPath = blend(a, b, s.t, Math.min(1, s.t * 3)); } });
    gsap.fromTo(el.firstElementChild, { scale: 1.14 }, { scale: 1, duration: 1.3, ease: "power3.out" });
  });

  return (
    <section id="rooms" ref={root} tabIndex={-1} className="sec rooms">
      <Opening to="full" scale={0.6} className="rooms-view">
        {ROOMS.map((r, i) => (
          <div key={r.name} className="room-layer" style={{ zIndex: i === 0 ? 1 : 0 }} aria-hidden={i !== on}>
            <Pic name={r.img} alt={r.alt} sizes="(min-width: 900px) 56vw, 100vw" />
          </div>
        ))}
      </Opening>
      <div className="rooms-copy">
        <h2 data-lines>A view from every room</h2>
        <ul className="room-list">
          {ROOMS.map((r, i) => (
            <li key={r.name}>
              <button type="button" aria-pressed={i === on} onClick={() => choose(i)}>
                <span>{r.name}</span><span className="num">{r.sqm}&nbsp;sqm</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="room-detail">
          <div className="plan" aria-hidden="true">
            {[177, 118, 59].map((s) => (
              <i key={s} data-on={s === room.sqm} style={{ width: `${Math.sqrt(s / LARGEST) * 100}%` }} />
            ))}
          </div>
          <div aria-live="polite">
            <p>{room.text}</p>
            <p className="sleeps">{room.sleeps}. Floor area includes the balcony.</p>
          </div>
        </div>
        <div className="actions">
          <a className="btn btn-dark" href={BOOK} target="_blank" rel="noopener">Check Availability</a>
          <a className="link" href={room.href} target="_blank" rel="noopener">Full Room Details</a>
        </div>
      </div>
    </section>
  );
}
