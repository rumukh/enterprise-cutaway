import * as T from "three";
import { CASTS, FINE, equip, finishes, twin } from "./surfaces.js";

// Metres, +Y up. Repeated parts are instanced, so fine detail stays cheap.
export const V = (x, y, z) => new T.Vector3(x, y, z);
const UP = V(0, 1, 0),
  { clamp } = T.MathUtils;
const spin = (t) =>
  t.isQuaternion
    ? t
    : new T.Quaternion().setFromEuler(
        Array.isArray(t) ? new T.Euler(...t) : new T.Euler(0, t, 0),
      );
// What a colour is made of unless a part says otherwise.
export const natures = new Map();

// `edge` tells the shader which way to pull a vertex to cut a chamfer in metres.
function solid(build) {
  const pos = [],
    normal = [],
    edge = [],
    ix = [];
  const at = (p, n, e) => {
    pos.push(...p);
    normal.push(...n);
    edge.push(...e);
    return pos.length / 3 - 1;
  };
  const p = V(),
    a = V(),
    b = V(),
    c = V();
  const cut = (i, v) =>
    v.fromArray(pos, i * 3).addScaledVector(p.fromArray(edge, i * 3), -0.1);
  // Wind every facet outwards.
  const tri = (i, j, k) => {
    cut(i, a);
    cut(j, b);
    cut(k, c);
    const out = b.clone().sub(a).cross(c.clone().sub(a));
    ix.push(...(out.dot(a.add(b).add(c)) < 0 ? [i, k, j] : [i, j, k]));
  };
  build(at, tri, (i, j, k, l) => {
    tri(i, j, k);
    tri(i, k, l);
  });
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new T.Float32BufferAttribute(normal, 3));
  g.setAttribute("edge", new T.Float32BufferAttribute(edge, 3));
  g.setIndex(ix);
  return g;
}
const chamfered = () =>
  solid((at, tri, quad) => {
    const ids = new Map();
    const v = (axis, s) => {
      const key = axis + ":" + s;
      if (!ids.has(key))
        ids.set(
          key,
          at(
            s.map((k) => k / 2),
            s.map((k, i) => (i === axis ? k : 0)),
            s.map((k, i) => (i === axis ? 0 : k)),
          ),
        );
      return ids.get(key);
    };
    const place = (a, x, b, y, c, z) => {
      const s = [];
      s[a] = x;
      s[b] = y;
      s[c] = z;
      return s;
    };
    for (let a = 0; a < 3; a++) {
      const b = (a + 1) % 3,
        c = (a + 2) % 3;
      for (const s of [-1, 1]) {
        quad(
          ...[
            [-1, -1],
            [1, -1],
            [1, 1],
            [-1, 1],
          ].map(([y, z]) => v(a, place(a, s, b, y, c, z))),
        );
        for (const t of [-1, 1])
          quad(
            v(a, place(a, s, b, t, c, -1)),
            v(a, place(a, s, b, t, c, 1)),
            v(b, place(a, s, b, t, c, 1)),
            v(b, place(a, s, b, t, c, -1)),
          );
      }
    }
    for (const x of [-1, 1])
      for (const y of [-1, 1])
        for (const z of [-1, 1])
          tri(v(0, [x, y, z]), v(1, [x, y, z]), v(2, [x, y, z]));
  });
// Every corner is a patch of a sphere; `cut` becomes the radius of the upholstery.
function cushion(k = 3) {
  const n = k * 2 + 1,
    g = new T.BoxGeometry(1, 1, 1, n, n, n),
    p = g.attributes.position,
    edge = new Float32Array(p.count * 3),
    d = V();
  for (let i = 0; i < p.count; i++) {
    const s = [p.getX(i), p.getY(i), p.getZ(i)].map((x) => Math.sign(x));
    d.fromBufferAttribute(p, i);
    d.set(...d.toArray().map((x, j) => x - (s[j] * 0.5) / n)).normalize();
    d.toArray().forEach((x, j) => (edge[i * 3 + j] = s[j] - x));
    g.attributes.normal.setXYZ(i, d.x, d.y, d.z);
    p.setXYZ(i, s[0] / 2, s[1] / 2, s[2] / 2);
  }
  g.setAttribute("edge", new T.BufferAttribute(edge, 3));
  g.deleteAttribute("uv");
  return g;
}
const drum = (n, foot = 1, bevel = true) =>
  solid((at, tri, quad) => {
    const ring = (y, r, cap) =>
      Array.from({ length: n + 1 }, (_, i) => {
        const a = (i * 2 * Math.PI) / n,
          x = Math.sin(a),
          z = Math.cos(a);
        return cap
          ? at([x * r, y, z * r], [0, y * 2, 0], bevel ? [x, 0, z] : [0, 0, 0])
          : at(
              [x * r, y, z * r],
              V(x, foot - 1, z)
                .normalize()
                .toArray(),
              bevel ? [0, y * 2, 0] : [0, 0, 0],
            );
      });
    const low = ring(-0.5, foot),
      high = ring(0.5, 1),
      ends = [
        [-0.5, foot, low],
        [0.5, 1, high],
      ];
    for (let i = 0; i < n; i++) quad(low[i], low[i + 1], high[i + 1], high[i]);
    for (const [y, r, wall] of ends) {
      const cap = ring(y, r, true),
        hub = at([0, y, 0], [0, y * 2, 0], [0, 0, 0]);
      for (let i = 0; i < n; i++) {
        tri(hub, cap[i], cap[i + 1]);
        if (bevel) quad(wall[i], wall[i + 1], cap[i + 1], cap[i]);
      }
    }
  });
