import * as T from "three";
import { facets, forge, lathe } from "./kit.js";
import {
  PI,
  Q,
  cream,
  bone,
  steel,
  silver,
  dark,
  black,
  charcoal,
  red,
  light,
  cyan,
  mint,
  orange,
  keys,
  sign,
} from "./fittings.js";
import { plant } from "./science.js";

// Two lifts climb through the middle of the saucer. Their shafts are cut open like everything on
// this side. Under the bridge a car can cross over to a third, short shaft that ends behind the
// captain's chair. No ropes: copper coils along the back of a shaft carry the cars.
export const CUT = [0.11, 2.48]; // The open wedge of the saucer, radians from aft towards port.
export const HUB = 2.8; // Landings take the place of the deck inside this radius.
const X = 1.17,
  Z = -0.68,
  IN = 0.98,
  OUT = 1.04,
  CAR = 0.82,
  STOREY = 3.25,
  deg = PI / 180;
const brass = 0xb9853f,
  copper = 0xa45c36,
  night = 0x3a4a57,
  sea = 0x2f6168,
  sand = 0xc9bda6,
  cool = 0xd3ecff;

// ---------------------------------------------------------------- shapes
/** An outline drawn on the deck, `h` thick and standing on y = 0. */
const cast = (outline, h) =>
  new T.ExtrudeGeometry(outline, {
    depth: h,
    bevelEnabled: false,
    curveSegments: facets(36, 9),
  })
    .rotateX(Q)
    .translate(0, h, 0);
/** Part of a tube between two radii. Angles are degrees from +X towards +Z. */
function ring(r, R, h, from = 0, to = 360) {
  const s = new T.Shape(),
    a = from * deg,
    b = to * deg;
  s.absarc(0, 0, R, a, b, false);
  if (to - from >= 360)
    s.holes.push(new T.Path().absarc(0, 0, r, 0, 2 * PI, true));
  else {
    s.absarc(0, 0, r, b, a, true);
    s.closePath();
  }
  const g = cast(s, h),
    p = g.attributes.position,
    n = g.attributes.normal;
  // Walls are round, not faceted.
  for (let i = 0; i < p.count; i++) {
    if (Math.abs(n.getY(i)) > 0.5) continue;
    const x = p.getX(i),
      z = p.getZ(i),
      l = Math.hypot(x, z),
      side = (n.getX(i) * x + n.getZ(i) * z) / l;
    if (Math.abs(side) > 0.9)
      n.setXYZ(i, (Math.sign(side) * x) / l, 0, (Math.sign(side) * z) / l);
  }
  return g;
}
const rings = (list) => {
  for (const [name, ...size] of Object.entries(list))
    forge(name, () => ring(...size[0]));
};
const spot = (a, r = HUB) => new T.Vector2(r * Math.cos(a), r * Math.sin(a));
// The free edge of a landing swings out in front of the shafts.
const edge = () =>
  new T.QuadraticBezierCurve(
    spot(CUT[0]),
    new T.Vector2(0.9, 2.62),
    spot(CUT[1]),
  );
