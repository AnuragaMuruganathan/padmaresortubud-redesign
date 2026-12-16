/**
 * Padma's openings. Every picture on the page is seen through a shape taken from the
 * resort: the lotus petal of the logo, the spa's arched window, the round spa window,
 * the leaning mouth of the Bamboo Nest.
 *
 * Each shape is sampled at the same angles, so any one can morph into any other.
 */
export type ShapeName = "petal" | "arch" | "round" | "nest" | "full";
export type Points = Float32Array;

const N = 160;

/** x and y run from -1 to 1 across the box. */
const inside: Record<ShapeName, (x: number, y: number) => boolean> = {
  full: (x, y) => Math.abs(x) <= 1 && Math.abs(y) <= 1,
  round: (x, y) => x * x + y * y <= 1,
  petal: (x, y) => {
    if (Math.abs(y) > 1) return false;
    const t = (y + 1) / 2;
    const widest = 0.62;
    const u = t / widest;
    const w =
      t < widest
        ? 0.3 * u + 0.7 * u * u * (3 - 2 * u)
        : Math.sqrt(Math.max(0, 1 - ((t - widest) / (1 - widest)) ** 2));
    return Math.abs(x) <= w;
  },
  arch: (x, y) => {
    if (Math.abs(x) > 1 || y > 1) return false;
    const spring = -0.36;
    return y >= spring || x * x + ((y - spring) / (1 + spring)) ** 2 <= 1;
  },
  nest: (x, y) => {
    const a = 0.2;
    const px = x * Math.cos(a) + y * Math.sin(a);
    const py = -x * Math.sin(a) + y * Math.cos(a);
    return Math.abs(px) ** 2.5 + Math.abs(py * 1.04) ** 2.5 <= 1;
  },
};

const cache = new Map<ShapeName, Points>();

export function shape(name: ShapeName): Points {
  const hit = cache.get(name);
  if (hit) return hit;
  const test = inside[name];
  const out = new Float32Array(N * 2);
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    let lo = 0;
    let hi = 1.5;
    for (let k = 0; k < 22; k++) {
      const mid = (lo + hi) / 2;
      if (test(c * mid, s * mid)) lo = mid;
      else hi = mid;
    }
    out[i * 2] = 50 + c * lo * 50;
    out[i * 2 + 1] = 50 + s * lo * 50;
  }
  cache.set(name, out);
  return out;
}

/** CSS polygon for a blend of two shapes. `scale` shrinks the starting shape about the centre. */
export function blend(from: Points, to: Points, t: number, scale = 1): string {
  let d = "polygon(";
  for (let i = 0; i < N; i++) {
    const fx = 50 + (from[i * 2] - 50) * scale;
    const fy = 50 + (from[i * 2 + 1] - 50) * scale;
    const x = fx + (to[i * 2] - fx) * t;
    const y = fy + (to[i * 2 + 1] - fy) * t;
    d += `${i ? "," : ""}${x.toFixed(2)}% ${y.toFixed(2)}%`;
  }
  return d + ")";
}

export const still = (name: ShapeName) => blend(shape(name), shape(name), 1);
