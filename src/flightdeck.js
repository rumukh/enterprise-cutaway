import * as T from "three";
import { forge } from "./kit.js";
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
  ruby,
  orange,
  light,
  mustard,
  cyan,
  mint,
  aqua,
  chair,
  monitor,
  sign,
  locker,
  caseBox,
  door,
  keys,
} from "./fittings.js";

// Side view of the shuttle, bow to +X: a flat roof, a raked windscreen and a blunt chin.
const outline = (grow = 0) => {
  const s = new T.Shape();
  [
    [-2.86, 0.6],
    [-2.86, 2.52],
    [-2.62, 2.8],
    [2.36, 2.8],
    [2.68, 2.72],
    [3.17, 1.72],
    [3.24, 1.16],
    [3.02, 0.6],
  ].forEach(([x, y], i) =>
    s[i ? "lineTo" : "moveTo"](
      x - Math.sign(x) * grow,
      y < 1 ? y + grow : y > 2.5 ? y - grow : y,
    ),
  );
  s.closePath();
  return s;
};
const extruded = (shape, depth, bevel) =>
  new T.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 4,
    curveSegments: 6,
  });
const tube = (depth, bevel) => {
  const s = outline();
  s.holes.push(new T.Path(outline(0.095).getPoints().reverse()));
  return extruded(s, depth, bevel);
};
forge("shuttle-shell", () => tube(2.52, 0.035).translate(0, 0, -1.26));
forge("shuttle-side", () => extruded(outline(0.02), 0.05, 0.03));
forge("shuttle-cut", () => tube(0.02, 0.004));
const RAKE = 0.456;
function runabout(k, n) {
  const open = n === 7,
    hull = 0xd3cec0;
  // The original three shuttles are still in place; the cut now goes through No. 7.
  k.form("shuttle-shell", 0, 0, 0, hull);
  k.slab(0, 0.717, 0, 5.44, 0.016, 2.4, 0x3b4650, 0, "carpet");
  k.box(-0.1, 2.845, 0, 4.7, 0.05, 1.8, hull);
  k.slab(-0.1, 2.873, 0, 4.4, 0.012, 0.5, 0xb5b2a6);
  for (const x of [-2.1, -0.8, 0.5, 1.8])
    k.slab(x, 2.8365, 0, 0.012, 0.006, 2.5, charcoal);
  // Three panes of the windscreen follow the rake of the bow.
  k.at(2.925, 2.23, 0, [0, 0, RAKE], () => {
    for (const z of [-0.8, 0, 0.8]) {
      k.box(0.012, 0, z, 0.05, 0.62, 0.72, charcoal);
      k.box(0.03, 0, z, 0.03, 0.52, 0.62, 0x101820, 0, "gloss");
    }
  });
  for (let s of [-1, 1]) {
    k.rod(-0.312, 0.41, s * 1.674, 0.336, 5.7, silver, [0, 0, Q], "steel");
    for (let j = 0; j < 7; j++)
      k.rod(-2.2 + j * 0.62, 0.41, s * 1.674, 0.3385, 0.012, charcoal, [
        0,
        0,
        Q,
      ]);
    k.rod(2.59, 0.41, s * 1.674, 0.345, 0.17, dark, [0, 0, Q]);
    k.rod(2.7, 0.41, s * 1.674, 0.32, 0.06, silver, [0, 0, Q], "metal");
    k.put(
      "dome",
      0xff5a2e,
      2.72,
      0.41,
      s * 1.674,
      0.286,
      0.204,
      0.286,
      [0, 0, -Q],
      "lit",
      1.7,
    );
    k.box(0, 0.583, 1.36 * s, 2.103, 0.401, 0.687, steel);
    k.box(-0.502, 0.425, 2.004 * s, 4.046, 0.13, 0.03, dark);
    k.slab(-0.524, 0.45, 2.021 * s, 3.241, 0.022, 0.012, bone);
    for (let j = 0; j < 6; j++)
      k.rod(-3.17 + j * 0.09, 0.41, s * 1.674, 0.351, 0.045, dark, [0, 0, Q]);
    k.rod(-3.32, 0.41, s * 1.674, 0.27, 0.05, black, [0, 0, Q]);
    for (let a of [-2.015, 1.743]) {
      k.box(a, 0.061, s * 1.674, 0.739, 0.09, 0.38, charcoal, 0, "rubber");
      k.rod(a, 0.411, s * 1.674, 0.352, 0.134, steel, [0, 0, Q], "metal");
      k.box(a, 0.13, s * 1.674, 0.2, 0.12, 0.2, silver, 0, "metal");
    }
    k.glow(
      -2.604,
      2.6,
      s * 1.315,
      0.16,
      0.06,
      0.04,
      s > 0 ? mint : orange,
      "box",
      0,
      2,
    );
    if (open && s > 0) continue;
    const Z = s * 1.302;
    k.form("shuttle-side", 0, 0, s > 0 ? 1.23 : -1.28, hull);
    k.slab(0.06, 1.21, s * 1.314, 5.86, 0.1, 0.008, red);
    k.slab(0.06, 1.115, s * 1.314, 5.9, 0.036, 0.008, mustard);
    for (let j = 0; j < 4; j++) {
      k.box(-0.31 + j * 0.636, 2.27, Z, 0.52, 0.3, 0.05, charcoal);
      k.box(
        -0.31 + j * 0.636,
        2.27,
        Z + s * 0.022,
        0.44,
        0.22,
        0.02,
        0x141d26,
        0,
        "gloss",
      );
    }
    // A two-part hatch in its gasket, with a grab handle and a tread below.
    k.box(-1.736, 1.642, Z, 1.15, 1.85, 0.05, charcoal, 0, "rubber");
    k.box(-1.736, 2.09, Z + s * 0.018, 1.1, 0.88, 0.05, hull);
    k.box(-1.736, 1.19, Z + s * 0.018, 1.1, 0.88, 0.05, hull);
    k.slab(-1.736, 1.21, Z + s * 0.044, 1.09, 0.1, 0.006, red);
    k.cable(
      [
        [-1.34, 1.5, Z + s * 0.04],
        [-1.34, 1.52, Z + s * 0.09],
        [-1.34, 1.74, Z + s * 0.09],
        [-1.34, 1.76, Z + s * 0.04],
      ],
      0.013,
      silver,
      8,
      "metal",
    );
    for (const x of [-0.95, 1.95, 2.6])
      k.slab(x, 1.7, Z + s * 0.0105, 0.01, 2.1, 0.004, 0x6b6a62);
    k.print(
      n === 7 ? "NCC-1701 / 7" : n === 1 ? "NCC-1701 / 1" : "NCC-1701 / 2",
      0.791,
      1.747,
      s * 1.3165,
      2.694,
      0.339,
      s > 0 ? 0 : PI,
    );
  }
  if (!open) return;
  k.form("shuttle-cut", 0, 0, 1.294, red);
  k.box(0.036, 2.62, 1.2, 5.3, 0.17, 0.2, hull);
  sign(k, "GALILEO", 0.067, 2.6, 1.308, 1.335, 0.158);
  k.lamp(0, 2.44, 0.2, 4.4, 0.7, light, 4.5);
  k.glow(0, 2.47, 1.137, 4.724, 0.041, 0.068, light);
  k.at(0, 0.725, 0, 0, () => {
    k.slab(0, 1.674, -1.159, 5.262, 0.066, 0.056, red);
    for (let j = 0; j < 4; j++) {
      const x = -1.597 + j * 1.059;
      if (j < 3) {
        k.box(x, 1.243, -1.142, 0.966, 0.549, 0.126, charcoal);
        k.box(x, 1.244, -1.07, 0.846, 0.443, 0.014, 0x375566);
        k.slab(x, 1.345, -1.057, 0.823, 0.06, 0.019, 0x63828c);
        k.glow(x, 1.398, -1.041, 0.744, 0.021, 0.018, 0x96c4cb);
        k.slab(x, 1.176, -1.049, 0.833, 0.041, 0.018, 0x152c3d);
      } else monitor(k, "bay", x, 1.246, -1.073, 0.976, 0.476);
      k.slab(x + 0.501, 0.859, -1.103, 0.041, 1.57, 0.084, steel);
      k.glow(x, 1.851, -0.064, 0.781, 0.041, 0.258, light);
    }
    for (const x of [-1.316, -0.247]) {
      chair(k, x, 0, -0.507, 0.243);
      chair(k, x, 0, 0.612, Q);
    }
    k.person(-1.316, 0, 0.612, "science", Q, {
      id: 3,
      pose: "sit",
      seat: 0.46,
      head: [0.306, -0.342],
      hands: [
        [-0.11, 0.784, 0.279],
        [0.108, 0.812, 0.302],
      ],
      both: "slate",
    });
    for (const s of [-1, 1]) {
      k.at(1.438, 0, 0.553 * s, Q, () => {
        chair(k, 0, 0, 0);
        k.box(0, 0.398, 0.829, 1.051, 0.791, 0.438, bone);
        k.box(0, 0.744, 0.687, 1.076, 0.106, 0.654, charcoal);
        keys(k, 0, 0.808, 0.503, 0.898, 0.194, s > 0 ? 2 : 3);
        monitor(
          k,
          s > 0 ? "target" : "course",
          0,
          1.126,
          0.879,
          0.865,
          0.454,
          0.188,
        );
        k.rod(0.467, 0.905, 0.641, 0.037, 0.252, black);
        k.put("ball", red, 0.467, 1.046, 0.641, 0.049, 0.068, 0.049);
      });
    }
    k.person(1.438, 0, 0.553, "command", Q, {
      id: 6,
      pose: "sit",
      lean: 0.164,
      seat: 0.46,
      hands: [
        [-0.196, 0.859, 0.475],
        [0.216, 0.854, 0.473],
      ],
      head: [0.153, -0.262],
    });
    k.slab(2.448, 1.591, 0, 0.132, 0.395, 2.255, black);
    k.slab(2.36, 1.584, 0, 0.058, 0.296, 2.175, 0x425361);
    locker(k, -2.312, 0.022, -0.538, 0.604, 0.762, 0.871, steel, 3);
    caseBox(k, -2.316, 0.017, 0.356, 0.464, 0.39, 0.628, 0xb77742);
    k.mark("galileo", [0, 0.864, 0.382], [0.181, 0.142, 1], 7.626);
  });
}
function serviceCart(k) {
  for (let s of [-1, 1])
    for (let t of [-1, 1]) {
      k.rod(s * 0.578, 0.119, t * 0.241, 0.121, 0.089, black, [Q, 0, 0]);
      k.rod(s * 0.578, 0.121, t * 0.244, 0.056, 0.098, silver, [Q, 0, 0]);
    }
  k.box(0, 0.243, 0, 1.474, 0.13, 0.669, steel);
  k.box(0, 0.283, 0, 1.458, 0.048, 0.687, mustard);
  for (let s of [-1, 1])
    k.bar([0.667, 0.266, s * 0.268], [0.822, 1.065, s * 0.268], 0.023, silver);
  k.bar([0.822, 1.065, -0.268], [0.822, 1.065, 0.268], 0.038, dark);
  caseBox(k, -0.242, 0.32, 0, 0.745, 0.465, 0.55, bone);
  caseBox(k, 0.349, 0.32, 0, 0.393, 0.284, 0.495, orange);
  k.print("stripes", -0.081, 0.235, 0.342, 0.73, 0.068);
}
function hangarWall(k) {
  k.slab(3.118, 3.286, -6.832, 31.813, 6.502, 0.163, steel);
  for (let j = 0; j < 8; j++) {
    const x = -10.529 + 3.812 * j;
    k.box(x, 1.376, -6.667, 3.734, 2.616, 0.159, dark);
    if (j % 3 === 0) door(k, x, 0.021, -6.506, "FLIGHT DECK", ruby, 1.713);
    else {
      k.print("vents", x, 1.328, -6.559, 3.096, 1.947);
      k.slab(x, 1.421, -6.529, 3.273, 0.173, 0.049, red);
      k.print("stripes", x, 0.371, -6.515, 3.079, 0.114);
    }
    k.box(x, 4.194, -6.539, 3.738, 2.634, 0.226, bone);
    k.box(x, 4.48, -6.396, 3.343, 1.364, 0.19, charcoal);
    for (let i = -1; i <= 1; i++) {
      k.box(x + 1.093 * i, 4.49, -6.277, 1.054, 1.154, 0.104, 0x305166);
      k.glow(x + 1.093 * i, 4.903, -6.219, 0.869, 0.084, 0.026, cyan);
      k.slab(x + 1.093 * i, 4.246, -6.209, 0.732, 0.32, 0.062, 0x243541);
      k.print(
        i === 0 ? "bay" : "patch",
        x + 1.093 * i,
        4.243,
        -6.165,
        0.662,
        0.238,
      );
    }
    k.glow(x, 5.716, -5.746, 2.574, 0.136, 0.551, light);
    k.box(x, 3.226, -5.855, 3.806, 0.142, 1.742, steel);
    k.box(x, 3.176, -4.947, 3.813, 0.24, 0.13, ruby);
    k.slab(x - 1.855, 2.962, -6.224, 0.161, 5.916, 0.901, cream);
    k.bar([x - 1.896, 4.263, -4.997], [x + 1.915, 4.263, -4.997], 0.031, red);
    for (let i = -1; i <= 1; i++)
      k.rod(x + i * 1.332, 3.763, -4.997, 0.032, 1.011, silver);
  }
  k.person(1.909, 3.298, -5.476, "support", 0.819, { id: 14, pose: "walk" });
  k.person(4.576, 3.298, -5.375, "command", -0.124, { id: 1, pose: "listen" });
}
export function flightDeck(k) {
  k.mark("loading", [7.525, 1.071, 0.722], [0.214, 0.152, 1], 6.479);
  k.mark("service", [-7.028, -5.334, 0.459], [0.103, 0.125, 1], 10.7);
  hangarWall(k);
  for (let i = 0; i < 28; i++) {
    const a = (i * PI) / 14;
    k.at(0, 0.269, 0, a, () => {
      k.slab(0, 0, 4.801, 0.536, 0.009, 0.122, mustard);
      if (!(i % 7)) k.glow(0, 0.012, 4.432, 0.386, 0.023, 0.066, light);
    });
  }
  k.print("stripes", 0, 0.271, 3.69, 5.46, 0.23, [-Q, 0, 0]);
  k.at(0, 0.266, 0, 0, () => runabout(k, 7));
  k.at(14, 0.002, -2.23, 0, () => runabout(k, 1));
  k.slab(-5.801, -6.774, 1.012, 13.341, 0.128, 5.045, steel);
  k.slab(-5.813, -6.78, 3.556, 13.33, 0.16, 0.075, red);
  for (let i = 0; i < 4; i++)
    k.print("stripes", -10.65 + i * 3.214, -6.779, 3.599, 2.276, 0.106);
  k.at(-8, -6.709, 0, 0, () => runabout(k, 2));
  // Service team and a cart beside the lip of the turntable.
  k.at(7.739, 0, 0.807, -0.177, () => serviceCart(k));
  k.person(6.142, 0, 0.553, "support", 1.089, {
    id: 2,
    pose: "carry",
    both: "crate",
    head: [0.134, -0.083],
  });
  k.person(9.014, 0, 0.781, "engineer", -1.037, {
    id: 3,
    pose: "report",
    head: [0.427, -0.08],
  });
  k.person(10.894, 0, -0.255, "support", 0.837, { id: 5, pose: "listen" });
  for (let i = 0; i < 4; i++) {
    const x = -11.366 + i * 1.158;
    caseBox(k, x, 0.011, -2.282, 1.103, 0.713, 0.897, i % 2 ? steel : mustard);
    if (i < 2) caseBox(k, x, 0.743, -2.282, 1.102, 0.619, 0.872, bone);
  }
  k.person(-8.895, 0, -1.32, "engineer", 0.981, { id: 0, pose: "walk" });
  for (let x of [6.027, 9.975, 15.887, 18.226]) {
    k.slab(x, 0.01, 3.647, 0.346, 0.019, 0.341, dark);
    k.put("cone", orange, x, 0.27, 3.647, 0.134, 0.516, 0.134);
    k.put("taper", cream, x, 0.268, 3.647, 0.082, 0.077, 0.082, [PI, 0, 0]);
  }
  for (let x of [-11, -8, 9.5, 13.5, 17.5]) {
    k.slab(x, 0.003, 0, 0.053, 0.006, 8.136, bone);
    k.print("stripes", x, 0.008, 3.984, 2.305, 0.187, [-Q, 0, 0]);
  }
  k.at(-3.539, -6.709, 0.151, -0.28, () => serviceCart(k));
  k.person(-4.429, -6.709, 1.286, "engineer", -1.913, {
    id: 9,
    pose: "reach",
    hold: [null, "wrench"],
  });
  k.person(-7.945, -6.709, 2.653, "support", 0.822, { id: 6, pose: "walk" });
}
