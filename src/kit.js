import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

// Metres, +Y up, figures face +Z. Repeated parts are instanced, so fine detail stays cheap.
export const V = (x, y, z) => new T.Vector3(x, y, z);
export const mix = (a, b, k) => new T.Color(a).lerp(new T.Color(b), k);
const UP = V(0, 1, 0),
  { smoothstep, clamp } = T.MathUtils;
const spin = (t) =>
  t.isQuaternion
    ? t
    : new T.Quaternion().setFromEuler(
        Array.isArray(t) ? new T.Euler(...t) : new T.Euler(0, t, 0),
      );
export const ramp = (table, x) => {
  const i = table.findIndex(([at]) => at >= x);
  if (i < 1) return (i ? table.at(-1) : table[0])[1];
  const [a, u] = table[i - 1],
    [b, v] = table[i];
  return u + ((v - u) * (x - a)) / (b - a || 1);
};
// Torso radius by height above the hip joint.
export const girth = {
  m: [
    [0, 0.153],
    [0.06, 0.156],
    [0.16, 0.149],
    [0.24, 0.147],
    [0.36, 0.161],
    [0.43, 0.165],
    [0.49, 0.15],
    [0.535, 0.108],
    [0.57, 0.058],
  ],
  f: [
    [0, 0.154],
    [0.06, 0.155],
    [0.16, 0.133],
    [0.24, 0.123],
    [0.35, 0.137],
    [0.42, 0.142],
    [0.48, 0.13],
    [0.525, 0.09],
    [0.56, 0.05],
  ],
};
const turned = (points, n = 18) =>
  new T.LatheGeometry(
    points.map(([r, y]) => new T.Vector2(r, y)),
    n,
  );
const body = (table) => {
  const curve = new T.SplineCurve(
    table.map(([y, r]) => new T.Vector2(r, y)),
  ).getPoints(16);
  const g = new T.LatheGeometry(
    [
      new T.Vector2(0.001, table[0][0]),
      ...curve,
      new T.Vector2(0.001, table.at(-1)[0] + 0.004),
    ],
    32,
  );
  // Cut the shoulders and chest into one piece rather than gluing balls to the shirt.
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const shoulder = Math.exp(-(((y - 0.455) / 0.064) ** 2));
    const drape =
      (table === girth.f ? 0.027 : 0.008) *
      Math.exp(-(((y - 0.345) / 0.087) ** 2));
    p.setXYZ(
      i,
      x * (1 + shoulder * 0.125),
      y,
      z + drape * smoothstep(z, 0, 0.12),
    );
  }
  g.computeVertexNormals();
  return g;
};
// Width, height and profile of a continuous face, including chin and cheekbones.
function head(female) {
  const rings = [
    [0, -0.022, 0.046, 0.046],
    [0.027, -0.018, 0.072, 0.012],
    [0.044, -0.006, 0.084, -0.009],
    [0.056, 0.012, 0.085, -0.033],
    [0.064, 0.031, 0.086, -0.056],
    [0.072, 0.051, 0.091, -0.073],
    [0.077, 0.067, 0.094, -0.082],
    [0.079, 0.082, 0.092, -0.09],
    [0.079, 0.094, 0.092, -0.094],
    [0.08, 0.11, 0.095, -0.095],
    [0.079, 0.13, 0.091, -0.09],
    [0.073, 0.15, 0.082, -0.081],
    [0.063, 0.166, 0.066, -0.069],
    [0.047, 0.181, 0.05, -0.05],
    [0.023, 0.19, 0.022, -0.023],
    [0, 0.193, 0, 0],
  ];
  const pos = [],
    faces = [],
    colors = [],
    sides = 40;
  rings.forEach(([width, y, front, rear], j) => {
    for (let i = 0; i < sides; i++) {
      const a = (i * 2 * Math.PI) / sides,
        s = Math.sin(a),
        c = Math.cos(a);
      const x =
        width * s * (female ? 0.945 + 0.055 * smoothstep(y, 0.025, 0.08) : 1);
      const z =
        (front + rear) / 2 + (front - rear) * 0.5 * c * (1 + 0.17 * s * s);
      const nose =
        0.012 * Math.exp(-((x / 0.011) ** 2 + ((y - 0.071) / 0.024) ** 2));
      const warmth =
        c < 0
          ? 0
          : Math.exp(
              -(
                ((Math.abs(x) - 0.043) / 0.026) ** 2 +
                ((y - 0.057) / 0.018) ** 2
              ),
            );
      pos.push(x, y, z + (c > 0 ? nose : 0.0));
      colors.push(1, 1 - warmth * 0.16, 1 - warmth * 0.13);
      if (j) {
        const l = (j - 1) * sides + i,
          r = (j - 1) * sides + ((i + 1) % sides);
        faces.push(l, r, l + sides, r, r + sides, l + sides);
      }
    }
  });
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  g.setIndex(faces);
  g.computeVertexNormals();
  return g;
}
function insignia() {
  const s = new T.Shape();
  s.moveTo(-0.46, -0.54);
  s.quadraticCurveTo(-0.42, -0.09, 0.03, 0.52);
  s.quadraticCurveTo(0.33, 0.19, 0.45, -0.29);
  s.quadraticCurveTo(0.17, -0.035, -0.02, -0.1);
  s.quadraticCurveTo(-0.27, -0.2, -0.46, -0.54);
  return new T.ShapeGeometry(s, 8);
}
// A skull cap with a real hairline: hair stands proud of the skin, the rest hides under it.
function hair(
  line,
  { volume = 0.07, strands = 13, sweep = 0, flare = 0, below = false } = {},
) {
  const g = new T.SphereGeometry(1, 56, 16, -Math.PI / 2),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const side = Math.atan2(x, z),
      rise = Math.asin(clamp(y, -1, 1)),
      edge = ramp(line, Math.abs(side));
    const cover = smoothstep(below ? edge - rise : rise - edge, -0.06, 0.08);
    const bulk =
      volume * Math.max(0, y) * (0.7 + 0.3 * z) + flare * Math.max(0, -y);
    const grain = strands
      ? 0.017 * Math.sin(side * strands + rise * sweep) * Math.cos(rise)
      : 0;
    const r = 0.8 + (0.2 + bulk + grain) * cover;
    p.setXYZ(i, x * r, y * r, z * r);
  }
  g.computeVertexNormals();
  return g;
}
function leaf() {
  const g = new T.PlaneGeometry(1, 1, 2, 6),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i) + 0.5,
      w = Math.sin(Math.PI * t ** 0.75) + 0.02,
      x = p.getX(i) * w;
    p.setXYZ(i, x, t, 0.42 * t * t - Math.abs(x) * 0.3);
  }
  g.computeVertexNormals();
  return g;
}
// Walls darken toward their edges: cheap ambient occlusion.
function panel() {
  const g = new T.PlaneGeometry(1, 1, 16, 10),
    p = g.attributes.position,
    c = [];
  for (let i = 0; i < p.count; i++) {
    const edge = Math.min(0.5 - Math.abs(p.getX(i)), 0.5 - Math.abs(p.getY(i)));
    const k = 0.66 + 0.34 * smoothstep(edge, -0.02, 0.2);
    c.push(k, k, k);
  }
  g.setAttribute("color", new T.Float32BufferAttribute(c, 3));
  return g;
}
const open = (top, bottom, from, arc) =>
  new T.CylinderGeometry(top, bottom, 1, 30, 1, true, from, arc);
