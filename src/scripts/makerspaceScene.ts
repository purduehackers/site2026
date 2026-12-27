/**
 * Layout-pass model of the HIVE makerspace (BHEE 280N): a clay blockout with
 * bevels, contact shadows and a wire overlay, like a WIP viewport. Placed
 * from the one public photo of the room (src/assets/sites/hive-hero.webp)
 * and the equipment list on makerspace.purduehackers.com. Real-world sizes in
 * metres, positions by eye: x runs left to right, z toward the viewer, y up.
 * Back wall at z = -2.8, left wall at x = -3.2, window wall at x = 3.2. The
 * door is a guess (it is behind the photographer).
 *
 * Each area is a pickable group. Clicking one calls `onPick(id)`; `select(id)`
 * highlights it from outside (the page's buttons). Renders on demand only.
 */
import {
  Box3,
  BoxGeometry,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  EdgesGeometry,
  GridHelper,
  Group,
  HemisphereLight,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  PCFSoftShadowMap,
  PerspectiveCamera,
  Raycaster,
  Scene,
  TorusGeometry,
  Uniform,
  HalfFloatType,
  Material,
  ShaderMaterial,
  NearestFilter,
  Texture,
  WebGLRenderTarget,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  Effect,
  EffectAttribute,
  EffectComposer,
  EffectPass,
  RenderPass,
} from 'postprocessing';

const PIXEL = 2; // CSS px per pixel block in the middle of the frame
const EDGE = 0.1; // frost blur radius, as a share of the frame's short side
const CLEAR = 0.6; // falloff starts this far out (0 centre, 1 frame edge)
const NUDGE = 0.06; // shift the room right by this share of the stage width
const NUDGE_DOWN = 0.05; // and down by this share of its height
const LINE = 3.5; // CSS px: black outline hugging each clickable thing
const RING = 5; // CSS px: thicker white (yellow when picked) ring outside it
const BOIL_FPS = 6; // the outlines' hand-drawn jitter, frames per second
const LAYER_MASK = 1; // render layer of the opaque meshes in the outline mask

/**
 * Pixel shader for the whole frame: shading is dithered, and toward the
 * canvas edges a long rounded falloff turns into frosted glass (blocks ×2,
 * each a blurred average, slightly greyed) that fades into black, so the
 * scene has no hard crop line. Clickable things get a hand-drawn outline from a mask: a black line hugging them and
 * a thicker white ring outside, both jittering per block a few times a second.
 */
function pixelGlassEffect(mask: Texture) {
  return new Effect(
    'PixelGlass',
    /* glsl */ `
    uniform float uPixel;
    uniform float uBand;
    uniform float uClear;
    uniform sampler2D uMask; // r: item id / 8 (0: not clickable), g: hovered or picked, b: depth / 20
    uniform float uTick;
    uniform float uLine;
    uniform float uRing;
    uniform vec3 uRingHi;

    float bayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
    float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

    vec3 tap(vec2 p) { return texture2D(inputBuffer, p / resolution).rgb; }
    vec3 mask(vec2 p) { return texture2D(uMask, p / resolution).rgb; }
    // does an item at n sit in front of what is at h? Only then does its
    // outline draw here: over the floor, walls and items behind it, never
    // over its own body or over anything that stands in front of it
    bool inFront(vec3 n, vec3 h) {
      return n.r > 0.01 && abs(n.r - h.r) > 0.01 && n.b < h.b - 0.002;
    }

    void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
      vec2 px = uv * resolution;
      // rounded-rectangle distance (superellipse), so the falloff is long
      // and soft instead of a box: 0 in the clear middle, 1 at the frame edge
      vec2 e = abs(uv * 2.0 - 1.0);
      float r = pow(pow(e.x, 3.0) + pow(e.y, 3.0), 1.0 / 3.0);
      float t = smoothstep(uClear, 1.0, r);

      // blocks double inside the blur band, so the glass reads a bit pixelated
      float cell = uPixel * (t > 0.2 ? 2.0 : 1.0);
      vec2 id = floor(px / cell);
      vec2 c = (id + 0.5) * cell;

      // box-filter the block so thin wire lines survive the pixelation
      float q = cell * 0.25;
      vec3 col = (tap(c + vec2(-q, -q)) + tap(c + vec2(q, -q)) +
                  tap(c + vec2(-q, q)) + tap(c + vec2(q, q))) * 0.25;

      // hand-drawn outline: black hugging line, thicker white ring outside.
      // The sample point wobbles per block per tick, so the line boils.
      vec2 mp = c + (vec2(hash(id + uTick), hash(id.yx - uTick)) - 0.5) * uPixel * 0.8;
      vec3 here = mask(mp);
      float near = 0.0;
      float ring = 0.0;
      float hi = 0.0;
      for (int i = 0; i < 8; i++) {
        float a = float(i) * 0.7853982;
        vec2 dir = vec2(cos(a), sin(a));
        if (inFront(mask(mp + dir * uLine), here)) near = 1.0;
        vec3 r1 = mask(mp + dir * (uLine + uRing * 0.5));
        vec3 r2 = mask(mp + dir * (uLine + uRing));
        if (inFront(r1, here)) { ring = 1.0; hi = max(hi, r1.g); }
        if (inFront(r2, here)) { ring = 1.0; hi = max(hi, r2.g); }
      }
      if (near > 0.5) col = vec3(0.0);
      else if (ring > 0.5) col = hi > 0.5 ? uRingHi : vec3(1.0);

      // frosted glass: two rings of taps, wider and stronger toward the edge
      if (t > 0.0) {
        float r = t * uBand * 0.3;
        vec3 frost = vec3(0.0);
        for (int i = 0; i < 8; i++) {
          float a = float(i) * 0.7853982;
          vec2 dir = vec2(cos(a), sin(a));
          frost += tap(c + dir * r) + tap(c + dir.yx * vec2(-1.0, 1.0) * r * 0.5);
        }
        col = mix(col, frost / 16.0, smoothstep(0.0, 0.45, t));
        // glass: a touch brighter and greyer, never lifting the black around it
        col = mix(col, vec3(dot(col, vec3(0.333))) * 1.15, t * 0.4);
      }

      // dithered shading: brightness snaps to four levels through a 4x4 Bayer
      // matrix on the block grid; hue is kept so the selection stays yellow.
      // The glass band stays smooth.
      float lum = dot(col, vec3(0.299, 0.587, 0.114));
      float lv = clamp(floor(lum * 3.0 + bayer4(id)) / 3.0, 0.0, 1.0);
      vec3 dith = lum > 0.001 ? min(col * (lv / lum), vec3(1.0)) : vec3(0.0);
      col = mix(dith, col, smoothstep(0.0, 0.5, t));

      // the glass fades smoothly into the black page: no crop line
      col *= 1.0 - smoothstep(0.35, 1.0, t);

      outputColor = vec4(col, 1.0);
    }
    `,
    {
      attributes: EffectAttribute.CONVOLUTION,
      uniforms: new Map<string, Uniform>([
        ['uPixel', new Uniform(PIXEL)],
        ['uBand', new Uniform(120)],
        ['uClear', new Uniform(CLEAR)],

        ['uMask', new Uniform(mask)],
        ['uTick', new Uniform(0)],
        ['uLine', new Uniform(LINE)],
        ['uRing', new Uniform(RING)],
        ['uRingHi', new Uniform(new Color(0xffe14d))],
      ]),
    }
  );
}

