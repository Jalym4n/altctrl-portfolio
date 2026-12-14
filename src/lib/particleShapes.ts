/**
 * Procedural point-cloud forms for the particle scenes. Every generator returns
 * `count` xyz triples roughly within a 4-unit cube centred on the origin.
 */

export type ShapeName = "cloud" | "gear" | "lattice" | "helix" | "lock" | "disk" | "shield" | "globe" | "ring" | "blackbox";
type Vec = [number, number, number];

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)];

function lean([x, y, z]: Vec, a = -0.55, b = 0.35): Vec {
  const y1 = y * Math.cos(a) - z * Math.sin(a);
  const z1 = y * Math.sin(a) + z * Math.cos(a);
  return [x * Math.cos(b) + z1 * Math.sin(b), y1, -x * Math.sin(b) + z1 * Math.cos(b)];
}

/** Random point along a polyline (uniform by length). */
function alongPolyline(points: [number, number][]): [number, number] {
  const lengths = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]));
  let d = Math.random() * lengths.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (d <= lengths[i]) {
      const t = d / lengths[i];
      return [points[i][0] + (points[i + 1][0] - points[i][0]) * t, points[i][1] + (points[i + 1][1] - points[i][1]) * t];
    }
    d -= lengths[i];
  }
  return points[points.length - 1];
}

function cubic(p0: number[], p1: number[], p2: number[], p3: number[], steps = 16): [number, number][] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const u = 1 - t;
    return [0, 1].map(k => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]) as [number, number];
  });
}

const cloud = (): Vec => {
  const u = Math.random() * 2 - 1;
  const theta = Math.random() * Math.PI * 2;
  const r = 2.2 + Math.random() * 1.6;
  const s = Math.sqrt(1 - u * u);
  return [r * s * Math.cos(theta), r * u, r * s * Math.sin(theta)];
};

const gear = (): Vec => {
  const teeth = 9, inner = 0.55, root = 1.45, tip = 2.0, depth = 0.24;
  const theta = Math.random() * Math.PI * 2;
  const outer = (theta * teeth / (Math.PI * 2)) % 1 < 0.45 ? tip : root;
  const face = () => (Math.random() < 0.5 ? -depth : depth);
  const p = Math.random();
  if (p < 0.3) return lean([Math.cos(theta) * outer, Math.sin(theta) * outer, face()]);
  if (p < 0.48) return lean([Math.cos(theta) * outer, Math.sin(theta) * outer, rand(-depth, depth)]);
  if (p < 0.68) {
    const k = Math.floor(Math.random() * teeth);
    const edge = ((k + (Math.random() < 0.5 ? 0 : 0.45)) / teeth) * Math.PI * 2;
    const r = rand(root, tip);
    return lean([Math.cos(edge) * r, Math.sin(edge) * r, Math.random() < 0.6 ? face() : rand(-depth, depth)]);
  }
  if (p < 0.84) return lean([Math.cos(theta) * inner, Math.sin(theta) * inner, Math.random() < 0.6 ? face() : rand(-depth, depth)]);
  const spoke = (Math.floor(Math.random() * 6) / 6) * Math.PI * 2 + rand(-0.06, 0.06);
  const r = rand(inner, root);
  return lean([Math.cos(spoke) * r, Math.sin(spoke) * r, rand(-depth, depth) * 0.6]);
};

const lattice = (): Vec => {
  const grid = [-1.35, -0.45, 0.45, 1.35];
  if (Math.random() < 0.22) {
    const j = () => (Math.random() - 0.5) * 0.08;
    return [pick(grid) + j(), pick(grid) + j(), pick(grid) + j()];
  }
  const t = rand(-1.35, 1.35);
  const axis = Math.floor(Math.random() * 3);
  return axis === 0 ? [t, pick(grid), pick(grid)] : axis === 1 ? [pick(grid), t, pick(grid)] : [pick(grid), pick(grid), t];
};

const helix = (): Vec => {
  const height = 4.2, radius = 0.95, turns = 2;
  const t = Math.random();
  const angle = t * Math.PI * 2 * turns;
  const y = (t - 0.5) * height;
  if (Math.random() < 0.7) {
    const phase = Math.random() < 0.5 ? 0 : Math.PI;
    const j = () => (Math.random() - 0.5) * 0.09;
    return [Math.cos(angle + phase) * radius + j(), y + j(), Math.sin(angle + phase) * radius + j()];
  }
  const rung = Math.round(t * 28) / 28;
  const ra = rung * Math.PI * 2 * turns;
  const k = rand(-1, 1);
  return [Math.cos(ra) * radius * k, (rung - 0.5) * height, Math.sin(ra) * radius * k];
};