const back = Math.PI;
const shapes = {
  box: new RoundedBoxGeometry(1, 1, 1, 1, 0.06),
  slab: new T.BoxGeometry(),
  rod: new T.CylinderGeometry(1, 1, 1, 12),
  taper: new T.CylinderGeometry(1, 0.74, 1, 12),
  cone: new T.CylinderGeometry(0.02, 1, 1, 18),
  ball: new T.SphereGeometry(1, 16, 11),
  dot: new T.SphereGeometry(1, 8, 6),
  dome: new T.SphereGeometry(1, 22, 9, 0, back * 2, 0, back * 0.52),
  ring: new T.TorusGeometry(1, 0.14, 6, 18),
  hoop: open(1, 1, 0, back * 2),
  bib: open(1, 1, -0.85, 1.7),
  front: open(1, 1.2, -1.2, 2.4),
  tails: open(1, 1.22, 0.2, back * 2 - 0.4),
  cup: turned([
    [0.001, 0],
    [0.8, 0],
    [0.94, 0.08],
    [1, 1],
    [0.88, 1],
    [0.84, 0.12],
    [0.001, 0.1],
  ]),
  bowl: turned([
    [0.001, 0],
    [0.42, 0],
    [0.75, 0.3],
    [1, 1],
    [0.93, 1],
    [0.7, 0.36],
    [0.001, 0.16],
  ]),
  bottle: turned([
    [0.001, 0],
    [1, 0],
    [1, 0.58],
    [0.82, 0.7],
    [0.34, 0.8],
    [0.32, 1],
    [0.001, 1],
  ]),
  leaf: leaf(),
  panel: panel(),
  faceM: head(false),
  faceF: head(true),
  badge: insignia(),
  topM: body(girth.m),
  topF: body(girth.f),
  hips: turned([
    [0.001, -0.085],
    [0.07, -0.085],
    [0.122, -0.06],
    [0.148, -0.015],
    [0.147, 0.03],
    [0.001, 0.035],
  ]),
  crop: hair(
    [
      [0, 0.7],
      [0.55, 0.67],
      [0.95, 0.46],
      [1.2, 0.02],
      [1.38, -0.12],
      [1.5, 0.2],
      [1.72, 0.16],
      [1.95, -0.3],
      [back, -0.62],
    ],
    { volume: 0.12, sweep: 5 },
  ),
  sleek: hair(
    [
      [0, 0.74],
      [0.6, 0.66],
      [1, 0.4],
      [1.3, 0.1],
      [1.7, 0.12],
      [1.95, -0.25],
      [back, -0.55],
    ],
    { volume: 0.02, strands: 16 },
  ),
  bob: hair(
    [
      [0, 0.36],
      [0.5, 0.34],
      [0.72, 0.16],
      [0.88, -0.35],
      [1.05, -0.85],
      [back, -1.05],
    ],
    { volume: 0.08, flare: 0.16 },
  ),
  beard: hair(
    [
      [0, -0.22],
      [0.4, -0.16],
      [0.68, 0.06],
      [1, 0.55],
      [1.35, 0.95],
      [1.6, -0.6],
      [back, -1.2],
    ],
    { below: true, volume: 0, flare: 0.14, strands: 14 },
  ),
};
const doubled = new Set(["hoop", "badge", "leaf"]);
const finishes = {
  matte: { shininess: 10, specular: 0x0d0e10 },
  metal: { shininess: 60, specular: 0x7c848b },
  glass: {
    shininess: 90,
    specular: 0xffffff,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
  },
};
const cache = new Map();
function material(shape, finish) {
  const kind = shapes[shape].attributes.color
      ? "panel"
      : doubled.has(shape)
        ? "double"
        : "",
    key = kind + finish;
  if (!cache.has(key)) {
    const extra = {
      side: kind === "double" ? T.DoubleSide : T.FrontSide,
      vertexColors: kind === "panel",
    };
    cache.set(
      key,
      finish === "lit"
        ? new T.MeshBasicMaterial(extra)
        : new T.MeshPhongMaterial({ ...finishes[finish], ...extra }),
    );
  }
  return cache.get(key);
}