/** The same edge, moved `by` metres towards the shafts. */
function inset(by, n = 24) {
  const c = edge();
  return c.getPoints(n).map((p, i) => {
    const t = c.getTangent(i / n);
    return new T.Vector2(p.x - t.y * by, p.y + t.x * by);
  });
}
function floor(holes) {
  const s = new T.Shape();
  s.absarc(0, 0, HUB, CUT[1], 2 * PI + CUT[0], false);
  // It ends inside its painted edge.
  for (const p of inset(0.07)) s.lineTo(p.x, p.y);
  if (holes)
    for (const x of [-X, X])
      s.holes.push(new T.Path().absarc(x, Z, OUT, 0, 2 * PI, true));
  return s;
}
const border = (width) => new T.Shape([...inset(0), ...inset(width).reverse()]);
forge("landing", () => cast(floor(true), 0.22));
forge("landing-top", () => cast(floor(true), 0.02));
forge("landing-base", () => cast(floor(false), 0.24));
forge("landing-rim", () => cast(border(0.17), 0.3));
forge("landing-lip", () => cast(border(0.15), 0.06));
const wall = [CUT[1] / deg, 360 + CUT[0] / deg];
rings({
  "lobby-wall": [2.62, 2.93, 2.94, ...wall],
  "lobby-skirt": [2.585, 2.63, 0.17, wall[0] + 1, wall[1] - 1],
  "lobby-band": [2.6, 2.63, 0.13, wall[0] + 1, wall[1] - 1],
  "lobby-foot": [2.92, 2.96, 0.17, wall[0] + 1, wall[0] + 75],
  "lobby-clip": [2.92, 3.09, 0.045, 152, 169],
  "lobby-cove": [2.55, 2.63, 0.035, wall[0] + 2, wall[1] - 2],
  "shaft-shell": [IN, OUT, STOREY, 163, 377],
  "shaft-head": [IN + 0.005, OUT + 0.055, 0.21, 12, 168],
  "shaft-line": [IN + 0.02, OUT + 0.03, 0.018, 18, 162],
  "shaft-collar": [OUT, OUT + 0.085, 0.016],
  "shaft-rib": [IN - 0.03, IN, 0.07, 168, 372],
  "shaft-leaf": [OUT - 0.028, OUT - 0.012, 2.2, 0, 71],
  "shaft-rail": [OUT - 0.034, OUT - 0.004, 0.09, 0, 71],
  "car-shell": [CAR - 0.035, CAR, 1.9, 159, 381],
  "car-band": [CAR - 0.02, CAR + 0.028, 0.055],
  "car-leaf": [CAR - 0.022, CAR - 0.01, 1.8, 0, 67],
  "car-rail": [CAR - 0.028, CAR - 0.002, 0.045, 0, 67],
  crown: [IN, OUT, 0.08],
  housing: [0.915, 0.965, 2.05, 156, 384],
  "housing-head": [0.92, 1.01, 0.19, 24, 156],
  "housing-line": [0.93, 0.99, 0.018, 30, 150],
  "housing-leaf": [0.925, 0.94, 2.02, 0, 60],
});
forge("car-bowl", () =>
  lathe(
    [
      [0.02, -0.4],
      [0.3, -0.385],
      [0.58, -0.29],
      [0.76, -0.13],
      [CAR, 0],
    ],
    56,
  ),
);
forge("car-dome", () =>
  lathe(
    [
      [CAR, 0],
      [0.79, 0.12],
      [0.66, 0.27],
      [0.4, 0.375],
      [0.02, 0.41],
    ],
    56,
  ),
);