// Sculpted shapes are cut a second time with few facets for the whole-ship view.
let coarse = false;
export const facets = (n, least = 6) =>
  coarse ? Math.max(least, Math.round(n * 0.26)) : n;
const turned = (points, n = 28) =>
  new T.LatheGeometry(
    points.map(([r, y]) => new T.Vector2(r, y)),
    facets(n),
  );
function leaf() {
  const g = new T.PlaneGeometry(1, 1, 4, 9),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i) + 0.5,
      w = Math.sin(Math.PI * t ** 0.75) + 0.02,
      x = p.getX(i) * w;
    p.setXYZ(
      i,
      x,
      t,
      0.42 * t * t - Math.abs(x) * 0.3 + 0.012 * Math.sin(t * 21),
    );
  }
  g.computeVertexNormals();
  return g;
}
const full = Math.PI * 2;
const recipes = {
  box: chamfered,
  slab: chamfered,
  cube: () => new T.BoxGeometry(),
  pad: () => cushion(3),
  rod6: () => drum(7, 1, false),
  tube14: () => drum(14, 1, false),
  tube32: () => drum(32, 1, false),
  cone6: () => drum(7, 0.74, false),
  rod14: () => drum(14),
  rod28: () => drum(28),
  rod56: () => drum(56),
  rod128: () => drum(128),
  taper: () => drum(30, 0.74),
  cone: () => drum(30, 50, false).scale(0.02, 1, 0.02),
  ball: () => new T.SphereGeometry(1, 30, 20),
  dot: () => new T.SphereGeometry(1, 12, 8),
  dome: () => new T.SphereGeometry(1, 40, 14, 0, full, 0, full * 0.26),
  ring: () => new T.TorusGeometry(1, 0.14, 12, 56),
  loop: () => new T.TorusGeometry(1, 0.14, 7, 22),
  hoop: () => new T.CylinderGeometry(1, 1, 1, 40, 1, true),
  cup: () =>
    turned([
      [0.001, 0],
      [0.78, 0],
      [0.92, 0.05],
      [1, 0.96],
      [0.98, 1],
      [0.92, 1],
      [0.9, 0.96],
      [0.84, 0.12],
      [0.001, 0.1],
    ]),
  leaf,
  panel: () => new T.PlaneGeometry(),
};
const forged = new Map();
function shape(name, simple = false) {
  const key = name + (simple ? "~" : "");
  if (!forged.has(key)) {
    if (!recipes[name]) throw Error("Unknown shape: " + name);
    coarse = simple;
    forged.set(key, recipes[name]());
    coarse = false;
  }
  return forged.get(key);
}
/** Add a sculpted shape. Its own units are metres when it is placed at scale one. */
export function forge(name, recipe) {
  recipes[name] ??= recipe;
}
/** A smooth surface over a grid of points. `closed` joins the last column to the first. */
export function lattice(columns, rows, point, closed = false) {
  columns = facets(columns, 8);
  rows = facets(rows);
  const pos = [],
    ix = [];
  for (let r = 0; r <= rows; r++)
    for (let c = 0; c <= columns; c++)
      pos.push(...point(c / columns, r / rows));
  const n = columns + 1;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < columns; c++) {
      const a = r * n + c;
      ix.push(a, a + 1, a + n, a + 1, a + n + 1, a + n);
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setIndex(ix);
  g.computeVertexNormals();
  if (closed) {
    // Both edges of the seam share one normal.
    const m = g.attributes.normal,
      a = V(),
      b = V();
    for (let r = 0; r <= rows; r++) {
      a.fromBufferAttribute(m, r * n)
        .add(b.fromBufferAttribute(m, r * n + columns))
        .normalize();
      m.setXYZ(r * n, a.x, a.y, a.z);
      m.setXYZ(r * n + columns, a.x, a.y, a.z);
    }
  }
  return g;
}
const lobe = (x, e) => Math.sign(x) * Math.abs(x) ** e;
/**
 * A moulded or upholstered body: a rounded section swept along a profile in the YZ plane.
 * width, thick and dish are functions of the way along; dish curls the edges forward.
 */
