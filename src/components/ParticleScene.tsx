import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { readPalette, type ScenePalette } from "@/lib/scenePalette";
import { generateShape, sampleImage, type ShapeName } from "@/lib/particleShapes";

export type ParticleColor = keyof ScenePalette;
export type ParticleForm =
  | ShapeName
  | { image: () => string | Promise<string>; mode: "mark" };

export interface ParticleSceneProps {
  /** 2–4 forms; the cloud morphs between consecutive forms as the target moves from 0 to forms.length - 1. */
  forms: ParticleForm[];
  colors: ParticleColor[];
  /** Morph target each frame. `since` = seconds since all forms were ready. */
  target: (since: number, canvas: HTMLCanvasElement) => number;
  /** Form shown (without animation) when paused / reduced motion. */
  resting: number;
  paused?: boolean;
  active?: boolean;
  count?: number;
  size?: number;
  /** Idle rotation speed (radians/second); 0 keeps the form facing the viewer with a gentle sway. */
  spin?: number;
  cameraZ?: number;
  offset?: [number, number];
}

const mobile = typeof window !== "undefined" && window.innerWidth < 800;

const vertexShader = /* glsl */ `
  attribute vec3 aF0;
  attribute vec3 aF1;
  attribute vec3 aF2;
  attribute vec3 aF3;
  attribute float aSeed;
  attribute float aLuma;
  uniform float uMorph;
  uniform float uMaxSeg;
  uniform float uTime;
  uniform float uSize;
  uniform float uLumaForm;
  uniform vec3 uColors[4];
  varying vec3 vColor;
  varying float vAlpha;

  vec3 formAt(float i) { return i < 0.5 ? aF0 : i < 1.5 ? aF1 : i < 2.5 ? aF2 : aF3; }
  vec3 colorAt(float i) { return i < 0.5 ? uColors[0] : i < 1.5 ? uColors[1] : i < 2.5 ? uColors[2] : uColors[3]; }

  void main() {
    float m = clamp(uMorph, 0.0, uMaxSeg);
    float seg = min(floor(m), uMaxSeg - 1.0);
    float f = smoothstep(0.0, 1.0, clamp((m - seg) * 1.7 - aSeed * 0.7, 0.0, 1.0));
    vec3 p = mix(formAt(seg), formAt(seg + 1.0), f);
    float burst = sin(f * 3.14159);
    p += normalize(p + vec3(0.001)) * burst * (0.25 + aSeed * 0.5);
    p += vec3(sin(uTime * 0.9 + aSeed * 40.0), cos(uTime * 0.7 + aSeed * 30.0), sin(uTime * 0.8 + aSeed * 20.0)) * 0.012;

    // Image forms carry per-particle brightness; blend it in only while that form is showing.
    float lumaWeight = (abs(seg - uLumaForm) < 0.5 ? 1.0 - f : 0.0) + (abs(seg + 1.0 - uLumaForm) < 0.5 ? f : 0.0);
    float bright = mix(1.0, aLuma, lumaWeight);
    vColor = mix(colorAt(seg), colorAt(seg + 1.0), f) * bright;
    vec3 spark = colorAt(seg + 1.0 < 1.5 ? 3.0 : 1.0);
    if (aSeed > 0.94) vColor = mix(vColor, spark, 0.6);
    vAlpha = (0.55 + aSeed * 0.45) * mix(1.0, 0.6 + aLuma * 0.5, lumaWeight);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = uSize * (0.55 + aSeed * 0.9) * (1.0 + burst * 0.6) / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float glow = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, glow * glow * vAlpha);
  }
`;