// ---------------------------------------------------------------- parts
/** Work at a point of a circle, local +Z towards its centre. */
const inward = (k, angle, r, y, fn) => {
  const a = angle * deg;
  k.at(r * Math.cos(a), y, r * Math.sin(a), -a - Q, fn);
};
const turned = (k, by, fn) => k.at(0, 0, 0, -by * deg, fn);
/** A pair of curved sliding doors that meet in front. `gap` 1 is wide open. */
function leaves(k, { leaf, rail, r, span, y, h, gap, frame }) {
  for (const s of [-1, 1])
    // Each leaf starts at the middle and slides back along the wall.
    turned(k, (s < 0 ? 90 - span : 90) + s * gap * (span - 4), () => {
      k.form(leaf, 0, y, 0, 0x16262e, 0, "glass");
      if (rail)
        for (const v of [y, y + h - 0.05])
          k.form(rail, 0, v, 0, frame, 0, "metal");
      for (const a of [1, span - 1])
        inward(k, a, r, y + h / 2, () =>
          k.slab(0, 0, 0, 0.035, h, 0.032, frame, 0, "metal"),
        );
      inward(k, s < 0 ? span - 7 : 7, r + 0.03, y + 1.03, () =>
        k.rod(0, 0, 0, 0.011, 0.42, silver, 0, "metal"),
      );
    });
}
/** One car, standing on y with its doors towards local +Z. */
function car(k, y, gap, passengers) {
  k.at(0, y, 0, 0, () => {
    k.form("car-bowl", 0, 0, 0, cream);
    k.form("car-dome", 0, 1.9, 0, cream);
    k.form("car-shell", 0, 0, 0, cream);
    for (const v of [-0.03, 1.87])
      k.form("car-band", 0, v, 0, brass, 0, "metal");
    k.rod(0, 2.32, 0, 0.13, 0.05, brass, 0, "metal");
    k.rod(0, -0.4, 0, 0.17, 0.03, gap ? mint : orange, 0, "lit");
    k.rod(0, 0.012, 0, CAR - 0.04, 0.05, sea, 0, "carpet");
    k.rod(0, 1.885, 0, CAR - 0.05, 0.03, bone);
    k.put("ring", light, 0, 1.855, 0, 0.47, 0.47, 0.2, [Q, 0, 0], "lit", 3.2);
    k.lamp(0, 1.83, 0, 0.86, 0.86, light, 7, [0, -1, 0]);
    // Quilted back, a rail to hold and a column with the deck buttons.
    for (let i = -2; i <= 2; i++)
      inward(k, 270 + i * 34, CAR - 0.062, 1.02, () => {
        k.pad(0, 0.24, 0, 0.42, 0.66, 0.06, sea);
        k.pad(0, -0.46, 0, 0.42, 0.6, 0.06, sea);
      });
    k.cable(
      Array.from({ length: 9 }, (_, i) => {
        const a = (194 + i * 19) * deg;
        return [0.69 * Math.cos(a), 0.94, 0.69 * Math.sin(a)];
      }),
      0.016,
      brass,
      12,
      "metal",
    );
    inward(k, 183, CAR - 0.06, 1.2, () => {
      k.box(0, 0, 0, 0.19, 0.42, 0.05, charcoal);
      k.at(0, -0.02, 0.028, [Q, 0, 0], () => keys(k, 0, 0, 0, 0.15, 0.3, 3, 5));
      k.glow(0, 0.17, 0.028, 0.12, 0.028, 0.01, gap ? mint : cyan, "box");
    });
    // Shoes run on the guide rails, a dark runner faces the coils.
    for (const a of [215, 325])
      for (const v of [0.18, 1.7])
        inward(k, a, CAR + 0.06, v, () =>
          k.box(0, 0, 0, 0.13, 0.17, 0.12, steel),
        );
    k.box(0, 0.95, -CAR - 0.02, 0.24, 1.3, 0.05, charcoal);
    leaves(k, {
      leaf: "car-leaf",
      rail: "car-rail",
      r: CAR - 0.015,
      span: 67,
      y: 0.05,
      h: 1.8,
      gap,
      frame: brass,
    });
    passengers?.();
  });
}
/** Coils, rails and lights on the back wall of a shaft. */
function track(k, h) {
  k.slab(0, h / 2, -IN + 0.01, 0.34, h, 0.03, charcoal);
  for (let i = 0; i < Math.round(h / 0.36); i++)
    k.box(0, 0.18 + i * 0.36, -IN + 0.05, 0.24, 0.25, 0.05, copper, 0, "metal");
  for (const a of [215, 325])
    inward(k, a, IN - 0.03, h / 2, () => {
      k.slab(0, 0, 0, 0.1, h, 0.05, steel);
      k.slab(0, 0, 0.03, 0.03, h, 0.03, silver, 0, "metal");
    });
  for (const a of [242, 298])
    inward(k, a, IN - 0.012, h / 2, () =>
      k.glow(0, 0, 0, 0.06, h - 0.32, 0.02, cool, "slab", 0, 4.5),
    );
  k.lamp(0, h - 0.1, 0.25, 1.1, 0.7, cool, 4.5, [0, -1, -0.5]);
}
/** One storey of a shaft with its landing doors. */
function storey(k, label, gap) {
  k.form("shaft-shell", 0, 0, 0, night, 0, "wall");
  for (const y of [0.0, 1.05, 2.1, 3.0])
    k.form("shaft-rib", 0, y, 0, 0x2b3742, 0, "steel");
  track(k, STOREY);
  k.form("shaft-collar", 0, 0.04, 0, brass, 0, "metal");
  for (const a of [14, 166])
    inward(k, a, OUT, 1.29, () => {
      k.box(0, 0, 0, 0.1, 2.54, 0.15, bone);
      k.slab(0, 0, -0.078, 0.04, 2.3, 0.01, brass, 0, "metal");
    });
  k.form("shaft-head", 0, 2.33, 0, bone);
  k.form("shaft-line", 0, 2.312, 0, light, 0, "lit").coat[1] = 3;
  k.at(0, 2.436, OUT + 0.068, 0, () => sign(k, label, 0, 0, 0, 0.56, 0.1));
  leaves(k, {
    leaf: "shaft-leaf",
    rail: "shaft-rail",
    r: OUT - 0.02,
    span: 71,
    y: 0.06,
    h: 2.2,
    gap,
    frame: steel,
  });
  // Call buttons beside the doors.
  k.at(OUT + 0.02, 1.2, 0.47, 0.5, () => {
    k.box(0, 0, 0, 0.1, 0.22, 0.03, bone);
    k.glow(0, 0.045, 0.017, 0.036, 0.036, 0.01, gap ? mint : light, "box");
    k.glow(0, -0.035, 0.017, 0.036, 0.036, 0.01, gap ? light : orange, "box");
  });
}
/** The floor between and before the shafts, with the red and white edge of the cut. */
function deck(k, colour, base) {
  k.open(() => {
    if (base) k.form("landing-base", 0, -0.2, 0, steel);
    else {
      k.form("landing", 0, -0.2, 0, steel);
      k.form("landing-top", 0, 0.021, 0, colour, 0, "carpet");
    }
    k.form("landing-rim", 0, -0.29, 0, red);
    k.form("landing-lip", 0, 0.01, 0, 0xf0f0db);
  });
}
// What the whole length of the shafts shares: a light conduit and the number of the deck.
function pylon(k, number, h) {
  k.rod(0, h / 2, -0.16, 0.035, h, cyan, 0, "lit").coat[1] = 1.5;
  k.rod(0, h / 2, -0.16, 0.085, h, 0x2a4650, 0, "glass");
  for (const y of [0.1, h - 0.3])
    k.rod(0, y, -0.16, 0.11, 0.12, brass, 0, "metal");
  k.box(0, 1.2, 0.33, 0.13, 2.36, 0.05, bone);
  k.box(0, 1.74, 0.355, 0.4, 0.5, 0.05, charcoal);
  k.print("deck " + number, 0, 1.74, 0.383, 0.35, 0.45);
  k.glow(0, 1.45, 0.383, 0.35, 0.012, 0.006, light, "box");
}

