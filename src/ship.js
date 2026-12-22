import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { Kit } from "./kit.js";
import { person as figure, looks, skins, hairs, wardrobe } from "./crew.js";

// Metres. Bow to -X, dorsal +Y. The camera looks into the +Z cut.
const pi = Math.PI,
  tau = 2 * pi,
  { sin, cos } = Math,
  V = (...a) => new T.Vector3(...a);
const white = 0xf0f0db,
  skin = 0xced7d9,
  silver = 0xaabac3,
  seam = 0x849aa6,
  steel = 0x546b7b,
  dark = 0x233440,
  black = 0x101923,
  red = 0xcf302a,
  wine = 0x922829,
  orange = 0xff9235,
  brass = 0xde9b49,
  copper = 0xb56231,
  blue = 0x218dba,
  teal = 0x268a87,
  glow = 0x77efff,
  lamp = 0xfff1bd,
  fire = 0xff5434,
  mint = 0x57ffab;
const lit = new Set([glow, lamp, fire, mint]);
const cube = new T.BoxGeometry(),
  pipe = new T.CylinderGeometry(1, 1, 1, 16),
  ball = new T.SphereGeometry(1, 24, 16),
  up = V(0, 1, 0);
const enamel = new T.MeshPhongMaterial({
  shininess: 24,
  specular: 0x18191d,
  side: T.DoubleSide,
});
const lamps = new T.MeshBasicMaterial({ side: T.DoubleSide });
const paint = enamel.clone();
paint.vertexColors = true;
const light = lamps.clone();
light.vertexColors = true;