export function moulded({
  profile,
  width,
  thick,
  dish = () => 0,
  soft = 0.45,
  end = 0.08,
  rise = 0,
  steps = 34,
  around = 40,
}) {
  const curve = new T.CatmullRomCurve3(
    profile.map(([y, z]) => V(0, y, z)),
    false,
    "centripetal",
  );
  return lattice(
    around,
    steps,
    (a, along) => {
      // Rows crowd at both ends, where the body closes in a rounded lip.
      const t = 0.5 - 0.5 * Math.cos(Math.PI * along),
        p = curve.getPointAt(t),
        d = curve.getTangentAt(t),
        out = [-d.z, d.y],
        q = Math.min(t, 1 - t) / end,
        lip = q >= 1 ? 1 : Math.sqrt(Math.max(0, 1 - (1 - q) ** 2)),
        turn = -a * Math.PI * 2,
        s = lobe(Math.cos(turn), soft),
        h = lobe(Math.sin(turn), soft),
        x = (s * width(t) * (0.86 + 0.14 * lip)) / 2,
        lift =
          (h * thick(t) * lip) / 2 +
          dish(t) * s * s +
          (h > 0 ? rise * (1 - s * s) * (1 - (2 * t - 1) ** 4) : 0);
      return [x, p.y + out[0] * lift, p.z + out[1] * lift];
    },
    true,
  );
}
/** Body of revolution from [radius, height] pairs in metres. */
export const lathe = (points, n = 48) =>
  new T.LatheGeometry(
    new T.SplineCurve(points.map(([r, y]) => new T.Vector2(r, y))).getPoints(
      facets(points.length * 5, points.length + 1),
    ),
    facets(n, 10),
  );
const thin = new Set(["hoop", "leaf"]);
const barrels = /^(rod|taper|hoop)/;
const cuts = {
  box: (s) => clamp(s * 0.2, 0.0015, 0.013),
  slab: (s) => clamp(s * 0.14, 0.0006, 0.0042),
  pad: (s) => s * 0.42,
};
const roundCut = (s) => clamp(s * 0.14, 0.0008, 0.007);
const gauge = (r) =>
  r < 0.011
    ? "rod6"
    : r < 0.045
      ? "rod14"
      : r < 0.24
        ? "rod28"
        : r < 1.3
          ? "rod56"
          : "rod128";
const coats = new Map();
function coat(kind) {
  if (!coats.has(kind)) {
    const glass = kind === "glass";
    coats.set(
      kind,
      equip(
        new T.MeshStandardMaterial({
          side: kind === "solid" ? T.FrontSide : T.DoubleSide,
          transparent: glass,
          opacity: glass ? 0.22 : 1,
          depthWrite: !glass,
          roughness: 0.05,
        }),
        { KIT: "", LAMPS: "", ...(glass && { GLASS: "" }) },
      ),
    );
  }
  return coats.get(kind);
}
// Stand-ins for shapes that are too small, too far or too fast to be looked at.
const plain = {
  box: "cube",
  slab: "cube",
  pad: "slab",
  ball: "dot",
  dome: "dot",
  ring: "loop",
  taper: "cone6",
  rod14: "rod6",
  rod28: "rod6",
  rod56: "tube14",
  rod128: "tube32",
};