/** Box edges (wireframe) with sparse faces. */
function boxPoint(w: number, h: number, d: number, cy = 0): Vec {
  const sx = w / 2, sy = h / 2, sz = d / 2;
  if (Math.random() < 0.82) {
    const axis = Math.floor(Math.random() * 3);
    const a = Math.random() < 0.5 ? -1 : 1, b = Math.random() < 0.5 ? -1 : 1;
    if (axis === 0) return [rand(-sx, sx), a * sy + cy, b * sz];
    if (axis === 1) return [a * sx, rand(-sy, sy) + cy, b * sz];
    return [a * sx, b * sy + cy, rand(-sz, sz)];
  }
  return [rand(-sx, sx), rand(-sy, sy) + cy, sz];
}

const lock = (): Vec => {
  const p = Math.random();
  let v: Vec;
  if (p < 0.55) v = boxPoint(2.3, 1.75, 0.7, -0.55);
  else if (p < 0.88) {
    // Shackle: a tube bent through 180°.
    const a = Math.random() * Math.PI;
    const tube = Math.random() * Math.PI * 2;
    const R = 0.72, r = 0.1;
    const legs = Math.random() < 0.35;
    const cx = Math.cos(a) * R, cy = 0.62 + Math.sin(a) * R;
    const leg = legs ? [Math.random() < 0.5 ? -R : R, rand(0.32, 0.62)] : [cx, cy];
    v = [leg[0] + Math.cos(tube) * r, leg[1] + Math.sin(tube) * r * (legs ? 0 : 1), Math.sin(tube) * r];
  } else {
    // Keyhole on the front face.
    const t = Math.random();
    v = t < 0.6 ? [Math.cos(t * 20) * 0.2, -0.38 + Math.sin(t * 20) * 0.2, 0.36] : [rand(-0.07, 0.07), rand(-0.95, -0.5), 0.36];
  }
  return lean(v, -0.25, 0.5);
}

const disk = (): Vec => {
  const p = Math.random();
  const tiltA = -1.05, tiltB = 0.25;
  if (p < 0.72) {
    const level = pick([-0.55, 0, 0.55]);
    const theta = Math.random() * Math.PI * 2;
    const q = Math.random();
    const r = q < 0.45 ? 1.85 : q < 0.6 ? 0.38 : pick([0.7, 1.0, 1.3, 1.6]) + rand(-0.01, 0.01);
    return lean([Math.cos(theta) * r, Math.sin(theta) * r, level], tiltA, tiltB);
  }
  if (p < 0.82) return lean([rand(-0.05, 0.05), rand(-0.05, 0.05), rand(-0.75, 0.75)], tiltA, tiltB);
  // Actuator arm sweeping over the top platter.
  const t = Math.random();
  return lean([2.15 - t * 1.45 + rand(-0.04, 0.04), -1.25 + t * 1.55 + rand(-0.04, 0.04), 0.66], tiltA, tiltB);
};

const SHIELD = (() => {
  const s = (x: number, y: number): [number, number] => [(x - 50) * 0.042, -(y - 50) * 0.042];
  return [s(50, 8), s(83, 21), s(83, 51), ...cubic([83, 51], [83, 71], [64, 85], [50, 92]).map(([x, y]) => s(x, y)), ...cubic([50, 92], [36, 85], [17, 71], [17, 51]).slice(1).map(([x, y]) => s(x, y)), s(17, 21), s(50, 8)];
})();
const CHECK: [number, number][] = [[-0.6, 0.05], [-0.15, -0.45], [0.7, 0.55]];

const shield = (): Vec => {
  const depth = 0.22;
  const p = Math.random();
  if (p < 0.7) {
    const [x, y] = alongPolyline(SHIELD);
    return lean([x, y, Math.random() < 0.65 ? (Math.random() < 0.5 ? -depth : depth) : rand(-depth, depth)], -0.15, 0.45);
  }
  const [x, y] = alongPolyline(CHECK);
  return lean([x + rand(-0.05, 0.05), y + rand(-0.05, 0.05), depth + rand(0, 0.12)], -0.15, 0.45);
};

const globe = (): Vec => {
  const R = 1.9;
  const p = Math.random();
  let lat: number, lon: number;
  if (p < 0.42) { lat = pick([-60, -30, 0, 30, 60]) * Math.PI / 180; lon = Math.random() * Math.PI * 2; }
  else if (p < 0.84) { lon = pick([0, 30, 60, 90, 120, 150]) * Math.PI / 180 + (Math.random() < 0.5 ? 0 : Math.PI); lat = rand(-Math.PI / 2, Math.PI / 2); }
  else { lat = Math.asin(rand(-1, 1)); lon = Math.random() * Math.PI * 2; }
  return lean([R * Math.cos(lat) * Math.cos(lon), R * Math.sin(lat), R * Math.cos(lat) * Math.sin(lon)], 0.3, 0.2);
};

