import * as THREE from "three";

/** Reads the shared CSS colour tokens (from `scope`, so themed sections tint their scenes). */
export function readPalette(scope: Element = document.documentElement) {
  const css = getComputedStyle(scope);
  const color = (name: string) => new THREE.Color(`hsl(${css.getPropertyValue(name).trim().split(/\s+/).join(", ")})`);
  return { metal: color("--sculpture-metal"), lime: color("--primary"), coral: color("--accent"), light: color("--foreground") };
}

export type ScenePalette = ReturnType<typeof readPalette>;

/** Soft round sprite for point clouds (avoids square GL points). */
export function softPointTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.35, "rgba(255,255,255,0.65)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
  }
  return new THREE.CanvasTexture(canvas);
}