function Cloud({ forms, colors, target, resting, paused = false, count: requested, size = 22, spin = 0.16, offset = [0, 0] }: ParticleSceneProps) {
  const points = useRef<THREE.Points>(null);
  const current = useRef(paused ? resting : 0);
  const elapsed = useRef(0);
  const readyAt = useRef<number | null>(null);
  const { invalidate, gl } = useThree();
  const palette = useMemo(() => readPalette(gl.domElement), [gl]);
  const count = requested ?? (mobile ? 2600 : 5200);
  const [ready, setReady] = useState(false);

  const geometry = useMemo(() => {
    const buffer = new THREE.BufferGeometry();
    const fallback = generateShape("cloud", count);
    for (let i = 0; i < 4; i++) {
      const form = forms[Math.min(i, forms.length - 1)];
      const data = typeof form === "string" ? (form === "cloud" ? fallback.slice() : generateShape(form, count)) : fallback.slice();
      buffer.setAttribute(`aF${i}`, new THREE.BufferAttribute(data, 3));
    }
    buffer.setAttribute("position", buffer.getAttribute("aF0"));
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) seeds[i] = Math.random();
    buffer.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    buffer.setAttribute("aLuma", new THREE.BufferAttribute(new Float32Array(count).fill(1), 1));
    buffer.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 6);
    return buffer;
    // Forms are static per mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  const lumaForm = forms.findIndex(form => typeof form !== "string");

  const material = useMemo(() => new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uMorph: { value: current.current },
      uMaxSeg: { value: Math.max(1, forms.length - 1) },
      uTime: { value: 0 },
      uSize: { value: size * Math.min(window.devicePixelRatio, 2) },
      uLumaForm: { value: lumaForm },
      uColors: { value: [0, 1, 2, 3].map(i => palette[colors[Math.min(i, colors.length - 1)]]) },
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [palette]);

  useEffect(() => () => { geometry.dispose(); material.dispose(); }, [geometry, material]);

  // Resolve image-based forms (product marks) asynchronously.
  useEffect(() => {
    let cancelled = false;
    const pending = forms.map(async (form, i) => {
      if (typeof form === "string") return;
      const sampled = await sampleImage(await form.image(), count, form.mode);
      if (cancelled) return;
      (geometry.getAttribute(`aF${i}`) as THREE.BufferAttribute).set(sampled.positions);
      geometry.getAttribute(`aF${i}`).needsUpdate = true;
      if (i === forms.length - 1) for (let k = i + 1; k < 4; k++) { (geometry.getAttribute(`aF${k}`) as THREE.BufferAttribute).set(sampled.positions); geometry.getAttribute(`aF${k}`).needsUpdate = true; }
      (geometry.getAttribute("aLuma") as THREE.BufferAttribute).set(sampled.luma);
      geometry.getAttribute("aLuma").needsUpdate = true;
    });
    Promise.all(pending).then(() => { if (!cancelled) setReady(true); }, () => { if (!cancelled) setReady(true); });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geometry]);

  useEffect(() => {
    if (!ready) return;
    gl.domElement.parentElement?.setAttribute("data-scene-ready", "true");
    if (paused) {
      current.current = resting;
      material.uniforms.uMorph.value = resting;
    }
    invalidate();
  }, [ready, paused, resting, material, invalidate, gl]);

  useFrame((state, delta) => {
    if (paused || !points.current || !ready) return;
    const dt = Math.min(delta, 0.05);
    elapsed.current += dt;
    if (readyAt.current === null) readyAt.current = elapsed.current;
    current.current = THREE.MathUtils.damp(current.current, target(elapsed.current - readyAt.current, gl.domElement), 3.2, dt);
    material.uniforms.uMorph.value = current.current;
    material.uniforms.uTime.value = elapsed.current;
    const t = elapsed.current;
    points.current.rotation.y = spin ? t * spin + state.pointer.x * 0.35 : Math.sin(t * 0.35) * 0.18 + state.pointer.x * 0.4;
    points.current.rotation.x = THREE.MathUtils.damp(points.current.rotation.x, -state.pointer.y * 0.22 + (spin ? 0.12 : 0), 3, dt);
  });

  return <points ref={points} geometry={geometry} material={material} position={[offset[0], offset[1], 0]} />;
}

export default function ParticleScene(props: ParticleSceneProps) {
  const { paused = false, active = true, cameraZ = 7.4 } = props;
  return (
    <Canvas
      camera={{ position: [0, 0, cameraZ], fov: 45 }}
      dpr={[1, 1.7]}
      frameloop={paused || !active ? "demand" : "always"}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
    >
      <Cloud {...props} />
    </Canvas>
  );
}
