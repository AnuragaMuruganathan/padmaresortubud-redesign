import {
  Mesh, NoColorSpace, PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, TextureLoader,
  Vector2, Vector3, WebGLRenderer, LinearFilter, LinearMipmapLinearFilter, type Texture,
} from "three";

/**
 * Turns one photograph into a small three-dimensional set. A depth map pushes every pixel
 * out along its original camera ray, so from the resting position the photo is untouched and any
 * camera move produces true parallax. Green channel of the map marks the water.
 */
const NEAR = 1.7;
const FAR = 5.2;
const K = 0.9;

const vert = /* glsl */ `
uniform sampler2D uMap; uniform vec2 uFocus; uniform float uAspect;
varying vec2 vUv; varying float vDist; varying float vDepth;
void main(){
  vUv = uv;
  float d = texture2D(uMap, uv).r;
  float dist = 1.0 / mix(${(1 / FAR).toFixed(5)}, ${(1 / NEAR).toFixed(5)}, d);
  vDist = dist; vDepth = d;
  vec2 ray = (uv - uFocus) * vec2(uAspect, 1.0) * ${K.toFixed(2)};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(ray * dist, -dist, 1.0);
}`;

const frag = /* glsl */ `
precision highp float;
uniform sampler2D uPhoto; uniform sampler2D uMap; uniform float uTime; uniform float uMist; uniform float uWater;
uniform float uAspect; uniform vec3 uRings[4];
varying vec2 vUv; varying float vDist; varying float vDepth;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float a = .5, s = 0.; for(int i=0;i<4;i++){ s += a*noise(p); p = p*2.03 + 11.7; a *= .5; } return s; }
float swell(vec2 p){ return noise(p + uTime*vec2(.35,.22))*.6 + noise(p*2.1 - uTime*vec2(.28,-.4))*.4; }
void main(){
  vec2 uv = vUv;
  float m = texture2D(uMap, vUv).g * uWater;
  float glint = 0.0;
  if (m > 0.01) {
    vec2 p = vec2(vUv.x * uAspect, vUv.y * 2.6) * vDist * 13.0;
    float e = .12;
    float h = swell(p);
    vec2 g = vec2(swell(p + vec2(e,0.)) - h, swell(p + vec2(0.,e)) - h) / e;
    for (int i = 0; i < 4; i++) {
      float age = uTime - uRings[i].z;
      if (age > 0.0 && age < 3.2) {
        vec2 q = (vUv - uRings[i].xy) * vec2(uAspect, 2.4);
        float r = length(q);
        float w = sin(r * 190.0 - age * 13.0) * exp(-pow((r - age * .065) * 42.0, 2.0)) * (1.0 - age / 3.2);
        g += normalize(q + 1e-5) * w * 2.2;
      }
    }
    uv += g * m * vec2(.0042, .0026) / (vDist * .42);
    glint = smoothstep(.62, 1.25, g.x * .55 + g.y * .85) * m * .34;
  }
  vec3 c = texture2D(uPhoto, uv).rgb;
  c += glint * vec3(1.0, .97, .88);
  if (uMist > 0.0) {
    float far = 1.0 - smoothstep(.12, .5, vDepth);
    float f = fbm(vec2(vUv.x * 3.2 - uTime * .028, vUv.y * 5.0 + uTime * .012));
    float a = smoothstep(.36, .78, f) * far * smoothstep(1.0, .72, vUv.y) * uMist;
    c = mix(c, vec3(.95, .94, .87), a);
  }
  gl_FragColor = vec4(c, 1.0);
}`;

export type ReliefOptions = {
  photo: string;
  map: string;
  mist: number;
  water: number;
  focus: [number, number];
  still: boolean;
  onReady: () => void;
};

export type ReliefHandle = {
  /** 0 is the photographer's position; larger values fly into the picture. */
  dolly: { value: number; x: number };
  render: () => void;
  setActive: (on: boolean) => void;
  dispose: () => void;
};