const ring = (): Vec => {
  const R = 1.5, r = 0.46;
  const u = Math.random() < 0.3 ? pick([0, 0.5, 1, 1.5]) * Math.PI + rand(-0.03, 0.03) : Math.random() * Math.PI * 2;
  const v = Math.random() * Math.PI * 2;
  return lean([(R + r * Math.cos(v)) * Math.cos(u), (R + r * Math.cos(v)) * Math.sin(u), r * Math.sin(v)], -0.7, 0.3);
};

/** Lengths of the audit-log rows etched on the front face of the black box. */
const LOG_ROWS = [0.9, 0.62, 0.78, 0.45, 0.7, 0.55];

/** A sealed appliance: hard edges, a seam around the lid, a glowing core, and log rows on its face. */
const blackbox = (): Vec => {
  const S = 1.25;
  const p = Math.random();
  let v: Vec;
  if (p < 0.46) v = boxPoint(S * 2, S * 2, S * 2);
  else if (p < 0.56) {
    // Seam around the lid, slightly proud of the faces.
    const t = rand(-S, S), side = Math.floor(Math.random() * 4), y = S * 0.55, o = S + 0.02;
    v = side === 0 ? [t, y, o] : side === 1 ? [t, y, -o] : side === 2 ? [o, y, t] : [-o, y, t];
  } else if (p < 0.76) {
    // Core: a dense sphere glowing through the shell.
    const u = rand(-1, 1), th = Math.random() * Math.PI * 2, r = 0.5 * Math.cbrt(Math.random());
    const q = Math.sqrt(1 - u * u);
    v = [r * q * Math.cos(th), r * u - 0.15, r * q * Math.sin(th)];
  } else if (p < 0.94) {
    // Audit-log rows on the front face.
    const row = Math.floor(Math.random() * LOG_ROWS.length);
    const x0 = -S * 0.72;
    v = [x0 + Math.random() * LOG_ROWS[row] * S * 1.45, S * 0.25 - row * 0.21, S + 0.03];
  } else v = [rand(-S, S), rand(-S, S), pick([-S, S])];
  return lean(v, -0.32, 0.62);
};

const generators: Record<ShapeName, () => Vec> = { cloud, gear, lattice, helix, lock, disk, shield, globe, ring, blackbox };

export function generateShape(name: ShapeName, count: number) {
  const out = new Float32Array(count * 3);
  const gen = generators[name];
  for (let i = 0; i < count; i++) out.set(gen(), i * 3);
  return out;
}

export interface SampledImage { positions: Float32Array; luma: Float32Array }

/** Turn an image (e.g. a rasterised SVG logo) into a point cloud from its opaque pixels, extruded slightly in depth. */
export async function sampleImage(src: string, count: number, _mode: "mark" = "mark"): Promise<SampledImage> {
  const img = new Image();
  img.decoding = "async";
  img.src = src;
  await img.decode();
  const S = 200;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = S;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("2D canvas unavailable");
  ctx.drawImage(img, 0, 0, S, S);
  const { data } = ctx.getImageData(0, 0, S, S);

  const cumulative = new Float32Array(S * S);
  let total = 0;
  for (let k = 0; k < S * S; k++) cumulative[k] = total += data[k * 4 + 3] / 255;
  const positions = new Float32Array(count * 3);
  const luma = new Float32Array(count).fill(1);
  const scale = 3.6;
  for (let n = 0; n < count; n++) {
    const target = Math.random() * total;
    let lo = 0, hi = cumulative.length - 1;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (cumulative[mid] < target) lo = mid + 1; else hi = mid; }
    const u = ((lo % S) + Math.random()) / S, v = (Math.floor(lo / S) + Math.random()) / S;
    positions.set([(u - 0.5) * scale, -(v - 0.5) * scale, rand(-0.2, 0.2)], n * 3);
  }
  return { positions, luma };
}

/** Serialise an inline SVG (e.g. a ProductMark) into a white-stroked data URL for sampling. */
export function svgToDataUrl(svg: SVGSVGElement) {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("width", "400");
  clone.setAttribute("height", "400");
  clone.setAttribute("stroke", "#ffffff");
  clone.removeAttribute("class");
  clone.removeAttribute("style");
  const markup = new XMLSerializer().serializeToString(clone).replace(/currentColor/g, "#ffffff");
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
}