// Who is under way. Heights are metres above the landing; doors open only at a stop.
const traffic = {
  1: { A: [0.34, 0, "freight"] },
  2: { B: [0.05, 0, "single"] },
  4: { B: [0.32, 0, "pair"] },
  5: { A: [0.04, 1, "arrival"] },
  6: { B: [0.36, 0, "medic"] },
  7: { A: [0.04, 0, "single"] },
};
const riders = {
  freight(k) {
    k.box(-0.26, 0.3, -0.2, 0.52, 0.5, 0.44, 0xb7c0c2);
    k.box(-0.26, 0.3, 0.024, 0.54, 0.06, 0.02, orange);
    k.box(-0.26, 0.67, -0.22, 0.44, 0.22, 0.36, sea);
    k.person(0.33, 0.04, 0.06, "support", 0.35, { id: 4, pose: "rest" });
  },
  single: (k, i) =>
    k.person(0.05, 0.04, -0.12, i === 2 ? "science" : "command", -0.2, {
      id: i === 2 ? 15 : 8,
      pose: i === 2 ? "report" : "rest",
      rank: 1,
    }),
  pair(k) {
    k.person(-0.33, 0.04, -0.1, "science", 0.42, {
      id: 11,
      pose: "report",
      rank: 1,
      head: [0.1, 0.4],
    });
    k.person(0.36, 0.04, -0.16, "support", -0.5, {
      id: 6,
      pose: "rest",
      head: [0.05, -0.35],
    });
  },
  medic: (k) =>
    k.person(0, 0.04, -0.1, "medic", 0.1, {
      id: 9,
      pose: "carry",
      both: "crate",
    }),
  arrival: (k) =>
    k.person(-0.3, 0.04, -0.3, "command", 0.15, {
      id: 0,
      pose: "rest",
      rank: 1,
    }),
};
/** Everything around the two shafts on one deck. Deck 0 is the lowest. */
export function landing(k, i) {
  const number = 10 - i,
    tint = [0xb06a3a, 0x2f7a80, 0x9b3029, 0xb98a35][i % 4],
    here = traffic[i] ?? {};
  deck(k, [0x46525e, 0x4a4650][i % 2], i === 0);
  k.form("lobby-wall", 0, 0.02, 0, i % 2 ? sand : 0xa9b2b4, 0, "wall");
  k.form("lobby-skirt", 0, 0.03, 0, dark);
  k.form("lobby-band", 0, 1.02, 0, tint);
  k.form("lobby-cove", 0, 2.66, 0, light, 0, "lit").coat[1] = 2.4;
  for (let a = wall[0] + 8; a < wall[1]; a += 13)
    inward(k, a, 2.617, 1.46, () =>
      k.slab(0, 0, 0, 0.008, 2.7, 0.006, charcoal),
    );
  // The cove washes both ends of the round wall.
  k.lamp(-1.95, 2.6, 0.55, 0.9, 0.2, light, 6, [0.25, -1, 0]);
  k.lamp(2.15, 2.6, -0.35, 0.6, 0.2, light, 6, [-0.25, -1, 0.2]);
  k.open(() => {
    for (const s of [-1, 1])
      k.glow(s * 0.86, 3.0, 1.0, 1.1, 0.04, 0.17, light, "slab", 0, 5);
  });
  pylon(k, number, STOREY);
  [
    ["A", -X],
    ["B", X],
  ].forEach(([name, x]) =>
    k.at(x, 0, Z, 0, () => {
      const [y, gap, who] = here[name] ?? [];
      storey(k, "LIFT  " + name, gap ?? 0);
      if (who) car(k, y, gap, () => riders[who](k, i));
      if (i === 0) {
        // Buffers at the foot of the shaft.
        k.rod(0, 0.14, 0, 0.5, 0.2, charcoal, 0, "rubber");
        k.rod(0, 0.32, 0, 0.26, 0.24, orange);
      }
    }),
  );
  if (i % 3) plant(k, 2.2, 0.04, 0.3, i + 5, 1.5);
  else plant(k, -1.72, 0.04, 1.16, i + 2, 1.7);
  // Service pipes climb the outside of the round wall.
  k.form("lobby-foot", 0, 0.01, 0, dark);
  [
    [154, 0.05, 0xb06a3a, "matte"],
    [158, 0.05, 0x2f7a80, "matte"],
    [162.5, 0.075, silver, "metal"],
    [167, 0.032, brass, "metal"],
  ].forEach(([a, r, colour, finish]) =>
    inward(k, a, 3.0 + r * 0.4, 1.5, () =>
      k.rod(0, 0, 0, r, 3.0, colour, 0, finish),
    ),
  );
  for (const y of [0.55, 1.6, 2.6]) k.form("lobby-clip", 0, y, 0, steel);
  if (i === 5) {
    k.mark("shafts", [0.25, 0.1, 0.2], [-0.2, 0.125, 1], 8.2);
    k.person(-1.05, 0.045, 0.98, "science", 0.28, {
      id: 14,
      pose: "walk",
      rank: 1,
    });
    k.person(1.12, 0.045, 0.98, "support", -2.6, {
      id: 1,
      pose: "report",
      head: [0.2, 0.1],
    });
  }
  if (i === 4)
    k.person(-0.95, 0.045, 0.86, "command", 2.75, {
      id: 3,
      pose: "rest",
      rank: 2,
    });
  if (i === 2)
    k.person(-1.3, 0.045, 0.85, "engineer", 2.9, { id: 12, pose: "stand" });
  if (i === 7)
    k.person(0.95, 0.045, 0.85, "medic", -2.7, { id: 5, pose: "report" });
}
// The short shaft to the bridge, seen from the middle of the saucer.
const BRIDGE = [4.43, -0.785],
  FACE = -0.807;