export class Kit {
  frame = new T.Matrix4();
  parts = [];
  casts = true;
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
  /** Decks and ceilings: light from outside passes through whatever is built in here. */
  open(fn) {
    const before = this.casts;
    this.casts = false;
    fn();
    this.casts = before;
  }
  put(shape, color, x, y, z, w, h, d, turn = 0, finish = "matte", lit = 0) {
    if (shape === "rod") shape = gauge(Math.max(w, d));
    if (shape === "ring" && Math.max(w, h) < 0.06) shape = "loop";
    if (shape === "ball" && Math.max(w, h, d) < 0.03) shape = "dot";
    const m = new T.Matrix4()
        .compose(V(x, y, z), spin(turn), V(w, h, d))
        .premultiply(this.frame),
      glass = finish === "glass",
      name = glass
        ? "gloss"
        : finish === "matte"
          ? (natures.get(color) ?? "paint")
          : finish,
      least = Math.min(w, h, d),
      e = m.elements,
      roll = Math.abs(Math.sin(e[12] * 12.9 + e[13] * 78.2 + e[14] * 37.7) % 1);
    if (!(name in finishes)) throw Error("Unknown finish: " + name);
    const part = {
      shape,
      side: glass ? "glass" : thin.has(shape) ? "double" : "solid",
      m,
      color: new T.Color(color),
      coat: [
        finishes[name],
        name === "lit" ? lit || 1.5 : 0,
        (cuts[shape] ?? roundCut)(least),
        Math.min(roll, 0.999) + (barrels.test(shape) ? 1 : 0),
      ],
      casts: this.casts && !glass && Math.max(w, h, d) > 0.035,
      size: Math.max(w, h, d),
      lamps: null,
    };
    this.parts.push(part);
    return part;
  }
  box(x, y, z, w, h, d, color, turn, finish) {
    return this.put("box", color, x, y, z, w, h, d, turn, finish);
  }
  slab(x, y, z, w, h, d, color, turn, finish) {
    return this.put("slab", color, x, y, z, w, h, d, turn, finish);
  }
  /** A forged shape in its own metres. */
  form(name, x, y, z, color, turn = 0, finish = "matte", scale = [1, 1, 1]) {
    return this.put(name, color, x, y, z, ...scale, turn, finish);
  }
  /** Upholstery: rounded all over. */
  pad(x, y, z, w, h, d, color, turn, finish = "hide") {
    return this.put("pad", color, x, y, z, w, h, d, turn, finish);
  }
  rod(x, y, z, r, h, color, turn, finish) {
    return this.put("rod", color, x, y, z, r, h, r, turn, finish);
  }
  glow(x, y, z, w, h, d, color, shape = "slab", turn = 0, lit = 0) {
    return this.put(shape, color, x, y, z, w, h, d, turn, "lit", lit);
  }
  bar(a, b, r, color, shape = "rod", finish) {
    const from = V(...a),
      dir = V(...b).sub(from),
      mid = from.clone().addScaledVector(dir, 0.5),
      len = dir.length();
    return this.put(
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
  /** A bent hose or rail in one piece. */
  cable(points, r, color, n = 14, finish = "rubber") {
    const name = `cable:${r}:${n}:${points}`;
    forge(
      name,
      () =>
        new T.TubeGeometry(
          new T.CatmullRomCurve3(points.map((p) => V(...p))),
          facets(n * 3, points.length + 1),
          r,
          facets(r < 0.012 ? 7 : 12, 5),
        ),
    );
    this.put(name, color, 0, 0, 0, 1, 1, 1, 0, finish);
  }
}

/** One instanced draw per shape, side and shadow role. */
export function assemble(parts, distant = false) {
  const group = new T.Group(),
    batches = new Map();
  for (const p of parts) {
    // Switches, screws and cups can wait until the picture holds still.
    const key = [p.shape, p.side, p.casts, !distant && p.size < 0.085].join(
      "|",
    );
    if (!batches.has(key)) batches.set(key, []);
    batches.get(key).push(p);
  }
  for (const [key, list] of batches) {
    const [name, side, casts, tiny] = key.split("|"),
      rough = shape(plain[name] ?? name, true),
      own = new T.BufferGeometry(),
      n = list.length,
      finish = new Float32Array(n * 4),
      a = new Float32Array(n * 4),
      b = new Float32Array(n * 4);
    const cut = (g, base) => {
      g.setIndex(base.index);
      for (const [k, v] of Object.entries(base.attributes))
        g.setAttribute(k, v);
      return g;
    };
    const mesh = new T.InstancedMesh(
      cut(own, distant ? rough : shape(name)),
      coat(side),
      n,
    );
    list.forEach((p, i) => {
      mesh.setMatrixAt(i, p.m);
      mesh.setColorAt(i, p.color);
      finish.set(p.coat, i * 4);
      for (let k = 0; k < 4; k++) {
        a[i * 4 + k] = p.lamps?.[k] ?? -1;
        b[i * 4 + k] = p.lamps?.[k + 4] ?? -1;
      }
    });
    own.setAttribute("finish", new T.InstancedBufferAttribute(finish, 4));
    own.setAttribute("lampA", new T.InstancedBufferAttribute(a, 4));
    own.setAttribute("lampB", new T.InstancedBufferAttribute(b, 4));
    mesh.name = name;
    mesh.layers.set(FINE);
    if (casts === "true") mesh.layers.enable(CASTS);
    if (side === "glass") mesh.renderOrder = 2;
    group.add(mesh);
    if (tiny === "true") continue;
    group.add(twin(mesh, distant ? own : rough));
  }
  return group;
} /** Large sets are assembled block by block, so that a close-up draws only its own surroundings. */
export function district(parts, [w, h, d]) {
  const blocks = new Map(),
    group = new T.Group(),
    p = V();
  for (const part of parts) {
    p.setFromMatrixPosition(part.m);
    const key = [
      Math.floor(p.x / w),
      Math.floor((p.y + 1) / h),
      Math.floor(p.z / d),
    ].join();
    if (!blocks.has(key)) blocks.set(key, []);
    blocks.get(key).push(part);
  }
  for (const list of blocks.values()) group.add(assemble(list));
  return group;
}