export function buildShip() {
  const ship = new T.Group(),
    groups = {},
    batches = new Map(),
    surfaces = new Map(),
    cells = new Map(),
    near = new T.Group(),
    far = new T.Group();
  let layer,
    frame = new T.Matrix4(),
    crew = 0;
  function use(key) {
    if (!groups[key]) {
      groups[key] = new T.Group();
      ship.add(groups[key]);
    }
    layer = groups[key];
  }
  function local(x, y, z, angle, fn) {
    const before = frame;
    frame = frame
      .clone()
      .multiply(new T.Matrix4().makeRotationY(-angle).setPosition(x, y, z));
    fn();
    frame = before;
  }
  function part(g, c, p, s, q = new T.Quaternion()) {
    const key = [layer.id, g.id, lit.has(c)].join("/");
    if (!batches.has(key))
      batches.set(key, { g, parent: layer, lit: lit.has(c), list: [] });
    batches
      .get(key)
      .list.push([
        new T.Matrix4().compose(p, q, s).premultiply(frame),
        new T.Color(c),
      ]);
  }
  function box(x, y, z, a, b, d, c, tilt = 0) {
    part(
      cube,
      c,
      V(x, y, z),
      V(a, b, d),
      new T.Quaternion().setFromAxisAngle(V(0, 0, 1), tilt),
    );
  }
  function orb(x, y, z, a, b, d, c) {
    part(ball, c, V(x, y, z), V(a, b, d));
  }
  function rod(a, b, r, c, rect = 0) {
    const u = V(...a),
      v = V(...b),
      d = v.clone().sub(u);
    part(
      rect ? cube : pipe,
      c,
      u.lerp(v, 0.5),
      V(r, d.length(), rect || r),
      new T.Quaternion().setFromUnitVectors(up, d.normalize()),
    );
  }
  function cyl(x, y, z, r, h, c) {
    rod([x, y - h / 2, z], [x, y + h / 2, z], r, c);
  }
  function tube(x, end, y, z, r, c) {
    rod([x, y, z], [end, y, z], r, c);
  }
  function surface(g, c) {
    g.applyMatrix4(frame);
    const rgb = new T.Color(c),
      colors = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) rgb.toArray(colors, i);
    g.setAttribute("color", new T.BufferAttribute(colors, 3));
    const k = layer.id + "-" + lit.has(c);
    if (!surfaces.has(k))
      surfaces.set(k, {
        parent: layer,
        mat: lit.has(c) ? light : paint,
        list: [],
      });
    surfaces.get(k).list.push(g);
  }
  // Turn a profile [axial coordinate, radius] around Y (disc) or X (drive).
  function turn(
    axis,
    x,
    y,
    z,
    profile,
    c,
    start = 0,
    end = tau,
    n = Math.max(6, Math.ceil((end - start) * 16)),
  ) {
    let points = [],
      ix = [];
    for (let j = 0; j < profile.length - 1; j++) {
      let k = points.length / 3;
      for (let i = 0; i <= n; i++) {
        const a = start + ((end - start) * i) / n;
        for (const [s, r] of profile.slice(j, j + 2))
          points.push(
            ...(axis === "x"
              ? [x + s, y + r * cos(a), z + r * sin(a)]
              : [x + r * cos(a), y + s, z + r * sin(a)]),
          );
        if (i) {
          const t = k + i * 2;
          ix.push(t - 2, t - 1, t, t, t - 1, t + 1);
        }
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    g.setIndex(ix);
    g.computeVertexNormals();
    surface(g, c);
  }
  function band(axis, x, y, z, r, w, h, c, ...arc) {
    turn(
      axis,
      x,
      y,
      z,
      [
        [-h / 2, r - w],
        [-h / 2, r],
        [h / 2, r],
        [h / 2, r - w],
        [-h / 2, r - w],
      ],
      c,
      ...arc,
    );
  }
  function decal(
    text,
    x,
    y,
    z,
    w,
    h,
    angle = 0,
    top = false,
    color = "#17202a",
  ) {
    const cv = document.createElement("canvas");
    cv.width = 1024;
    cv.height = 160;
    const g = cv.getContext("2d");
    g.fillStyle = color;
    g.font = "bold 128px Arial, sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(text, 512, 85, 1000);
    const tex = new T.CanvasTexture(cv);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
      }),
    );
    m.rotation.order = "YXZ";
    m.rotation.y = angle;
    if (top) m.rotation.x = -pi / 2;
    m.position.set(x, y, z);
    m.applyMatrix4(frame);
    layer.add(m);
  }
  // Close-up geometry sits in 16 m cells, so rooms outside the view are culled.
  function fine(x, y, z, fn) {
    const p = V(x, y, z).applyMatrix4(frame),
      key = [p.x, p.y].map((v) => Math.floor(v / 16)).join();
    if (!cells.has(key)) cells.set(key, new Kit());
    const kit = cells.get(key);
    kit.frame = frame.clone();
    fn(kit);
  }
  // From afar a person is a handful of solids; up close, the full figure.
  function person(x, y, z, wear, turn = 0, options = {}) {
    const id = options.id ?? crew++,
      who = looks[id % looks.length],
      { top, legs } = wardrobe[wear],
      seat = options.pose === "sit" ? (options.seat ?? 0.45) : 0,
      hip = seat ? seat + 0.09 : options.pose === "kneel" ? 0.5 : 0.9,
      home = layer;
    fine(x, y, z, (kit) =>
      figure(kit, x, y, z, turn, { ...options, id, wear }),
    );
    layer = far;
    local(x, y, z, -turn, () => {
      box(0, hip + 0.28, 0, 0.4, 0.6, 0.27, top);
      orb(0, hip + 0.7, 0, 0.12, 0.15, 0.13, skins[who.skin]);
      orb(0, hip + 0.77, -0.03, 0.13, 0.1, 0.13, hairs[who.tone]);
      for (const d of [-1, 1]) {
        box(d * 0.25, hip + 0.26, 0.04, 0.1, 0.56, 0.14, top);
        if (seat) box(d * 0.1, hip - 0.01, 0.22, 0.16, 0.16, 0.5, legs);
        box(d * 0.1, hip / 2, seat ? 0.42 : 0, 0.16, hip, 0.18, legs);
      }
    });
    layer = home;
  }
  const relaxed = [-0.25, 0.86, 0.07];
  const idle = [
    [
      0.5,
      {
        hands: [relaxed, [0.1, 1.08, 0.3]],
        hold: [null, "tablet"],
        head: [0.35, 0.1],
      },
    ],
    [1.2, { pose: "walk" }],
    [-0.35, { head: [0, -0.3] }],
    [-1, { pose: "carry", both: "crate" }],
    [
      0.3,
      {
        hands: [relaxed, [0.1, 1.1, 0.3]],
        hold: [null, "mug"],
        head: [0, 0.3],
      },
    ],
  ];
  function consoleAt(x, y, z, w) {
    box(x, y + 0.51, z, w, 1, 0.62, steel);
    box(x, y + 1.08, z, w, 0.18, 0.72, black);
    box(x, y + 1.52, z - 0.28, w, 0.85, 0.14, dark);
    for (let k = 0; k < 4; k++) {
      box(
        x + (w * (k - 1.5)) / 4.3,
        y + 1.54,
        z - 0.2,
        w * 0.187,
        0.53,
        0.04,
        [blue, teal, black, blue][k],
      );
      box(
        x + (w * (k - 1.5)) / 4.3,
        y + 1.6,
        z - 0.169,
        w * 0.12,
        0.065,
        0.03,
        [glow, lamp, fire, mint][k],
      );
      box(
        x + (w * (k - 1.5)) / 4.3,
        y + 1.19,
        z + 0.18,
        w * 0.13,
        0.05,
        0.12,
        k % 2 ? fire : lamp,
      );
    }
  }
  function chair(x, y, z) {
    cyl(x, y + 0.33, z, 0.14, 0.66, silver);
    box(x, y + 0.63, z, 0.84, 0.22, 0.8, red);
    box(x + 0.37, y + 1, z, 0.16, 0.85, 0.8, wine, 0.1);
  }
  function cabin(w, h, i) {
    box(0, h * 0.5, -3.1, w, h, 0.18, i % 3 ? seam : steel);
    box(-w / 2, h * 0.5, -1.55, 0.19, h, 3.2, white);
    box(-w / 2, h * 0.5, 0.05, 0.26, h, 0.14, red);
    box(0, h - 0.26, -1.5, w * 0.62, 0.09, 0.32, i % 4 ? lamp : glow);
    box(0, h - 0.49, -2.95, w, 0.14, 0.08, red);
    box(w * 0.28, 1.12, -2.94, 1.52, 2.24, 0.12, dark);
    box(w * 0.28, 1.06, -2.85, 1.27, 2.1, 0.08, i % 2 ? red : teal);
    box(w * 0.28, 1, -2.77, 0.05, 2, 0.07, black);
    if (i % 7 === 3) {
      // transporter pads
      for (let j = 0; j < 3; j++) {
        let x = -1.84 + j * 1.42;
        cyl(x, 0.13, -1.35, 0.64, 0.22, brass);
        cyl(x, 0.27, -1.35, 0.5, 0.06, glow);
        cyl(x, 2.73, -1.35, 0.54, 0.15, white);
        cyl(x, 2.63, -1.35, 0.46, 0.08, lamp);
      }
      for (let j = 0; j < 12; j++)
        box(
          -2.54 + j * 0.316,
          1.37,
          -2.72,
          0.12,
          2.25,
          0.2,
          j % 2 ? brass : copper,
        );
    } else if (i % 7 === 5) {
      // briefing room
      cyl(-0.44, 0.42, -1.57, 0.22, 0.84, steel);
      cyl(-0.44, 0.88, -1.57, 1.01, 0.13, white);
      box(-0.57, 1.07, -1.6, 0.49, 0.3, 0.11, dark);
      box(-0.57, 1.07, -1.53, 0.39, 0.2, 0.03, blue);
      chair(0.88, 0, -1.5);
      local(-1.84, 0, -1.5, pi, () => chair(0, 0, 0));
      box(-0.7, 1.88, -2.83, 2.6, 1.03, 0.17, black);
      box(-0.7, 1.88, -2.72, 2.3, 0.83, 0.07, blue);
      orb(-0.75, 1.9, -2.66, 0.37, 0.37, 0.08, glow);
    } else if (i % 4 === 0) {
      for (let k = -1; k <= 1; k++) {
        cyl(k * 1.18, 0.94, -1.4, 0.48, 1.8, teal);
        cyl(k * 1.18, 1.88, -1.4, 0.52, 0.14, brass);
        cyl(k * 1.18, 0.4, -1.4, 0.5, 0.12, glow);
      }
    } else if (i % 4 === 1) {
      box(-0.6, 0.54, -1.74, 2.54, 0.86, 1.26, steel);
      box(-0.6, 1, -1.74, 2.6, 0.23, 1.3, white);
      box(-1.52, 1.2, -1.74, 0.6, 0.2, 1.05, blue);
      box(-0.85, 1.89, -2.93, 1.51, 0.58, 0.12, black);
      box(-0.9, 1.89, -2.83, 1.18, 0.09, 0.08, mint);
    } else {
      consoleAt(-0.65, 0, -2.1, 2.54);
      chair(0.03, 0, -0.86);
    }
    if (i % 3 === 0) {
      const [turn, options] = idle[(i / 3) % idle.length];
      person(
        w * 0.29,
        0.02,
        -0.57,
        ["command", "science", "support"][(i / 3) % 3],
        turn,
        options,
      );
    }
  }
  const sx = -82,
    lo = 0.11,
    hi = 2.48;
  const saucer = [
    [-0.7, 0],
    [-0.7, 6],
    [0.3, 10],
    [2.2, 17],
    [5.5, 25],
    [8.1, 32],
    [10.5, 41],
    [11.4, 52],
    [9.9, 59],
    [10.5, 61.1],
    [12.6, 63.2],
    [16.9, 63.6],
    [17.64, 62.8],
    [18.2, 56],
    [19.5, 42],
    [21.2, 31],
    [24.1, 23],
    [26, 17],
    [26.24, 12],
    [28.5, 10.7],
    [29, 7.4],
    [31, 6.6],
    [32.4, 4.4],
    [33, 0],
  ];
  function discShell(a, b) {
    turn("y", sx, 0, 0, saucer, skin, a, b);
    for (const [y, r] of [
      [10.5, 61.2],
      [12.7, 63.25],
      [16.5, 63.63],
      [17.72, 62.7],
      [18.3, 55.5],
      [21.3, 31.1],
      [26.25, 16.1],
      [29.08, 7.5],
    ])
      band("y", sx, y, 0, r, 0.32, 0.14, seam, a, b);
    for (let i = 0; i < 144; i++) {
      let t = (i * tau) / 144;
      if (t < a || t > b) continue;
      local(sx, 0, 0, t, () => {
        if (i % 6 < 4)
          box(
            63.48,
            14.3,
            0,
            0.26,
            0.83,
            1.4,
            i % 7 === 1 ? dark : i % 5 ? lamp : glow,
          );
        if (i % 6 === 0) {
          rod([42, 19.52, 0], [62.7, 17.68, 0], 0.047, seam);
          rod([31, 21.23, 0], [42, 19.53, 0], 0.047, seam);
          box(63.67, 14.76, 0, 0.07, 3.8, 0.1, seam);
        }
        if (i % 12 === 3) box(58, 18.12, 0, 2.08, 0.12, 0.66, brass, -0.085);
      });
    }
  }
  use("skin");
  discShell(hi, tau + lo);
  use("covers");
  discShell(lo, hi);
  // Registry follows the saucer crown, each glyph tangent to its ring.
  function registry(line, r, y, w, h, step) {
    for (let i = 0; i < line.length; i++) {
      const a = pi - (i - (line.length - 1) / 2) * step;
      if (line[i] !== " ") {
        local(sx, 0, 0, a, () => {
          const old = frame;
          frame = frame
            .clone()
            .multiply(
              new T.Matrix4().makeRotationZ(-0.094).setPosition(r, y, 0),
            );
          decal(line[i], 0, 0, 0, w, h, pi / 2, true);
          frame = old;
        });
      }
    }
  }
  use("skin");
  registry("NCC-1701", 48, 19.18, 46, 11, 0.108);
  registry("U.S.S. ENTERPRISE", 38.8, 20.16, 17, 3.65, 0.052);
  for (const s of [-1, 1]) {
    orb(sx, 17.8, s * 62, 0.6, 0.5, 0.66, s > 0 ? fire : mint);
    box(-30, 18.75, s * 9, 10, 1.4, 1.3, steel, -0.1);
  }
  // Impulse vents on the aft rim.
  for (let k = -4; k <= 4; k++) {
    box(-19.7, 14.8, k * 1.6, 3.7, 3.1, 1.6, dark);
    box(-17.8, 14.8, k * 1.6, 0.1, 1.9, 1.1, fire);
  }
  use("inside");
  for (const a of [lo, hi])
    local(sx, 0, 0, a, () => {
      for (let i = 1; i < saucer.length; i++) {
        let [y, r] = saucer[i - 1],
          [yy, rr] = saucer[i];
        rod([r, y, 0], [rr, yy, 0], 0.19, red);
      }
    });
  const decks = [
    [0.1, 8],
    [3.35, 19.5],
    [6.6, 27],
    [9.85, 37],
    [13.1, 62.9],
    [16.35, 62.8],
    [19.6, 40],
    [22.85, 25],
    [26.1, 13.4],
    [29.35, 7.05],
  ];
  decks.forEach(([y, r], i) => {
    turn(
      "y",
      sx,
      y,
      0,
      [
        [-0.24, 0],
        [-0.24, r],
        [0, r],
        [0, 0],
      ],
      i % 2 ? steel : seam,
      hi,
      tau + lo,
    );
    const reach = Math.min(r, decks[i + 1]?.[1] || 0);
    for (const a of [lo, hi])
      local(sx, 0, 0, a, () => {
        box(r / 2, y - 0.14, 0, r, 0.3, 0.33, red);
        box(r / 2, y + 0.04, 0, r, 0.06, 0.29, white);
        let count = Math.floor((reach - 3) / 5.65);
        if (i < 8 && count > 0)
          for (let j = 0; j < count; j++) {
            let w = (reach - 3) / count;
            const t = 3 + (j + 0.5) * w;
            local(t, y, 0, a === hi ? pi : 0, () => cabin(w, 2.98, j + 3 * i));
          }
        if (i === 4 || i === 5)
          for (let j = 0; j < 8; j++)
            box(38 + j * 2.9, y - 0.57, 0, 1.78, 0.14, 0.28, glow);
      });
    if (i === 4)
      for (let a = hi + 0.11; a < tau; a += 0.134)
        local(sx, 0, 0, a, () => {
          box(54, y + 1.5, 0, 11, 2.92, 0.17, skin);
          box(49, y + 1.45, 0, 0.32, 2.9, 6.6, silver);
          box(49, y + 1.26, 0, 0.4, 2.43, 1.48, red);
        });
  });
  for (const s of [-1, 1]) {
    cyl(sx + s * 1.17, 14.36, -0.68, 0.92, 29, steel);
    for (let j = 0; j < 9; j++)
      cyl(sx + s * 1.17, j * 3.25 + 1.52, -0.68, 0.98, 0.24, brass);
  }
  cyl(sx, 14.5, 0.35, 0.38, 29, glow);
  // Bridge: stepped command well, perimeter panels and two helm stations.
  cyl(sx, 29.4, 0, 5.9, 0.24, steel);
  cyl(sx, 29.58, 0, 3.9, 0.18, silver);
  for (let j = 0; j < 8; j++)
    local(sx, 29.52, 0, pi + 0.2 + j * 0.392, () =>
      local(5.22, 0, 0, pi / 2, () => consoleAt(0, 0, 0, 1.92)),
    );
  chair(sx + 0.4, 29.7, 0);
  for (const s of [-1, 1]) {
    box(sx + 0.34, 30.46, s * 0.52, 0.86, 0.14, 0.26, black);
    chair(sx - 1.58, 29.7, s * 0.92);
  }
  box(sx - 2.46, 30.23, 0, 0.92, 0.83, 3.28, white);
  box(sx - 2.46, 30.73, 0, 1.12, 0.24, 3.48, black);
  for (let j = 0; j < 10; j++)
    box(
      sx - 2.42,
      30.87,
      (j - 4.5) * 0.31,
      0.43,
      0.05,
      0.17,
      j % 2 ? lamp : fire,
    );
  person(sx + 2.6, 29.67, -0.64, "command", -0.7, { ...idle[0][1], rank: 2 });
  // Command chair controls, rails and a ring of station displays.
  for (const s of [-1, 1])
    for (let j = 0; j < 4; j++)
      box(
        sx + 0.11 + j * 0.14,
        30.54,
        s * 0.52,
        0.083,
        0.045,
        0.12,
        [glow, fire, lamp, blue][j],
      );
  for (let j = 0; j < 10; j++) {
    const a = pi + 0.25 + j * 0.3;
    local(sx, 29.28, 0, a, () => {
      box(5.32, 2.03, 0, 0.14, 0.65, 1.65, black);
      box(5.23, 2.03, 0, 0.08, 0.5, 1.39, j % 3 ? blue : teal);
      for (let k = 0; k < 3; k++)
        box(
          5.18,
          1.91 + k * 0.11,
          0.1,
          0.03,
          0.039,
          0.38 + ((j + k) % 3) * 0.26,
          k === 1 ? glow : lamp,
        );
    });
  }
  band("y", sx, 30.32, 0, 3.86, 0.09, 0.1, red, 3.6, 5.78);
  for (let j = 0; j < 6; j++)
    cyl(
      sx + 3.82 * cos(3.6 + j * 0.43),
      29.98,
      3.82 * sin(3.6 + j * 0.43),
      0.047,
      0.71,
      steel,
    );

  for (let i = 0; i < 6; i++) {
    let a = (i * tau) / 6;
    cyl(
      sx + 1.5 * cos(a),
      27.75,
      1.5 * sin(a),
      0.54,
      2.69,
      i % 2 ? teal : brass,
    );
  }
  for (let i = 0; i < 3; i++)
    cyl(sx, -0.9 - i * 0.53, 0, 6 - i * 1.27, 0.65, i === 2 ? brass : steel);
  orb(sx, -2.12, 0, 2.2, 1.21, 2.2, lamp);
  // Swept dorsal connector. The skin on the near side lifts away.
  const neckX = (y) => -33 - y * 0.86;
  for (const s of [-1, 1]) {
    use(s === 1 ? "covers" : "skin");
    const pts = [-17, 11].flatMap((y) =>
      [-13.4, 13.4].flatMap((d) => [neckX(y) + d, y, s * 3.86]),
    );
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
    g.setIndex([0, 1, 2, 1, 3, 2]);
    g.computeVertexNormals();
    surface(g, skin);
    for (let i = 0; i < 8; i++) {
      const y = -14.8 + i * 3.25;
      for (let j = -2; j <= 2; j++)
        if ((i + j) % 4)
          box(
            neckX(y) + j * 4.53,
            y,
            s * 3.89,
            1.42,
            0.74,
            0.13,
            i % 3 ? lamp : dark,
          );
    }
    use("skin");
    rod(
      [neckX(-17) + s * 13.3, -17, 0],
      [neckX(11) + s * 13.3, 11, 0],
      0.67,
      silver,
      7.8,
    );
  }
  use("inside");
  for (let i = 0; i < 8; i++) {
    const y = -16.2 + i * 3.25,
      x = neckX(y);
    box(x, y, 0, 26.4, 0.24, 7.44, steel);
    box(x, y, 3.72, 26.4, 0.21, 0.2, red);
    for (let j = -2; j <= 2; j++) {
      box(x + j * 4.7 - 1.3, y + 1.53, -1, 4.5, 2.98, 0.3, teal);
      box(x + j * 4.7 - 1.3, y + 1.25, -0.79, 1.5, 2.5, 0.15, silver);
      box(x + j * 4.7 - 1.3, y + 2.74, -0.71, 1.4, 0.13, 0.22, lamp);
    }
    for (let j = -1; j <= 1; j++)
      rod(
        [x + j * 8 - 3.3, y, 3.6],
        [x + j * 8 + 0.58, y + 3.25, 3.6],
        0.22,
        brass,
      );
  }
  for (let d of [-11, -4, 4, 11])
    rod([neckX(-17) + d, -17, 3.6], [neckX(11) + d, 11, 3.6], 0.3, red);
  // Secondary hull, tapering to the flight bay.
  const ey = -31;
  const eng = [
    [-51, 0],
    [-51, 13.1],
    [-48, 15.5],
    [-41, 16.64],
    [-28, 17.1],
    [-11, 16.95],
    [8, 15.22],
    [25, 13.44],
    [41, 11.63],
    [55, 10.82],
    [60, 9.43],
    [63, 7.25],
    [63, 0],
  ];
  function engineSkin(a, b) {
    turn("x", 0, ey, 0, eng, skin, a, b);
    for (const [x, r] of eng.slice(2, -1))
      band("x", x, ey, 0, r + 0.08, 0.16, 0.18, seam, a, b);
    for (let i = 0; i < 42; i++) {
      let t = ((i + 0.5) * tau) / 42;
      if (t < a || t > b) continue;
      for (let j = 0; j < 18; j++) {
        let x = -41 + 5.36 * j;
        if (i % 3 !== 1 || j % 5 === 0 || Math.abs(cos(t)) > 0.91) continue;
        const k = eng.findIndex((p) => p[0] > x),
          [l, r] = eng[k - 1],
          [u, v] = eng[k];
        let radius = r + ((v - r) * (x - l)) / (u - l);
        orb(
          x,
          ey + radius * cos(t),
          radius * sin(t),
          0.72,
          0.41,
          0.41,
          j % 4 ? lamp : dark,
        );
      }
    }
  }
  use("skin");
  engineSkin(pi - 0.27, tau + 0.14);
  use("covers");
  engineSkin(0.14, pi - 0.27);
  use("inside");
  for (let i = 2; i < eng.length - 1; i++) {
    const [x, r] = eng[i],
      [l, v] = eng[i - 1];
    for (const s of [-1, 1])
      rod([x, ey + r * s, 1.9], [l, ey + v * s, 1.9], 0.25, red);
    band("x", x, ey, 0, r - 0.17, 0.54, 0.5, red, pi - 0.27, tau + 0.14);
  }
  for (let j = -4; j <= 4; j++) {
    const y = ey + j * 3.3,
      x = j >= 0 ? 24 : j === -4 ? 14 : 56;
    if (j === -1) {
      box(-6, y, -4, 72, 0.24, 10, steel);
      box(49, y, -4, 14, 0.24, 10, steel);
    } else if (j === 2) {
      box(-31, y, -4, 22, 0.24, 10, steel);
      box(11, y, -4, 26, 0.24, 10, steel);
    } else {
      box(
        (x - 42) / 2,
        y,
        -4,
        x + 42,
        0.24,
        j === -4 || j === 4 ? 7 : 10,
        steel,
      );
      box((x - 42) / 2, y, 1.07, x + 42, 0.28, 0.32, red);
    }
    if (j === 0 || j === -1) continue;
    const end = j < -1 ? 19 : j === 4 ? 6 : 23;
    for (let i = -39; i < end; i += 6) {
      if ((j === 1 || j === 2) && i > -22 && i < 0) continue;
      local(i, y + 0.1, 1, 0, () => cabin(6, 3, j + 8 + (i + 39) / 6));
    }
  }
  // Machinery and a two-level engineering gallery.
  for (let i = -2; i <= 2; i++) {
    let x = i * 3.1 - 11;
    cyl(x, -24.62, -2.3, 1.21, 5.8, teal);
    for (let k = 0; k < 7; k++)
      cyl(x, -27.3 + k * 0.86, -2.3, 1.25, 0.21, k % 3 ? brass : glow);
  }
  for (let k = 0; k < 2; k++) {
    rod(
      [-20, -26.6 + k * 0.68, 1.6],
      [-2, -26.6 + k * 0.68, 1.6],
      0.07,
      silver,
    );
  }
  for (let x = -20; x <= -2; x += 3) box(x, -27, 1.6, 0.1, 1.37, 0.1, brass);
  person(-14, -27.58, 0.5, "engineer", 0.4, idle[0][1]);
  person(-16, -27.58, -0.3, "engineer", 2.6, {
    pose: "kneel",
    hold: [null, "wrench"],
    palm: ["down", "side"],
  });
  for (let s of [-1, 1]) {
    tube(-47, 29, ey - 1.6, s * 2.1, 1.47, teal);
    for (let j = -44; j <= 27; j += 3.55)
      tube(j, j + 0.39, ey - 1.6, s * 2.1, 1.61, j % 2 ? brass : red);
  }
  for (let k = 0; k < 4; k++)
    tube(
      -42,
      26,
      ey - 0.56 - k * 0.73,
      3.58,
      0.19,
      [copper, glow, brass, blue][k],
    );
  for (let x = -38; x <= 10; x += 4) {
    cyl(x, -45.5, 0, 1.65, 3.34, teal);
    cyl(x, -46.1, 0, 1.73, 0.4, red);
  }
  // Navigation dish: concentric copper channels and the projecting antenna.
  use("common");
  for (let i = 0; i < 4; i++) {
    const r = 13.4 - i * 2.72;
    turn(
      "x",
      -50,
      ey,
      0,
      [
        [0, r + 0.6],
        [-4.5, r - 0.22],
        [-4.55, r - 0.69],
        [0, r - 1.2],
      ],
      i % 2 ? copper : brass,
    );
    band("x", -54.42, ey, 0, r - 0.18, 0.46, 0.3, brass);
  }
  tube(-59, -49, ey, 0, 2.23, copper);
  turn(
    "x",
    -60,
    ey,
    0,
    [
      [-2.8, 9.1],
      [-1.7, 8.8],
      [0.17, 6],
      [1.18, 3],
      [1.4, 0],
    ],
    copper,
  );
  band("x", -62.75, ey, 0, 9.18, 0.39, 0.36, brass);
  band("x", -60.25, ey, 0, 6.27, 0.23, 0.24, brass);
  tube(-69, -58, ey, 0, 0.35, brass);
  tube(-63, -59, ey, 0, 1.3, steel);
  orb(-69, ey, 0, 0.54, 0.54, 0.54, lamp);
  for (let j = 0; j < 3; j++)
    tube(-66 + j * 1.28, -65.5 + j * 1.28, ey, 0, 0.64, copper);
  for (let s of [-1, 1]) {
    use(s === 1 ? "covers" : "skin");
    box(-19, ey, 16.98 * s, 40, 0.9, 0.28, wine);
    box(-20, ey - 1.35, 16.98 * s, 38, 0.46, 0.28, red);
    decal(
      "UNITED FEDERATION OF PLANETS",
      -20,
      ey + 1.48,
      17.22 * s,
      29,
      2,
      s === 1 ? 0 : pi,
    );
  }
  use("common");
  cyl(-30, -48.6, 0, 2.93, 2.14, steel);
  orb(-30, -50.05, 0, 2.45, 1.14, 2.45, lamp);
  // Cut through the curved hangar doors and the shuttle maintenance deck.
  use("inside");
  box(42, -31, -1, 40, 0.46, 14, silver);
  box(41.25, -27.4, -7.15, 35, 7.2, 0.5, steel);
  for (let x = 25; x < 60; x += 4) {
    box(x, -25.5, -6.82, 3, 0.99, 0.21, dark);
    box(x, -25.34, -6.66, 2.62, 0.52, 0.14, glow);
    box(x, -23.61, -4.52, 2.25, 0.19, 0.45, lamp);
  }
  for (let x = 26; x <= 58; x += 4) {
    band("x", x, ey, 0, 10.36, 0.39, 0.42, red, pi, tau + 0.24);
    box(x, -30.72, 4.97, 2.24, 0.09, 0.24, lamp);
  }
  box(42, -30.69, -5.2, 36, 0.09, 0.19, brass);
  box(42, -30.69, 4.5, 36, 0.09, 0.19, brass);
  cyl(37, -30.66, 0, 5.64, 0.31, steel);
  band("y", 37, -30.48, 0, 5.36, 0.24, 0.06, brass);
  for (let i = 0; i < 3; i++) {
    const y = -32 - i * 1.21;
    band("y", 37, y, 0, 4.42, 0.4, 0.35, brass);
    cyl(37, y, 0, 1.62, 1.3, steel);
  }
  function shuttle(x, y, z, n) {
    local(x, y, z, 0, () => {
      box(0, 1.62, 0, 5.64, 1.79, 2.55, white);
      box(2.78, 1.64, 0, 0.67, 1.82, 2.52, skin, 0.25);
      box(3.1, 2.08, 0, 0.13, 0.44, 2.34, black, 0.25);
      box(0, 2.57, 0, 5.5, 0.17, 2.66, silver);
      for (const d of [-1, 1]) {
        tube(-3.21, 2.51, 0.45, d * 1.68, 0.36, silver);
        tube(2.49, 2.68, 0.45, d * 1.68, 0.31, fire);
        box(0, 0.69, 1.32 * d, 2, 0.58, 0.72, steel);
        box(0, 1.35, 1.29 * d, 5.61, 0.15, 0.04, red);
        decal("NCC-1701/" + n, 0, 1.91, 1.3 * d, 3.91, 0.83, d > 0 ? 0 : pi);
      }
    });
  }
  shuttle(37, -30.36, 0, 7);
  shuttle(51, -30.74, -2.23, 1);
  shuttle(29, -37.44, 0, 2);
  person(43, -30.77, 0.51, "support", -0.9, { pose: "carry", both: "crate" });
  person(46, -30.77, 1, "engineer", -1.1, idle[0][1]);
  for (let j = 0; j < 6; j++)
    for (let k = 0; k < 2; k++) {
      box(
        25 + j * 4,
        -39.91 + k * 1.54,
        1,
        3.64,
        1.45,
        3.5,
        k ? silver : brass,
      );
      box(25 + j * 4, -39.91 + k * 1.54, 2.8, 0.42, 1.41, 0.09, steel);
    }
  use("skin");
  for (let i = 0; i < 8; i++)
    box(63.04, -36.7 + i * 1.65, 0, 0.21, 1.56, 7.48, seam);
  box(63.25, -24.71, 0, 0.32, 0.35, 6.93, lamp);
  // Paired pylons and nacelles. Keep the far engine clad in the default view.
  for (const s of [-1, 1]) {
    const Y = 31,
      Z = 46 * s;
    const foot = [23, -23, 8 * s],
      head = [33, Y, Z];
    const at = (t, dx = 0) =>
      foot.map((v, i) => v + (head[i] - v) * t + (i ? 0 : dx));
    use(s === 1 ? "covers" : "skin");
    const p = [];
    for (const t of [0, 1])
      for (const d of [-7.5, 7.5])
        for (const off of [-1.8, 1.8]) {
          const [x, y, z] = at(t, d);
          p.push(x, y, z + off);
        }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    g.setIndex([
      0, 2, 4, 2, 4, 6, 1, 3, 5, 3, 5, 7, 0, 1, 4, 1, 4, 5, 2, 3, 6, 3, 6, 7,
    ]);
    g.computeVertexNormals();
    surface(g, skin);
    use(s === 1 ? "inside" : "farInside");
    for (const d of [-7, 7, -3, 3, 0])
      rod(
        at(0, d),
        at(1, d),
        d === 0 ? 1.62 : Math.abs(d) === 3 ? 0.63 : 0.34,
        d === 0 ? teal : Math.abs(d) === 3 ? brass : red,
      );
    for (let j = 0; j < 14; j++) {
      const t = j / 14;
      rod(at(t, -7), at(t, 7), 0.39, red);
      rod(at(t, -7), at(t + 1 / 14, 7), 0.19, brass);
      rod(at(t), at(t + 0.026), 1.82, j % 3 ? red : glow);
    }
    const profile = [
      [2, 0],
      [2, 8.41],
      [4, 9.33],
      [11, 9.38],
      [19, 9.36],
      [93, 8.09],
      [125, 7.41],
      [131, 7.65],
      [137, 6.81],
      [141, 5.52],
      [141, 0],
    ];
    function cowling(a, b) {
      turn("x", 0, Y, Z, profile, skin, a, b);
      for (let i = 0; i < 4; i++)
        band("x", 10 + i * 1.37, Y, Z, 9.48, 0.27, 0.38, steel, a, b);
      for (let [x, r] of [
        [5, 9.47],
        [19, 9.43],
        [48, 8.98],
        [93, 8.17],
        [125, 7.56],
        [132, 7.62],
      ])
        band("x", x, Y, Z, r, 0.27, 0.28, seam, a, b);
      for (let i = 0; i < 11; i++)
        band(
          "x",
          108 + i * 1.44,
          Y,
          Z,
          7.84 - i * 0.026,
          0.28,
          0.82,
          steel,
          a,
          b,
        );
    }
    use("skin");
    cowling(pi - 0.32, tau + 0.24);
    use(s === 1 ? "covers" : "skin");
    cowling(0.24, pi - 0.32);
    box(61, Y - 1.84, Z + 8.51, 78, 0.81, 0.27, wine);
    box(61, Y - 3.08, Z + 8.17, 78, 0.44, 0.29, red);
    decal("NCC-1701", 51, Y + 1.48, Z + 9.1, 26, 4.48);
    decal("NCC-1701", 51, Y + 1.48, Z - 9.1, 26, 4.48, pi);
    use("skin");
    box(79, Y + 7.99, Z, 74, 1.42, 3.34, seam, -0.018);
    box(80, Y + 8.73, Z, 69, 0.25, 1.62, steel, -0.018);
    for (let j = 0; j < 5; j++)
      box(131 + j * 1.6, Y + 6.85, Z, 1.07, 2.43, 6.94, steel, -0.08);
    use("common");
    orb(140.59, Y, Z, 4.99, 5.52, 5.52, white);
    band("x", 140.31, Y, Z, 5.94, 0.48, 1.25, steel);
    // Red collector housing and radial vanes.
    const dome = Array.from({ length: 17 }, (_, j) => [
      2.25 - 8.4 * cos((j * pi) / 32),
      8.44 * sin((j * pi) / 32),
    ]);
    use("skin");
    turn("x", 0, Y, Z, dome, 0xac341e, pi, tau);
    use(s === 1 ? "covers" : "skin");
    turn("x", 0, Y, Z, dome, 0xe74724, 0, pi);
    for (let j = 0; j < 8; j++) {
      const a = (j * tau) / 8;
      orb(
        -3.94,
        Y + 5.32 * cos(a),
        Z + 5.32 * sin(a),
        0.52,
        0.73,
        0.71,
        orange,
      );
    }
    use(s === 1 ? "inside" : "farInside");
    orb(0.51, Y, Z, 4.63, 4.62, 4.62, fire);
    orb(-1.6, Y, Z + 0.72, 2.8, 3.37, 3.56, lamp);
    for (let j = 0; j < 16; j++) {
      const a = (j * tau) / 16;
      rod([-5.8, Y, Z], [2, Y + 8.16 * cos(a), Z + 8.16 * sin(a)], 0.16, brass);
      rod(
        [2, Y + 8.16 * cos(a), Z + 8.16 * sin(a)],
        [13, Y + 2.1 * cos(a), Z + 2.1 * sin(a)],
        0.27,
        j % 2 ? lamp : orange,
      );
      rod(
        [17, Y + 1.45 * cos(a), Z + 1.45 * sin(a)],
        [21, Y + 7.66 * cos(a), Z + 7.66 * sin(a)],
        0.4,
        teal,
      );
    }
    tube(5, 138, Y, Z, 2.38, steel);
    tube(7, 16, Y, Z, 2.69, orange);
    for (let i = 0; i < 4; i++) {
      const a = (i * pi) / 2 + 0.74;
      let y = Y + 4.3 * cos(a),
        z = Z + 4.3 * sin(a);
      tube(22, 50, y, z, 2.43, teal);
      for (let j = 0; j < 5; j++)
        tube(24 + j * 5, 24.53 + j * 5, y, z, 2.57, j % 3 ? brass : glow);
    }
    for (let i = 0; i < 19; i++) {
      const x = 51 + i * 3.86,
        r = 6.76 - i * 0.047;
      band("x", x, Y, Z, r, 3.65, 2.71, i % 2 ? teal : 0x337d98);
      band("x", x - 1.07, Y, Z, r + 0.17, 0.6, 0.44, brass);
      band("x", x + 1.18, Y, Z, r + 0.11, 0.5, 0.21, glow);
    }
    for (let x = 3; x < 138; x += 9.56) {
      const r = 9 - Math.max(0, x - 19) * 0.018;
      band("x", x, Y, Z, r, 0.53, 0.58, red, pi - 0.3, tau + 0.22);
    }
    for (let s of [-1, 1]) {
      rod([3, Y + s * 8.69, Z + 2], [133, Y + s * 6.83, Z + 2], 0.32, red);
      rod(
        [16, Y + s * 6.32, Z + 4.5],
        [123, Y + s * 4.86, Z + 4.5],
        0.26,
        brass,
      );
    }
    for (let i = -1; i <= 1; i++)
      tube(49, 126, Y + i * 0.61, Z + 6.98, 0.19, i === 0 ? glow : copper);
    tube(124, 136, Y, Z, 4.16, teal);
    for (let j = 0; j < 5; j++)
      tube(125 + j * 2, 126 + j * 2, Y, Z, 4.66, steel);
  }
  // Batch by visibility layer, primitive and shading instead of issuing one draw per detail.
  for (const { g, parent, lit, list } of batches.values()) {
    const m = new T.InstancedMesh(g, lit ? lamps : enamel, list.length);
    list.forEach(([mat, color], i) => {
      m.setMatrixAt(i, mat);
      m.setColorAt(i, color);
    });
    parent.add(m);
  }
  for (const { parent, mat, list } of surfaces.values())
    parent.add(new T.Mesh(mergeGeometries(list), mat));
  for (const kit of cells.values()) near.add(kit.build());
  groups.inside.add(near, far);
  return {
    ship,
    // Full figures and fittings only when they are large enough to see.
    detail(close) {
      near.visible = close;
      far.visible = !close;
    },
    show(mode) {
      groups.farInside.visible = mode === "frame";
      groups.inside.visible = mode !== "hull";
      groups.covers.visible = mode === "hull";
      groups.skin.visible = mode !== "frame";
    },
  };
}