export async function createRelief(canvas: HTMLCanvasElement, o: ReliefOptions): Promise<ReliefHandle> {
  const loader = new TextureLoader();
  const [photo, map] = await Promise.all([loader.loadAsync(o.photo), loader.loadAsync(o.map)]);
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  for (const t of [photo, map] as Texture[]) {
    t.colorSpace = NoColorSpace;
    t.magFilter = LinearFilter;
  }
  photo.minFilter = LinearMipmapLinearFilter;
  photo.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  map.minFilter = LinearFilter;
  map.generateMipmaps = false;

  const image = photo.image as HTMLImageElement;
  const imgAspect = image.width / image.height;
  const small = window.innerWidth < 768;
  const uniforms = {
    uPhoto: { value: photo }, uMap: { value: map }, uTime: { value: 0 }, uMist: { value: o.mist },
    uWater: { value: o.water }, uAspect: { value: imgAspect }, uFocus: { value: new Vector2(...o.focus) },
    uRings: { value: [0, 1, 2, 3].map(() => new Vector3(0, 0, -10)) },
  };
  const geometry = new PlaneGeometry(1, 1, small ? 150 : 260, small ? 100 : 174);
  const material = new ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms });
  const mesh = new Mesh(geometry, material);
  mesh.frustumCulled = false;
  const scene = new Scene();
  scene.add(mesh);
  const camera = new PerspectiveCamera(50, 1, 0.05, 20);
  renderer.outputColorSpace = "srgb-linear";

  const dolly = { value: 0, x: 0 };
  const aim = { x: 0, y: 0 };
  const look = { x: 0, y: 0 };
  const view = { w: 1, h: 1, vw: 1, vh: 1 };
  const ZOOM = 1.09;

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.6));
    renderer.setSize(w, h, false);
    const a = w / h;
    // Object-fit: cover, expressed as a field of view.
    const visible = (a > imgAspect ? imgAspect / a : 1) / ZOOM;
    camera.fov = (2 * Math.atan((K * visible) / 2) * 180) / Math.PI;
    camera.aspect = a;
    camera.updateProjectionMatrix();
    const halfV = visible / 2;
    const halfH = (visible * a) / imgAspect / 2;
    const edge = 0.035;
    uniforms.uFocus.value.set(
      Math.min(Math.max(o.focus[0], halfH + edge), 1 - halfH - edge) || 0.5,
      Math.min(Math.max(o.focus[1], halfV + edge), 1 - halfV - edge) || 0.5,
    );
    view.w = w; view.h = h; view.vw = halfH * 2; view.vh = halfV * 2;
  };

  const draw = () => {
    camera.position.set(look.x * 0.085 + dolly.x, look.y * 0.04, -dolly.value);
    renderer.render(scene, camera);
  };

  let raf = 0;
  let active = false;
  let last = 0;
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    uniforms.uTime.value += dt;
    look.x += (aim.x - look.x) * 0.045;
    look.y += (aim.y - look.y) * 0.045;
    draw();
  };

  let ring = 0;
  let lastRing = 0;
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    if (e.pointerType === "mouse") {
      aim.x = nx * 2 - 1;
      aim.y = 1 - ny * 2;
    }
    const now = performance.now();
    if (o.water && now - lastRing > 260) {
      lastRing = now;
      const depthZoom = 1 + dolly.value * -0.28;
      uniforms.uRings.value[ring].set(
        uniforms.uFocus.value.x + (nx - 0.5) * view.vw * depthZoom,
        uniforms.uFocus.value.y + (0.5 - ny) * view.vh * depthZoom,
        uniforms.uTime.value,
      );
      ring = (ring + 1) % 4;
    }
  };

  const ro = new ResizeObserver(() => { resize(); draw(); });
  ro.observe(canvas);
  const host = canvas.parentElement ?? canvas;
  if (!o.still) host.addEventListener("pointermove", onMove, { passive: true });
  resize();
  draw();
  o.onReady();

  return {
    dolly,
    render: () => { if (!active) draw(); },
    setActive(on) {
      if (o.still || on === active) return;
      active = on;
      cancelAnimationFrame(raf);
      if (on) { last = performance.now(); raf = requestAnimationFrame(tick); }
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      geometry.dispose(); material.dispose(); photo.dispose(); map.dispose(); renderer.dispose();
    },
  };
}
