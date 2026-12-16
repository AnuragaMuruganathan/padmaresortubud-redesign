"use client";
import { useEffect, useRef, useState } from "react";
import { BOOK, NAV } from "@/lib/content";
import { getLenis } from "./Motion";

export function Header() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-50% 0px -49% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    getLenis()?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    const wide = window.matchMedia("(min-width: 1120px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      getLenis()?.start();
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const links = NAV.map((n) => (
    <li key={n.id}>
      <a href={`#${n.id}`} aria-current={active === n.id ? "location" : undefined} onClick={() => {
        if (!open) return;
        document.documentElement.style.overflow = "";
        getLenis()?.start();
        setOpen(false);
      }}>{n.label}</a>
    </li>
  ));

  return (
    <header className="header">
      <a href="#top" className="logo" aria-label="Padma Resort Ubud, back to top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.webp" width={300} height={222} alt="Padma Ubud" fetchPriority="high" />
      </a>
      <nav className="nav" aria-label="Main"><ul>{links}</ul></nav>
      <a className="btn btn-dark" href={BOOK} target="_blank" rel="noopener">Book Now</a>
      <button ref={toggle} type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((v) => !v)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="menu" className="menu" aria-label="Menu" data-open={open} inert={!open}><ul>{links}</ul></nav>
    </header>
  );
}