export type ItemId =
  | 'printers'
  | 'electronics'
  | 'workbench'
  | 'lockers'
  | 'table'
  | 'door';

type V3 = [number, number, number];

const WIRE = new Color(0x141414);
const YELLOW = new Color(0xffee00);
const SELECT = 0xffe14d;

// Material slots. The layout pass is all white: form reads from the dithered
// shading in the post shader. Give a slot its own value to tint it later.
const WHITE = 0xffffff;
const C = {
  clay: WHITE,
  floor: WHITE,
  wall: WHITE,
  wood: WHITE,
  dark: WHITE,
  metal: WHITE,
  white: WHITE,
  glass: WHITE,
  screen: WHITE,
  orange: WHITE,
  red: WHITE,
  blue: WHITE,
  teal: WHITE,
  green: WHITE,
  yellow: WHITE,
  pink: WHITE,
  cardboard: WHITE,
  led: WHITE,
};

export function initMakerspaceScene(
  canvas: HTMLCanvasElement,
  onPick: (id: ItemId | null) => void,
  // where the picked area's top centre is on the canvas (CSS px), each frame
  onAnchor: (x: number, y: number) => void = () => {}
) {
  let renderer: WebGLRenderer;
  try {
    // opaque black like the page, so the edge can dissolve into it
    renderer = new WebGLRenderer({ canvas });
    renderer.setClearColor(0x000000, 1);
  } catch {
    return null; // no WebGL: the page's buttons still work
  }
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;

  const scene = new Scene();
  scene.add(new HemisphereLight(0xffffff, 0x555555, 1.35));
  const sun = new DirectionalLight(0xffffff, 2.3);
  sun.position.set(2.5, 6, 3.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, {
    left: -5,
    right: 5,
    top: 5,
    bottom: -5,
    near: 1,
    far: 20,
  });
  sun.shadow.normalBias = 0.02;
  scene.add(sun);

  // ── Building blocks ──
  type Item = {
    group: Group;
    edges: LineBasicMaterial;
    mats: MeshStandardMaterial[];
    maskMat: ShaderMaterial;
    anchor: Vector3;
  };
  const items = new Map<ItemId, Item>();
  /** Outline-mask material: item id, highlight, and linear view depth. */
  const maskMaterial = (id: number) =>
    new ShaderMaterial({
      uniforms: { uId: { value: id / 8 }, uHi: { value: 0 } },
      vertexShader: `
        varying float vDepth;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vDepth = -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform float uId;
        uniform float uHi;
        varying float vDepth;
        void main() { gl_FragColor = vec4(uId, uHi, vDepth / 20.0, 1.0); }`,
    });
  const wire = (opacity: number) =>
    new LineBasicMaterial({ color: WIRE, transparent: true, opacity });
  const shellEdges = wire(0.18);
  let into: Object3D = scene;
  let edges = shellEdges;
  let mats: MeshStandardMaterial[] = [];

  /** Adds `geometry` centred at `pos` to the current group, wire-outlined. */
  function add(geometry: BufferGeometry, pos: V3, color: number, opacity = 1) {
    const mat = new MeshStandardMaterial({
      color,
      roughness: 0.85,
      transparent: opacity < 1,
      opacity,
    });
    mat.userData.base = color;
    mats.push(mat);
    const mesh = new Mesh(geometry, mat);
    mesh.position.set(...pos);
    mesh.castShadow = opacity === 1;
    mesh.receiveShadow = true;
    mesh.add(new LineSegments(new EdgesGeometry(geometry, 40), edges));
    into.add(mesh);
    return mesh;
  }
  /** A bevelled box of size [w, h, d] resting on y = bottom, centred on x, z. */
  function box([w, h, d]: V3, [x, bottom, z]: V3, color: number, opacity = 1) {
    const r = Math.min(0.012, Math.min(w, h, d) * 0.25);
    const g =
      r < 0.002
        ? new BoxGeometry(w, h, d)
        : new RoundedBoxGeometry(w, h, d, 2, r);
    return add(g, [x, bottom + h / 2, z], color, opacity);
  }
  /** An upright cylinder resting on y = bottom. */
  const cyl = (
    r: number,
    h: number,
    [x, bottom, z]: V3,
    color: number,
    seg = 20
  ) => add(new CylinderGeometry(r, r, h, seg), [x, bottom + h / 2, z], color);

  /** Build in local coordinates inside a group placed at `pos`, turned by `yaw`. */
  function sub(pos: V3, yaw: number, build: () => void) {
    const g = new Group();
    g.position.set(...pos);
    g.rotation.y = yaw;
    const parent = into;
    parent.add(g);
    into = g;
    build();
    into = parent;
    return g;
  }

  /** Everything built inside `build` belongs to one pickable area. */
  function item(id: ItemId, build: () => void) {
    const group = new Group();
    group.userData.item = id;
    scene.add(group);
    const it: Item = {
      group,
      edges: wire(0.32),
      mats: [],
      maskMat: maskMaterial(items.size + 1),
      anchor: new Vector3(),
    };
    [into, edges, mats] = [group, it.edges, it.mats];
    build();
    [into, edges, mats] = [scene, shellEdges, []];
    group.traverse((o) => {
      if (!(o as Mesh).isMesh) return;
      o.layers.enable(LAYER_MASK);
      o.userData.maskMat = it.maskMat;
    });
    const bounds = new Box3().setFromObject(group);
    bounds.getCenter(it.anchor).y = bounds.max.y;
    items.set(id, it);
  }

  /** Four square legs inset from the corners of a w × d footprint. */
  function legs(
    w: number,
    d: number,
    h: number,
    size: number,
    inset: number,
    color: number
  ) {
    for (const sx of [-1, 1])
      for (const sz of [-1, 1])
        box(
          [size, h, size],
          [sx * (w / 2 - inset), 0, sz * (d / 2 - inset)],
          color
        );
  }

  /** A filament spool lying on its side, axis along x. */
  function spool(pos: V3, color: number) {
    sub(pos, 0, () => {
      for (const dx of [-0.032, 0.032])
        add(
          new CylinderGeometry(0.1, 0.1, 0.006, 28),
          [dx, 0.1, 0],
          C.dark
        ).rotation.z = Math.PI / 2;
      add(
        new CylinderGeometry(0.085, 0.085, 0.058, 28),
        [0, 0.1, 0],
        color
      ).rotation.z = Math.PI / 2;
    });
  }

  // ── Viewport ground grid, past the room ──
  const ground = new GridHelper(24, 48, 0x2a2a2a, 0x1c1c1c);
  ground.position.y = -0.06;
  scene.add(ground);

  // ── Shell: slab, back and left walls with cove base, glazed right wall ──
  box([6.4, 0.06, 5.6], [0, -0.06, 0], C.floor);
  const tiles = new GridHelper(6.4, 16, 0xcfcfcf, 0xcfcfcf);
  tiles.scale.z = 5.6 / 6.4;
  tiles.position.y = 0.002;
  scene.add(tiles);
  box([6.64, 2.7, 0.12], [0, 0, -2.86], C.wall);
  box([0.12, 2.7, 5.6], [-3.26, 0, 0], C.wall);
  box([6.4, 0.1, 0.012], [0, 0, -2.794], C.dark); // cove base
  box([0.012, 0.1, 5.6], [-3.194, 0, 0], C.dark);
  for (const [x, w] of [
    [-2.05, 0.07],
    [-1.8, 0.07],
    [-1.55, 0.12],
    [-0.35, 0.07],
    [0.4, 0.12],
  ] as const)
    box([w, 0.115, 0.01], [x, 1.1, -2.795], C.white); // outlet / data plates
  // glazing: mullions, rails, panes, LED strip along the sill line
  for (let i = 0; i <= 5; i++)
    box([0.05, 2.7, 0.05], [3.22, 0, -2.8 + i * 1.12], C.metal);
  for (const y of [0, 0.88, 2.65])
    box([0.05, 0.05, 5.6], [3.22, y, 0], C.metal);
  box([0.01, 2.6, 5.6], [3.22, 0.05, 0], C.glass, 0.14);
  const led = box([0.02, 0.02, 5.5], [3.19, 0.9, 0], C.led);
  (led.material as MeshStandardMaterial).emissive.set(C.led);
  // a cardboard box with a flap open in the far-left corner
  sub([-2.9, 0, -1.3], 0.15, () => {
    box([0.5, 0.38, 0.42], [0, 0, 0], C.cardboard);
    box([0.5, 0.005, 0.2], [0, 0.38, -0.31], C.cardboard).rotation.x = -0.5;
  });

  // ── Electronics bench: back wall, left ──
  item('electronics', () => {
    const b = { w: 2.2, d: 0.7, top: 0.9 };
    const t = b.top;
    sub([-2.0, 0, -2.43], 0, () => {
      box([b.w, 0.04, b.d], [0, t - 0.04, 0], C.wood); // butcher-block top
      legs(b.w, b.d, t - 0.04, 0.045, 0.06, C.dark);
      for (const sz of [-1, 1]) {
        box(
          [b.w - 0.12, 0.06, 0.025],
          [0, t - 0.1, sz * (b.d / 2 - 0.06)],
          C.dark
        ); // aprons
      }
      for (const sx of [-1, 1]) {
        box(
          [0.025, 0.06, b.d - 0.12],
          [sx * (b.w / 2 - 0.06), t - 0.1, 0],
          C.dark
        );
        box(
          [0.025, 0.04, b.d - 0.12],
          [sx * (b.w / 2 - 0.06), 0.14, 0],
          C.dark
        ); // stretchers
      }
      box([b.w - 0.12, 0.04, 0.025], [0, 0.14, -(b.d / 2 - 0.06)], C.dark);
    });
    // parts drawers: carcass with a grid of drawer fronts, a bag on top
    sub([-2.75, t, -2.6], 0.05, () => {
      box([0.5, 0.4, 0.24], [0, 0, 0], C.white);
      for (let r = 0; r < 5; r++)
        for (let c = 0; c < 5; c++)
          box(
            [0.085, 0.065, 0.012],
            [-0.2 + c * 0.1, 0.02 + r * 0.075, 0.12],
            C.clay
          );
      box([0.34, 0.11, 0.16], [0.02, 0.4, 0], C.dark);
    });
    // soldering station + iron in its holder
    sub([-1.95, t, -2.55], -0.1, () => {
      box([0.18, 0.1, 0.15], [0, 0, 0], C.dark);
      box([0.12, 0.04, 0.012], [0, 0.04, 0.076], C.screen);
      cyl(0.03, 0.05, [0.16, 0, 0.02], C.metal);
      add(
        new CylinderGeometry(0.009, 0.006, 0.19, 10),
        [0.16, 0.1, 0.02],
        C.yellow
      ).rotation.x = 0.5;
    });
    sub([-1.62, t, -2.25], 0.3, () =>
      box([0.19, 0.016, 0.02], [0, 0, 0], C.dark)
    ); // Pinecil
    // hot-air station with its wand
    sub([-1.35, t, -2.6], 0, () => {
      box([0.22, 0.15, 0.2], [0, 0, 0], C.clay);
      box([0.1, 0.04, 0.012], [-0.04, 0.08, 0.1], C.screen);
      add(
        new CylinderGeometry(0.018, 0.018, 0.2, 12),
        [0.06, 0.03, 0.2],
        C.dark
      ).rotation.x = Math.PI / 2;
    });
    // multimeter, crimpers, strippers, wire spools, breadboards, MCUs
    sub([-2.25, t, -2.45], 0.2, () => {
      box([0.09, 0.025, 0.17], [0, 0, 0], C.yellow);
      box([0.06, 0.004, 0.05], [0, 0.025, -0.04], C.screen);
    });
    sub([-2.15, t, -2.2], -0.4, () =>
      box([0.17, 0.02, 0.05], [0, 0, 0], C.red)
    );
    sub([-1.98, t, -2.18], 0.25, () =>
      box([0.15, 0.02, 0.045], [0, 0, 0], C.blue)
    );
    for (const [i, color] of [C.red, C.dark, C.yellow].entries())
      cyl(0.045, 0.05, [-0.98 + i * 0.11, t, -2.64], color);
    sub([-1.05, t, -2.32], 0.08, () => {
      box([0.28, 0.012, 0.17], [0, 0, 0], C.white);
      box([0.07, 0.01, 0.05], [-0.07, 0.012, 0.02], C.green);
      box([0.05, 0.01, 0.025], [0.06, 0.012, -0.03], C.teal);
    });
    // two stacking chairs pulled out from the bench
    const chair = (pos: V3, yaw: number, seat: number) =>
      sub(pos, yaw, () => {
        for (const sx of [-1, 1])
          for (const sz of [-1, 1])
            cyl(0.011, 0.45, [sx * 0.19, 0, sz * 0.18], C.metal, 8);
        box([0.46, 0.04, 0.44], [0, 0.45, 0], seat);
        for (const sx of [-1, 1])
          cyl(0.011, 0.32, [sx * 0.19, 0.49, 0.2], C.metal, 8);
        box([0.44, 0.24, 0.025], [0, 0.6, 0.215], C.white).rotation.x = -0.12;
      });
    chair([-2.45, 0, -1.8], 0.25, C.white);
    chair([-1.4, 0, -1.9], -0.15, C.teal);
  });

  // ── Printer shelf: boltless steel rack against the back wall ──
  item('printers', () => {
    const s = { x: 0.9, w: 1.9, d: 0.6, z: -2.48 };
    const levels = [0.2, 1.0, 1.85];
    sub([s.x, 0, s.z], 0, () => {
      for (const sx of [-1, 1])
        for (const sz of [-1, 1]) {
          const [x, z] = [sx * (s.w / 2), sz * (s.d / 2)];
          // L-angle uprights with foot plates
          box([0.05, 1.95, 0.012], [x, 0, z + sz * 0.019], C.dark);
          box([0.012, 1.95, 0.05], [x + sx * 0.019, 0, z], C.dark);
          box([0.07, 0.006, 0.07], [x, 0, z], C.metal);
        }
      for (const y of levels) {
        for (const sz of [-1, 1])
          box([s.w, 0.05, 0.03], [0, y - 0.05, sz * (s.d / 2)], C.dark); // step beams
        box([s.w - 0.02, 0.018, s.d - 0.02], [0, y - 0.018, 0], C.wood); // particle board
      }
    });
    const [low, mid, top] = levels;
    const z = s.z;

    /** Open-frame bed slinger, optionally with a spool on its top bar. */
    const openFrame = (x: number, bottom: number, withSpool = false) =>
      sub([x, bottom, z], 0, () => {
        box([0.44, 0.055, 0.42], [0, 0, 0], C.dark); // extrusion base
        box([0.26, 0.012, 0.26], [0, 0.07, 0.02], C.metal); // bed
        box([0.26, 0.004, 0.26], [0, 0.082, 0.02], C.clay); // build sheet
        for (const sx of [-1, 1])
          box([0.04, 0.48, 0.02], [sx * 0.2, 0.055, -0.1], C.dark);
        box([0.44, 0.04, 0.02], [0, 0.535, -0.1], C.dark);
        box([0.4, 0.03, 0.03], [0, 0.28, -0.08], C.dark); // x gantry
        box([0.07, 0.08, 0.06], [0.05, 0.25, -0.05], C.dark); // hotend
        box([0.1, 0.06, 0.03], [0.14, 0.0, 0.215], C.dark); // control box
        box([0.07, 0.035, 0.004], [0.14, 0.015, 0.231], C.screen);
        if (withSpool) spool([0, 0.555, -0.1], C.white);
      });

    // bottom: Bambu Lab H2D Pro (big enclosed box, glass door, screen top left)
    sub([0.35, low, z], 0, () => {
      for (const sx of [-1, 1])
        for (const sz of [-1, 1])
          cyl(0.015, 0.012, [sx * 0.22, 0, sz * 0.22], C.dark, 10);
      add(
        new RoundedBoxGeometry(0.49, 0.52, 0.5, 3, 0.03),
        [0, 0.272, 0],
        C.dark
      );
      box([0.39, 0.37, 0.012], [0.02, 0.06, 0.25], C.glass, 0.7);
      box([0.1, 0.06, 0.012], [-0.15, 0.44, 0.25], C.screen);
      box([0.02, 0.28, 0.025], [0.225, 0.1, 0.26], C.metal); // door handle
      box([0.4, 0.008, 0.38], [0, 0.532, 0], C.glass, 0.7); // lid
    });
    openFrame(1.45, low);
    // three spools waiting on the bottom board
    for (const [i, color] of [C.white, C.red, C.dark].entries())
      spool([0.72 + i * 0.09, low, z + 0.05 - i * 0.04], color);
    // middle: AMS (lid, four spools inside), AMS HT, Prusa CORE One, open frame
    sub([0.15, mid, z], 0, () => {
      box([0.37, 0.22, 0.28], [0, 0, 0], C.dark);
      box([0.35, 0.02, 0.26], [0, 0.22, 0], C.glass, 0.6);
      for (let i = 0; i < 4; i++)
        add(
          new CylinderGeometry(0.075, 0.075, 0.06, 20),
          [-0.12 + i * 0.08, 0.15, 0],
          [C.white, C.orange, C.blue, C.clay][i]
        ).rotation.z = Math.PI / 2;
    });
    sub([0.48, mid, z], 0, () => {
      box([0.2, 0.24, 0.28], [0, 0, 0], C.dark);
      box([0.18, 0.12, 0.012], [0, 0.08, 0.14], C.glass, 0.6);
    });
    sub([0.97, mid, z], 0, () => {
      add(
        new RoundedBoxGeometry(0.42, 0.5, 0.42, 3, 0.02),
        [0, 0.25, 0],
        C.dark
      );
      for (const sx of [-1, 1])
        box([0.025, 0.48, 0.4], [sx * 0.205, 0.01, 0], C.orange);
      box([0.32, 0.34, 0.012], [0, 0.11, 0.21], C.glass, 0.7);
      box([0.025, 0.2, 0.025], [0.14, 0.18, 0.225], C.orange); // handle
      box([0.1, 0.055, 0.012], [0, 0.03, 0.212], C.screen);
    });
    openFrame(1.55, mid, true);
    // top: the plush log
    sub([1.35, top, z], 0.1, () => {
      add(
        new CylinderGeometry(0.075, 0.075, 0.28, 20),
        [0, 0.075, 0],
        C.orange
      ).rotation.z = Math.PI / 2;
      add(
        new CylinderGeometry(0.03, 0.04, 0.07, 12),
        [0.03, 0.17, 0.02],
        C.red
      );
    });
  });

  // ── Workbench: butcher block on a black base cabinet, along the window ──
  item('workbench', () => {
    const w = { x: 2.35, w: 0.8, len: 2.4, z: 0.9, h: 0.87 };
    const t = w.h;
    sub([w.x, 0, w.z], 0, () => {
      box([w.w - 0.06, 0.08, w.len - 0.06], [0.03, 0, 0], C.dark); // toe kick
      box([w.w, 0.74, w.len], [0, 0.08, 0], C.dark); // carcass
      // drawer bank on the room-facing side: 2 columns × 3 rows, bar pulls
      for (const zc of [-0.55, 0.55])
        for (let r = 0; r < 3; r++) {
          box(
            [0.014, 0.21, 1.08],
            [-w.w / 2 - 0.007, 0.11 + r * 0.235, zc],
            C.dark
          );
          box(
            [0.025, 0.018, 0.22],
            [-w.w / 2 - 0.02, 0.27 + r * 0.235, zc],
            C.metal
          );
        }
      box([w.w + 0.08, 0.05, w.len + 0.08], [0, 0.82, 0], C.wood); // top
    });
    // sorting tray with compartments
    sub([2.25, t, 1.3], -0.2, () => {
      box([0.36, 0.012, 0.26], [0, 0, 0], C.red);
      for (const dx of [-0.18, -0.06, 0.06, 0.18])
        box([0.008, 0.04, 0.26], [dx, 0, 0], C.red);
      for (const dz of [-0.13, 0, 0.13])
        box([0.36, 0.04, 0.008], [0, 0, dz], C.red);
    });
    sub([2.45, t, 1.85], 0.15, () => {
      box([0.4, 0.012, 0.3], [0, 0, 0], C.dark); // printed tray
      box([0.4, 0.06, 0.012], [0, 0, -0.15], C.dark);
      box([0.012, 0.06, 0.3], [0.2, 0, 0], C.dark);
    });
    sub([2.2, t, 0.4], 0.12, () =>
      box([0.43, 0.006, 0.28], [0, 0, 0], C.white)
    ); // papers
    sub([2.6, t, 0.75], -0.3, () =>
      box([0.23, 0.004, 0.28], [0, 0, 0], C.cardboard)
    ); // sandpaper
    sub([2.5, t, -0.05], 0.4, () => {
      box([0.18, 0.05, 0.05], [0, 0.08, 0], C.red); // hot-air gun
      box([0.05, 0.1, 0.045], [0.05, 0, 0], C.red);
    });
    sub([2.68, t, 0.15], 0, () => {
      for (let i = 0; i < 3; i++)
        box(
          [0.006, 0.55 - i * 0.06, 0.42],
          [-i * 0.012, 0, 0],
          C.cardboard
        ).rotation.z = 0.08;
    });
    // drill (barrel, grip, battery) and a Dremel
    sub([2.1, t, 2.02], 0.6, () => {
      box([0.06, 0.06, 0.08], [0, 0, 0], C.dark); // battery
      box([0.035, 0.12, 0.04], [0, 0.06, 0], C.red); // grip
      add(
        new CylinderGeometry(0.032, 0.032, 0.17, 16),
        [0.05, 0.19, 0],
        C.red
      ).rotation.z = Math.PI / 2;
      add(
        new CylinderGeometry(0.014, 0.01, 0.06, 10),
        [0.16, 0.19, 0],
        C.metal
      ).rotation.z = Math.PI / 2;
    });
    sub([2.12, t, 1.62], -0.3, () => {
      add(
        new CylinderGeometry(0.022, 0.028, 0.2, 14),
        [0, 0.028, 0],
        C.dark
      ).rotation.z = Math.PI / 2;
    });
    // iFixit kit, socket set case, pliers, safety glasses
    sub([2.24, t, 0.95], 0.05, () => {
      box([0.26, 0.05, 0.16], [0, 0, 0], C.blue);
      box([0.26, 0.004, 0.008], [0, 0.03, 0.08], C.dark); // seam
    });
    sub([2.52, t, 1.02], -0.1, () => {
      box([0.32, 0.06, 0.2], [0, 0, 0], C.red);
      box([0.08, 0.015, 0.02], [0, 0.03, 0.105], C.dark);
    });
    sub([2.15, t, 1.6], 0.8, () =>
      box([0.16, 0.014, 0.035], [0, 0, 0], C.blue)
    );
    sub([2.56, t, 1.45], 0.5, () => {
      for (const dx of [-0.04, 0.04])
        box([0.06, 0.035, 0.008], [dx, 0, 0], C.yellow, 0.75);
      box([0.14, 0.01, 0.12], [0, 0.025, -0.06], C.yellow);
    });
    // ring light: clamp, pole, phone mount, ring
    sub([2.3, t, -0.18], 0, () => {
      box([0.07, 0.03, 0.06], [0, 0, 0], C.dark);
      cyl(0.012, 0.6, [0, 0.03, 0], C.dark, 8);
      add(new TorusGeometry(0.16, 0.018, 8, 40), [0, 0.8, 0], C.white);
      box([0.04, 0.08, 0.01], [0, 0.72, 0.02], C.dark);
    });
  });

  // ── Project lockers: stacked white bins by the window ──
  item('lockers', () => {
    sub([2.98, 0, -1.34], 0, () => {
      box([0.4, 0.06, 0.88], [0, 0, 0], C.dark); // plinth
      for (let col = 0; col < 2; col++)
        for (let row = 0; row < 5; row++) {
          const zc = -0.21 + col * 0.42;
          const y = 0.06 + row * 0.395;
          box([0.37, 0.38, 0.4], [0, y, zc], C.white);
          box([0.01, 0.36, 0.38], [-0.186, y + 0.01, zc], C.clay); // door
          box([0.012, 0.025, 0.1], [-0.195, y + 0.3, zc], C.metal); // pull
        }
    });
  });

  // ── Shared table: tall, white laminate on a dark panel and a steel post ──
  item('table', () => {
    const tb = { w: 2.3, d: 1.1, h: 1.0 };
    sub([-1.9, 0, 0.85], 0, () => {
      box([tb.w, 0.035, tb.d], [0, tb.h - 0.035, 0], C.white);
      box([tb.w - 0.2, 0.05, tb.d - 0.25], [0, tb.h - 0.085, 0], C.dark); // under-frame
      box([0.22, tb.h - 0.085, 0.85], [-0.6, 0, 0], C.dark); // pedestal
      box([0.4, 0.02, 0.9], [-0.6, 0, 0], C.metal); // pedestal foot
      cyl(0.045, tb.h - 0.085, [0.85, 0, 0.3], C.metal);
      cyl(0.2, 0.012, [0.85, 0, 0.3], C.metal, 28); // base plate
    });
    // laptops, lids open
    const laptop = (pos: V3, yaw: number) =>
      sub(pos, yaw, () => {
        box([0.32, 0.016, 0.22], [0, 0, 0], C.dark);
        box([0.26, 0.002, 0.09], [0, 0.016, -0.03], C.metal); // keyboard
        sub([0, 0.016, -0.11], 0, () => {
          into.rotation.x = -0.28;
          box([0.32, 0.21, 0.008], [0, 0, 0], C.dark);
          box([0.29, 0.18, 0.002], [0, 0.015, 0.005], C.screen);
        });
      });
    laptop([-1.3, tb.h, 0.85], 0.2);
    laptop([-2.6, tb.h, 0.6], -0.1);
    sub([-2.0, tb.h, 1.1], 0.3, () =>
      box([0.075, 0.006, 0.075], [0, 0, 0], C.pink)
    ); // sticky notes
    // bar stools: splayed legs, foot ring, cushion, low back
    const stool = (pos: V3, yaw: number) =>
      sub(pos, yaw, () => {
        for (const sx of [-1, 1])
          for (const sz of [-1, 1])
            add(
              new CylinderGeometry(0.011, 0.011, 0.72, 8),
              [sx * 0.18, 0.36, sz * 0.18],
              C.metal
            ).rotation.set(sz * -0.06, 0, sx * 0.06);
        add(
          new TorusGeometry(0.2, 0.008, 6, 24),
          [0, 0.28, 0],
          C.metal
        ).rotation.x = Math.PI / 2;
        box([0.42, 0.06, 0.4], [0, 0.72, 0], C.clay);
        for (const sx of [-1, 1])
          cyl(0.01, 0.22, [sx * 0.17, 0.78, 0.19], C.metal, 8);
        box([0.4, 0.14, 0.025], [0, 0.88, 0.2], C.clay);
      });
    stool([-0.5, 0, 1.15], 0.5);
    stool([-1.6, 0, 1.75], -0.1);
    stool([-2.8, 0, 1.75], 0.2);
  });

  // ── Door: front of the left wall (a guess; it is behind the camera) ──
  item('door', () => {
    sub([-3.18, 0, 2.2], 0, () => {
      for (const dz of [-0.5, 0.5])
        box([0.05, 2.15, 0.05], [0, 0, dz], C.metal); // frame
      box([0.05, 0.05, 1.05], [0, 2.12, 0], C.metal);
      box([0.045, 2.1, 0.94], [0.01, 0, 0], C.wood); // leaf
      box([0.012, 0.6, 0.12], [0.035, 1.2, 0.25], C.glass, 0.7); // vision lite
      box([0.04, 0.025, 0.13], [0.05, 1.0, -0.36], C.metal); // lever
      box([0.008, 0.18, 0.12], [0.038, 1.55, -0.2], C.white); // room sign
    });
  });

  // ── Camera: orbit around the room; its silhouette stays centred on screen ──
  const camera = new PerspectiveCamera(38, 1, 0.1, 80);
  const ROOM = new Box3(
    new Vector3(-3.32, -0.06, -2.92),
    new Vector3(3.24, 2.7, 2.8)
  );
  const HOME = ROOM.getCenter(new Vector3());
  // starting view: close in, fairly low, nearly facing the back wall
  camera.position.setFromSphericalCoords(6.7, 1.15, 0.3).add(HOME);
  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(HOME);
  // stay on the open front face: no swinging behind the walls, no panning
  controls.enablePan = false;
  controls.enableDamping = true; // a little momentum after a drag
  controls.dampingFactor = 0.07;
  // Rubber-band limits: past each soft limit the drag keeps going against
  // exponentially growing resistance (it slows, never stops), and on release
  // the view springs back inside. [min key, max key, soft min, soft max,
  // resistance scale past each end, current]
  const bands = [
    [
      'minAzimuthAngle',
      'maxAzimuthAngle',
      -0.1,
      0.85,
      0.3,
      () => controls.getAzimuthalAngle(),
    ],
    [
      'minPolarAngle',
      'maxPolarAngle',
      0.35,
      1.2,
      0.2,
      () => controls.getPolarAngle(),
    ],
    // a little room to pull back from the 6.7 start, no more
    ['minDistance', 'maxDistance', 6, 8, 1, () => controls.getDistance()],
  ] as const;
  const hardLimits = () => {
    for (const [min, max, lo, hi, give] of bands) {
      // ponytail: backstop only; exp resistance makes it take screens of drag
      controls[min] = lo - give * 3;
      controls[max] = hi + give * 3;
    }
  };
  hardLimits();
  let holding = false;
  controls.addEventListener('start', () => {
    holding = true;
    hardLimits();
  });
  controls.addEventListener('end', () => {
    holding = false;
    invalidate();
  });
  // Per frame: resist while held, ease back once let go. Easing back walks
  // the hard limit in toward the soft one, and update() clamps to it.
  const last: number[] = bands.map(([, , lo]) => lo);
  const rubberBand = () => {
    let stretch = 0;
    let settling = false;
    bands.forEach(([min, max, lo, hi, give, now], i) => {
      const v = now();
      const over = v < lo ? (v - lo) / give : v > hi ? (v - hi) / give : 0;
      // resist only while still heading outward: pulling back in stays light
      const inward = over && (v - last[i]) * over < 0;
      last[i] = v;
      if (!inward) stretch = Math.max(stretch, Math.abs(over));
      if (holding || !over) return;
      settling = true;
      const edge = over < 0 ? lo : hi;
      const next = v + (edge - v) * 0.18;
      controls[over < 0 ? min : max] =
        Math.abs(next - edge) < 1e-3 ? edge : next;
    });
    if (!holding && !settling) hardLimits();
    controls.rotateSpeed = controls.zoomSpeed = Math.exp(-3 * stretch);
    return settling;
  };
  controls.update();

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  // Outline mask: every opaque mesh, with its item id (0 for walls, floor and
  // other things you can't click, which only block), highlight and depth.
  // Transparent shell glass is left out so it doesn't hide anything.
  const occluder = maskMaterial(0);
  const maskMeshes: Mesh[] = [];
  scene.traverse((o) => {
    const m = o as Mesh;
    if (!m.isMesh) return;
    if (!m.userData.maskMat) {
      if ((m.material as Material).transparent) return;
      m.userData.maskMat = occluder;
      m.layers.enable(LAYER_MASK);
    }
    maskMeshes.push(m);
  });
  const maskRT = new WebGLRenderTarget(1, 1, {
    minFilter: NearestFilter,
    magFilter: NearestFilter,
    type: HalfFloatType,
  });
  const renderMask = () => {
    renderer.shadowMap.autoUpdate = false;
    for (const m of maskMeshes) {
      m.userData.mat = m.material;
      m.material = m.userData.maskMat;
    }
    renderer.setRenderTarget(maskRT);
    renderer.setClearColor(0x0000ff, 1); // id 0, far away
    renderer.clear();
    camera.layers.set(LAYER_MASK);
    renderer.render(scene, camera);
    camera.layers.set(0);
    renderer.setClearColor(0x000000, 1);
    renderer.setRenderTarget(null);
    for (const m of maskMeshes) m.material = m.userData.mat;
    renderer.shadowMap.autoUpdate = true;
  };
  const pixels = pixelGlassEffect(maskRT.texture);
  composer.addPass(new EffectPass(camera, pixels));

  // A perspective box's centre doesn't project to the centre of its
  // silhouette, so shift the view until the room's 2D bounds are centred.
  // Done once per resize, not per frame: re-centring while dragging makes
  // the room slide under the pointer. Orbiting then turns smoothly about
  // the room's middle and stays close to centred within the angle limits.
  const corners = Array.from(
    { length: 8 },
    (_, i) =>
      new Vector3(
        i & 1 ? ROOM.max.x : ROOM.min.x,
        i & 2 ? ROOM.max.y : ROOM.min.y,
        i & 4 ? ROOM.max.z : ROOM.min.z
      )
  );
  const p = new Vector3();
  let width = 1;
  let height = 1;
  const centre = () => {
    camera.updateMatrixWorld();
    camera.clearViewOffset();
    let [x0, x1, y0, y1] = [Infinity, -Infinity, Infinity, -Infinity];
    for (const c of corners) {
      p.copy(c).project(camera);
      [x0, x1] = [Math.min(x0, p.x), Math.max(x1, p.x)];
      [y0, y1] = [Math.min(y0, p.y), Math.max(y1, p.y)];
    }
    // centred, then nudged right so the room clears the title a little
    const dx = (((x0 + x1) / 2) * width) / 2 - width * NUDGE;
    const dy = (-((y0 + y1) / 2) * height) / 2 - height * NUDGE_DOWN;
    camera.setViewOffset(width, height, dx, dy, width, height);
  };

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let queued = false;
  let boil: ReturnType<typeof setTimeout> | undefined;
  function positionNote() {
    if (selected && width && height) {
      const a = items.get(selected)!.anchor;
      p.copy(a).project(camera);
      const [x, y] = [((p.x + 1) / 2) * width, ((1 - p.y) / 2) * height];
      onAnchor(x, y);
    }
  }
  const frame = () => {
    queued = false;
    const springing = rubberBand();
    const turning = controls.update() || springing; // coasting or springing back
    pixels.uniforms.get('uTick')!.value =
      Math.floor((performance.now() / 1000) * BOIL_FPS) % 64;
    renderMask();
    composer.render();
    positionNote();
    if (turning) invalidate();
    // keep the outlines boiling a few times a second
    clearTimeout(boil);
    if (!reduced.matches && !document.hidden && !renderer.getContext().isContextLost()) {
      boil = setTimeout(invalidate, 1000 / BOIL_FPS);
    }
  };
  function invalidate() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(frame);
  }
  controls.addEventListener('change', invalidate);
  reduced.addEventListener('change', invalidate);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearTimeout(boil);
    else invalidate();
  });

  // ── Highlight: selected area yellow, hovered area darker; outlines follow ──
  let selected: ItemId | null = null;
  let hovered: ItemId | null = null;
  const paint = () => {
    for (const [id, it] of items) {
      const on = id === selected;
      it.edges.color.copy(on ? YELLOW : WIRE);
      it.edges.opacity = on ? 1 : id === hovered ? 0.7 : 0.32;
      for (const m of it.mats) {
        // a colour swap, not emissive: emissive would wash out on white
        m.color.setHex(on ? SELECT : m.userData.base);
        if (!on && id === hovered) m.color.multiplyScalar(0.82);
      }
    }
    for (const [id, it] of items) {
      const hi = id === selected || id === hovered;
      it.maskMat.uniforms.uHi.value = hi ? 1 : 0;
    }
    invalidate();
  };

  function select(id: ItemId | null) {
    selected = id;
    // Place keyboard-opened notes immediately, even when the next render is slow.
    positionNote();
    paint();
  }

  // ── Pointer: hover and click areas; a drag on the room orbits it ──
  const ray = new Raycaster();
  const ndc = new Vector2();
  const roomMeshes: Mesh[] = [];
  scene.traverse((o) => (o as Mesh).isMesh && roomMeshes.push(o as Mesh));
  // for picking, see-through shell glass doesn't block the lockers behind it
  const solid = roomMeshes.filter(
    (m) =>
      !(m.material as Material).transparent || m.userData.maskMat !== occluder
  );
  const hit = (e: MouseEvent, meshes: Mesh[]) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(
      ((e.clientX - r.left) / r.width) * 2 - 1,
      -((e.clientY - r.top) / r.height) * 2 + 1
    );
    ray.setFromCamera(ndc, camera);
    return ray.intersectObjects(meshes, false)[0]?.object ?? null;
  };
  const itemAt = (e: MouseEvent): ItemId | null => {
    let o: Object3D | null = hit(e, solid);
    while (o && !o.userData.item) o = o.parent;
    return (o?.userData.item as ItemId) ?? null;
  };
  // Orbit and zoom only start on the room itself; off it, a drag does nothing
  // and the wheel scrolls the page. Capture runs before OrbitControls' own.
  const gate = (e: MouseEvent) => {
    controls.enabled = !!hit(e, roomMeshes);
  };
  canvas.addEventListener('pointerdown', gate, { capture: true });
  canvas.addEventListener('wheel', gate, { capture: true, passive: true });
  let down: { x: number; y: number } | null = null;
  canvas.addEventListener('pointercancel', () => { down = null; });
  canvas.addEventListener('pointerdown', (e) => {
    down = { x: e.clientX, y: e.clientY };
  });
  canvas.addEventListener('pointermove', (e) => {
    if (down) return;
    const id = itemAt(e);
    canvas.style.cursor = id
      ? 'pointer'
      : hit(e, roomMeshes)
        ? 'grab'
        : 'default';
    if (id !== hovered) {
      hovered = id;
      paint();
    }
  });
  canvas.addEventListener('pointerup', (e) => {
    if (!down) return;
    const click = Math.hypot(e.clientX - down.x, e.clientY - down.y) < 5;
    down = null;
    if (!click) return;
    const id = itemAt(e);
    select(id);
    onPick(id);
  });
  canvas.addEventListener('pointerleave', () => {
    if (!hovered) return;
    hovered = null;
    paint();
  });

  new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    composer.setSize(w, h, false);
    pixels.uniforms.get('uPixel')!.value = PIXEL * dpr;
    pixels.uniforms.get('uBand')!.value = Math.min(w, h) * EDGE * dpr;
    pixels.uniforms.get('uLine')!.value = LINE * dpr;
    pixels.uniforms.get('uRing')!.value = RING * dpr;
    maskRT.setSize(Math.round(w * dpr), Math.round(h * dpr));
    [width, height] = [w, h];
    camera.aspect = w / h;
    camera.zoom = Math.min(0.6, camera.aspect * 0.64); // fill the stage; edges blur out
    centre(); // also updates the projection matrix
    invalidate();
  }).observe(canvas);

  paint();
  return { select };
}
