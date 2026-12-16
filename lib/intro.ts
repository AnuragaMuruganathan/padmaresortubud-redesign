import type { ReliefHandle } from "./relief-scene";

/** Lets the opening sequence wait for the hero's 3D scene, so it blooms into the real thing. */
let resolve: (h: ReliefHandle) => void = () => {};
export const INTRO_END = "padma:intro-end";
export const introPlaying = () => /\bintro/.test(document.documentElement.className);
export const heroScene = new Promise<ReliefHandle>((r) => { resolve = r; });
export const heroSceneReady = (h: ReliefHandle) => resolve(h);

/**
 * Runs before first paint. Plays on a fresh visit to the top of the page; deep links, restored
 * scroll positions and reduced motion go straight to the content. The timer is a safety net in
 * case the page's scripts never start.
 */
export const INTRO_SCRIPT = `(function(){var d=document.documentElement,n=performance.getEntriesByType("navigation")[0];
if(location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches||(n&&n.type==="back_forward"))return;
history.scrollRestoration="manual";d.classList.add("intro");setTimeout(function(){d.classList.remove("intro")},6000)})()`;