/** The level under the bridge: cars leave one shaft here and cross over to the next. */
export function crossover(k) {
  const top = 2.98,
    dx = BRIDGE[0] - X,
    dz = BRIDGE[1] - Z,
    length = Math.hypot(dx, dz);
  deck(k, 0x46525e, false);
  pylon(k, 2, top);
  for (const [x, z] of [[-X, Z], [X, Z], BRIDGE])
    k.at(x, 0, z, 0, () => {
      for (const a of [48, 132, 228, 312])
        inward(k, a, (IN + OUT) / 2, top / 2, () => {
          k.rod(0, 0, 0, 0.036, top, steel, 0, "metal");
          k.rod(0, -top / 2 + 0.05, 0, 0.075, 0.1, dark);
        });
      for (const y of [0.03, 2.62]) k.form("crown", 0, y, 0, brass, 0, "metal");
      k.lamp(0, 2.6, 0, 1.2, 1.2, cool, 2.4, [0, -1, 0]);
    });
  // Hoisting gear closes the first shaft.
  k.at(-X, 0, Z, 0, () => {
    k.rod(0, 2.36, 0, 0.62, 0.34, 0x2f7a80);
    for (const y of [2.24, 2.48])
      k.rod(0, y, 0, 0.645, 0.05, brass, 0, "metal");
    k.rod(0, 2.12, 0, 0.3, 0.16, copper, 0, "metal");
  });
  // Rails, sleepers and coils of the crossing, with a car half-way.
  k.at(X + dx / 2, 0, Z + dz / 2, -Math.atan2(dz, dx), () => {
    for (const s of [-1, 1]) {
      k.box(0, 0.15, s * 0.44, length, 0.1, 0.09, steel);
      k.slab(0, 0.215, s * 0.44, length, 0.03, 0.04, silver, 0, "metal");
      k.box(0, 2.86, s * 0.3, length, 0.1, 0.08, steel);
      k.glow(0, 0.12, s * 0.52, length - 0.3, 0.05, 0.02, cyan, "slab", 0, 2);
    }
    for (let i = 0; i < 7; i++) {
      const x = -length / 2 + 0.23 + i * 0.467;
      k.slab(x, 0.07, 0, 0.12, 0.06, 1.12, dark);
      k.box(x + 0.23, 0.09, 0, 0.27, 0.06, 0.26, copper, 0, "metal");
      if (i % 2) k.slab(x, 2.93, 0, 0.1, 0.05, 0.9, dark);
    }
    k.at(0.08, 0, 0, Math.atan2(dz, dx), () =>
      car(k, 0.6, 0, () => {
        k.person(-0.3, 0.04, -0.1, "command", 0.3, {
          id: 13,
          pose: "rest",
          rank: 1,
        });
        k.person(0.34, 0.04, -0.1, "engineer", -0.35, {
          id: 10,
          pose: "report",
        });
      }),
    );
  });
  // Accumulators for the coils stand along the back.
  [196, 222, 248, 274, 300].forEach((a, i) =>
    inward(k, a, 3.62, 0, () => {
      k.rod(0, 1.32, 0, 0.5, 2.56, i % 2 ? 0x2b7f7c : 0xb9853f);
      for (const y of [0.12, 0.8, 1.84, 2.52])
        k.rod(0, y, 0, 0.525, 0.09, i % 2 ? brass : 0x33424f, 0, "metal");
      k.rod(0, 2.68, 0, 0.2, 0.2, steel, 0, "metal");
    }),
  );
  k.open(() => {
    for (const x of [-1.2, 1.4])
      k.glow(x, 2.95, 0.9, 1.3, 0.04, 0.17, light, "slab", 0, 5);
    k.glow(3.4, 2.95, 0.05, 1.3, 0.04, 0.17, light, "slab", 0, 5);
  });
  k.person(0.35, 0.045, 1.05, "engineer", 1.0, {
    id: 2,
    pose: "scan",
  });
}
/** Where the third shaft arrives: at the back of the bridge, turned towards the captain. */
export function arrival(k) {
  k.mark("lift", [3.3, 1.03, -0.45], [-0.6, 0.13, 0.8], 4.3);
  // Lamps light only their own set: this is the soft dome light the bridge has, too.
  k.lamp(0.3, 3.9, -0.5, 6, 4.6, 0xfff0dc, 1.5);
  k.lamp(1.6, 2.9, 2.6, 3, 1.2, 0xffeedd, 2.4, [0.4, -0.55, -0.72]);
  k.at(BRIDGE[0], 0, BRIDGE[1], FACE, () => {
    k.form("housing", 0, -0.15, 0, 0x4a5563, 0, "wall");
    for (const y of [0.28, 1.02])
      for (const a of [180, 216, 252, 288, 324, 360])
        inward(k, a, 0.968, y, () =>
          k.box(0, 0, 0, 0.44, 0.6, 0.012, 0x3a4350),
        );
    for (const a of [24, 156])
      inward(k, a, 0.955, 1.02, () => {
        k.box(0, 0, 0, 0.12, 2.36, 0.16, bone);
        k.slab(0, 0, -0.083, 0.045, 2.2, 0.01, brass, 0, "metal");
      });
    k.form("housing-head", 0, 2.02, 0, bone);
    k.form("housing-line", 0, 2.003, 0, light, 0, "lit").coat[1] = 3;
    k.at(0, 2.115, 1.024, 0, () => sign(k, "LIFT  C", 0, 0, 0, 0.56, 0.1));
    k.rod(0, 0.006, 0, 1.0, 0.014, brass, 0, "metal");
    leaves(k, {
      leaf: "housing-leaf",
      r: 0.932,
      span: 60,
      y: 0,
      h: 2.0,
      gap: 1,
      frame: 0x2f7a80,
    });
    car(k, 0.02, 1);
    k.at(0.94, 1.18, 0.5, 0.55, () => {
      k.box(0, 0, 0, 0.1, 0.22, 0.03, bone);
      k.glow(0, 0.045, 0.017, 0.036, 0.036, 0.01, mint, "box");
      k.glow(0, -0.035, 0.017, 0.036, 0.036, 0.01, light, "box");
    });
  });
  k.person(3.36, 0.003, 0.3, "engineer", FACE - 0.1, {
    id: 14,
    pose: "walk",
    head: [0.02, -0.12],
  });
}