export class Kit {
  frame = new T.Matrix4();
  parts = new Map();
  at(x, y, z, turn, fn, size = 1) {
    const before = this.frame;
    this.frame = before
      .clone()
      .multiply(
        new T.Matrix4().compose(V(x, y, z), spin(turn), V(size, size, size)),
      );
    fn();
    this.frame = before;
  }
  put(shape, color, x, y, z, w, h, d, turn = 0, finish = "matte") {
    const key = shape + " " + finish;
    if (!this.parts.has(key)) this.parts.set(key, []);
    const m = new T.Matrix4().compose(V(x, y, z), spin(turn), V(w, h, d));
    this.parts.get(key).push([m.premultiply(this.frame), new T.Color(color)]);
  }
  box(x, y, z, w, h, d, color, turn, finish) {
    this.put("box", color, x, y, z, w, h, d, turn, finish);
  }
  slab(x, y, z, w, h, d, color, turn, finish) {
    this.put("slab", color, x, y, z, w, h, d, turn, finish);
  }
  rod(x, y, z, r, h, color, turn, finish) {
    this.put("rod", color, x, y, z, r, h, r, turn, finish);
  }
  glow(x, y, z, w, h, d, color, shape = "slab", turn = 0) {
    this.put(shape, color, x, y, z, w, h, d, turn, "lit");
  }
  bar(a, b, r, color, shape = "rod", finish) {
    const from = V(...a),
      dir = V(...b).sub(from),
      mid = from.clone().addScaledVector(dir, 0.5),
      len = dir.length();
    this.put(
      shape,
      color,
      mid.x,
      mid.y,
      mid.z,
      r,
      len,
      r,
      new T.Quaternion().setFromUnitVectors(UP, dir.normalize()),
      finish,
    );
  }
  path(points, r, color, finish) {
    for (let i = 1; i < points.length; i++)
      this.bar(points[i - 1], points[i], r, color, "rod", finish);
  }
  cable(points, r, color, n = 14) {
    this.path(
      new T.CatmullRomCurve3(points.map((p) => V(...p)))
        .getPoints(n)
        .map((p) => p.toArray()),
      r,
      color,
    );
  }
  build() {
    const group = new T.Group();
    for (const [key, list] of this.parts) {
      const [shape, finish] = key.split(" ");
      const mesh = new T.InstancedMesh(
        shapes[shape],
        material(shape, finish),
        list.length,
      );
      list.forEach(([m, c], i) => {
        mesh.setMatrixAt(i, m);
        mesh.setColorAt(i, c);
      });
      group.add(mesh);
    }
    return group;
  }
}
