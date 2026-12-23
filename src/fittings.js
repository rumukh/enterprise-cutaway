import { forge, lathe, lattice, moulded, natures } from "./kit.js";

// Furniture is scaled to the people. Local +Z is the front of a cabinet or chair.
export const PI = Math.PI,
  Q = PI / 2;
export const cream = 0xe0dac6,
  bone = 0xb9c1c1,
  steel = 0x6f7d89,
  silver = 0xa9b4bb,
  dark = 0x26323c,
  charcoal = 0x16191e,
  black = 0x0b0d10,
  teak = 0x8a4c2d,
  red = 0xa82a22,
  ruby = 0x79211d,
  orange = 0xd9622f,
  mustard = 0xc08a34,
  aqua = 0x2b5c63,
  light = 0xffedc9,
  cyan = 0x79def8,
  mint = 0x87e1af;
for (const [colour, finish] of [
  [teak, "wood"],
  [steel, "steel"],
  [silver, "steel"],
  [charcoal, "plastic"],
  [black, "plastic"],
])
  natures.set(colour, finish);
const range = [0xff6a45, 0xf3c56a, 0xffefdb, 0x7fcdf0, 0x55d6b8];
const dice = (n) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

// ---------------------------------------------------------------- soft goods
const wave = (x, y) =>
  Math.sin(x * 9.1 + y * 3.7) * 0.5 +
  Math.sin(x * 4.3 - y * 11.9 + 1.7) * 0.3 +
  Math.sin(x * 23.7 + y * 17.1) * 0.2;
const step = (x, a, b) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
// A filled pillow: full in the middle, pinched at its corners, dented where a head has been.
forge("pillow", () =>
  lattice(
    40,
    24,
    (u, v) => {
      const a = u * Math.PI * 2,
        b = (v - 0.5) * Math.PI,
        lobe = (x, e) => Math.sign(x) * Math.abs(x) ** e,
        x = lobe(Math.cos(b), 0.5) * lobe(Math.cos(a), 0.45),
        z = lobe(Math.cos(b), 0.5) * lobe(Math.sin(a), 0.45),
        y =
          Math.sin(b) * (1 - 0.72 * (x * z) ** 2) -
          0.3 * Math.exp(-(x * x + z * z) * 5) * (b > 0 ? 1 : 0);
      return [x * 0.5, y * 0.5 + 0.03 * wave(x, z), z * 0.5];
    },
    true,
  ),
);
/** Bedding over a mattress: flat on top, falling over the front edge in soft pleats. */
export function cover(k, name, x, y, z, w, depth, drop, colour) {
  forge(name, () =>
    lattice(64, 34, (u, v) => {
      const across = v * (depth + drop),
        bend = 0.045,
        hang = Math.max(0, across - depth),
        over = step(across, depth - bend, depth + bend),
        X = (0.5 - u) * w,
        fold = Math.sin(X * 17 + 2.2 * Math.sin(X * 5.1)) * hang * 0.11;
      return [
        X * (1 + hang * 0.05),
        0.012 * wave(X * 0.9, across) * (1 - over) -
          (across > depth - bend
            ? Math.max(0, across - depth + bend * 0.4)
            : 0),
        Math.min(across, depth + bend * 0.3) - depth / 2 + fold + hang * 0.05,
      ];
    }),
  );
  k.form(name, x, y, z, colour, 0, "cloth");
}
// A sheet over somebody's legs. X runs from the waist to the feet, the bed is one unit wide.
forge("sheet", () =>
  lattice(72, 48, (u, v) => {
    const x = u * 1.02,
      z = (0.5 - v) * 0.93,
      tall =
        0.3 -
        0.022 * step(x, 0.05, 0.42) -
        0.034 * step(x, 0.45, 0.7) +
        0.155 * step(x, 0.68, 0.82),
      // Hips are one broad hill, legs are two.
      limb = Math.max(
        (1 - step(x, 0.2, 0.45)) * Math.exp(-((z / 0.262) ** 6)),
        Math.exp(-(((z - 0.105) / 0.118) ** 4)),
        Math.exp(-(((z + 0.105) / 0.118) ** 4)),
      ),
      gap = 0.8 - 0.32 * step(x, 0.25, 0.7),
      hump = Math.max(limb, gap * Math.exp(-((z / 0.15) ** 4))),
      feet = 1 - step(x, 0.87, 0.98),
      side = step(Math.abs(z), 0.4, 0.465);
    return [
      x,
      tall * hump * feet +
        0.012 +
        0.007 * wave(x * 1.6, z * 2) * (1 - side) +
        0.012 *
          Math.sin(x * 15 + z * 6) *
          step(hump, 0.02, 0.2) *
          (1 - step(hump, 0.5, 0.8)) -
        0.12 * side,
      z + 0.012 * Math.sin(x * 21) * side,
    ];
  }),
);
export function pillow(k, x, y, z, w, h, d, turn, colour = 0xece7da) {
  k.form("pillow", x, y, z, colour, turn, "cloth", [w, h, d]);
}

export function monitor(k, id, x, y, z, w, h, tilt = 0) {
  k.at(x, y, z, [tilt, 0, 0], () => {
    k.box(0, 0, -0.004, w + 0.09, h + 0.09, 0.072, charcoal);
    k.slab(0, 0, 0.034, w + 0.022, h + 0.022, 0.006, black, 0, "gloss");
    // The picture sits behind a raised frame.
    for (const s of [-1, 1]) {
      k.box(s * (w / 2 + 0.026), 0, 0.044, 0.03, h + 0.082, 0.026, charcoal);
      k.box(0, s * (h / 2 + 0.026), 0.044, w + 0.03, 0.03, 0.026, charcoal);
    }
    k.print(id, 0, 0, 0.0385, w, h);
    k.glow(w / 2 - 0.03, -h / 2 - 0.026, 0.0575, 0.012, 0.005, 0.003, mint);
    if (w * h > 0.09) k.lamp(0, 0, 0.06, w, h, 0x6fb6c4, 0.42, [0, 0, 1]);
  });
}
export function sign(k, id, x, y, z, w = 0.84, h = 0.125) {
  k.box(x, y, z - 0.004, w + 0.034, h + 0.024, 0.02, steel);
  k.print(id, x, y, z + 0.0068, w, h);
  for (const s of [-1, 1])
    k.rod(x + s * (w / 2 + 0.009), y, z + 0.007, 0.0045, 0.004, silver, [
      Q,
      0,
      0,
    ]);
}

// One continuous fibreglass shell with separate seat and back upholstery on a tulip foot.
const ramp = (points) => (t) => {
  const i = points.findIndex(([at]) => at >= t);
  if (i < 1) return points[i ? points.length - 1 : 0][1];
  const [a, u] = points[i - 1],
    [b, v] = points[i],
    s = (t - a) / (b - a);
  return u + (v - u) * s * s * (3 - 2 * s);
};
forge("chair-shell", () =>
  moulded({
    profile: [
      [0.408, 0.262],
      [0.398, 0.16],
      [0.388, 0],
      [0.392, -0.14],
      [0.436, -0.232],
      [0.545, -0.272],
      [0.72, -0.302],
      [0.925, -0.352],
    ],
    width: ramp([
      [0, 0.45],
      [0.18, 0.51],
      [0.45, 0.5],
      [0.62, 0.47],
      [0.9, 0.49],
      [1, 0.44],
    ]),
    thick: () => 0.021,
    dish: ramp([
      [0, 0],
      [0.25, 0.03],
      [0.5, 0.075],
      [0.75, 0.085],
      [1, 0.045],
    ]),
    end: 0.05,
    steps: 46,
  }),
);
forge("chair-seat", () =>
  moulded({
    profile: [
      [0.434, 0.246],
      [0.432, 0.1],
      [0.426, -0.05],
      [0.438, -0.182],
    ],
    width: ramp([
      [0, 0.41],
      [0.3, 0.452],
      [1, 0.42],
    ]),
    thick: () => 0.052,
    dish: () => 0.018,
    soft: 0.6,
    end: 0.16,
    rise: 0.008,
  }),
);
forge("chair-back", () =>
  moulded({
    profile: [
      [0.53, -0.236],
      [0.7, -0.266],
      [0.895, -0.316],
    ],
    width: ramp([
      [0, 0.38],
      [0.3, 0.41],
      [1, 0.42],
    ]),
    thick: () => 0.044,
    dish: () => 0.058,
    soft: 0.6,
    end: 0.15,
    rise: 0.01,
  }),
);
forge("chair-foot", () =>
  lathe([
    [0.262, 0],
    [0.264, 0.006],
    [0.25, 0.014],
    [0.17, 0.026],
    [0.082, 0.05],
    [0.047, 0.1],
    [0.036, 0.19],
    [0.041, 0.29],
    [0.07, 0.35],
    [0.13, 0.378],
    [0.15, 0.384],
  ]),
);
// The command seat: one deep cushion and a channelled back.
forge("command-back", () =>
  moulded({
    profile: [
      [0.5, -0.2],
      [0.72, -0.226],
      [0.98, -0.29],
    ],
    width: ramp([
      [0, 0.5],
      [0.7, 0.52],
      [1, 0.46],
    ]),
    thick: (t) => 0.084 + 0.017 * Math.abs(Math.cos(t * Math.PI * 5)),
    dish: () => 0.03,
    soft: 0.42,
    end: 0.07,
    steps: 90,
  }),
);
forge("command-seat", () =>
  moulded({
    profile: [
      [0.446, 0.26],
      [0.442, 0.05],
      [0.436, -0.2],
    ],
    width: () => 0.52,
    thick: () => 0.12,
    dish: () => 0.008,
    soft: 0.42,
    end: 0.1,
    rise: 0.012,
  }),
);
export function chair(k, x, y, z, yaw = 0, command = false) {
  k.at(x, y, z, yaw, () => {
    if (!command) {
      k.form("chair-foot", 0, 0, 0, silver, 0, "metal");
      k.rod(0, 0.386, -0.01, 0.12, 0.02, charcoal);
      k.form("chair-shell", 0, 0, 0, cream, 0, "ceramic");
      k.form("chair-seat", 0, 0, 0, 0xb03524, 0, "cloth");
      k.form("chair-back", 0, 0, 0, 0xb03524, 0, "cloth");
      return;
    }
    const vinyl = 0x25242a;
    k.rod(0, 0.018, 0, 0.3, 0.036, charcoal);
    k.rod(0, 0.044, 0, 0.21, 0.02, silver, 0, "metal");
    k.rod(0, 0.2, 0, 0.075, 0.3, steel, 0, "metal");
    k.box(0, 0.356, -0.01, 0.56, 0.05, 0.5, charcoal);
    k.form("command-seat", 0, 0, 0, vinyl, 0, "hide");
    k.form("command-back", 0, 0, 0, vinyl, 0, "hide");
    k.at(0, 0.74, -0.288, [-0.17, 0, 0], () =>
      k.box(0, 0, 0, 0.5, 0.56, 0.036, charcoal),
    );
    for (const s of [-1, 1]) {
      // Walnut boxes with sloping control pads carry the arms.
      k.box(s * 0.318, 0.47, -0.045, 0.1, 0.3, 0.4, charcoal);
      k.box(s * 0.318, 0.628, 0.035, 0.148, 0.128, 0.66, teak);
      k.box(s * 0.318, 0.7, 0.035, 0.154, 0.02, 0.668, charcoal);
      k.pad(s * 0.318, 0.722, -0.105, 0.138, 0.044, 0.37, vinyl);
      k.box(
        s * 0.318,
        0.718,
        0.222,
        0.142,
        0.022,
        0.272,
        black,
        [0.05, 0, 0],
        "gloss",
      );
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 2; j++)
          k.glow(
            s * 0.318 + (j - 0.5) * 0.062,
            0.7345 - i * 0.0032,
            0.132 + i * 0.058,
            0.038,
            0.012,
            0.034,
            range[(i + j + (s > 0 ? 2 : 0)) % 5],
            "box",
            [0.05, 0, 0],
            0.8 + dice(i * 3 + j + s) * 1.3,
          );
      k.rod(s * 0.318, 0.632, 0.367, 0.012, 0.006, silver, [Q, 0, 0]);
    }
  });
}
// Rows of jewelled keys. Lamps behind them have aged differently, and a few are off.
// At the helm the hands come from -Z, at a wall station the operator approaches from +Z.
export function keys(k, x, y, z, w, d = 0.22, seed = 0, rows = 3) {
  k.slab(x, y, z, w, 0.024, d, black);
  const n = Math.max(3, Math.floor(w / 0.053));
  for (let i = 0; i < n; i++)
    for (let j = 0; j < rows; j++) {
      const dx = x + ((i - (n - 1) / 2) * (w - 0.026)) / n,
        dz = z + ((j - (rows - 1) / 2) * (d - 0.025)) / rows,
        a = dice(i * 7.3 + j * 31.7 + seed * 5.1 + w * 90),
        off = (i + j + seed) % 7 === 0 || a > 0.9,
        part = [
          dx,
          y + 0.0175,
          dz,
          ((w - 0.045) / n) * 0.74,
          0.015,
          ((d - 0.04) / rows) * 0.78,
        ];
      if (off) k.box(...part, 0x454b50, 0, "plastic");
      else
        k.glow(
          ...part,
          range[(Math.floor(i / 3) + j + seed) % range.length],
          "box",
          0,
          0.55 + a * 1.1,
        );
    }
}
/** A small wall unit beside a door or a desk: speaker, call button, two lamps. */
function intercom(k, x, y, z) {
  k.box(x, y, z, 0.15, 0.27, 0.04, bone);
  k.slab(x, y + 0.045, z + 0.02, 0.112, 0.11, 0.006, charcoal);
  for (let i = 0; i < 6; i++)
    k.slab(x, y + 0.003 + i * 0.017, z + 0.0245, 0.094, 0.006, 0.004, steel);
  k.rod(x - 0.034, y - 0.075, z + 0.022, 0.018, 0.012, red, [Q, 0, 0]);
  for (let i = 0; i < 2; i++)
    k.glow(
      x + 0.012 + i * 0.034,
      y - 0.075,
      z + 0.022,
      0.022,
      0.022,
      0.01,
      [light, mint][i],
      "box",
    );
}
export function door(k, x, y, z, name, paint = red, w = 1.32) {
  k.at(x, y, z, 0, () => {
    // Recess, two leaves with a rubber lip, and a mitred frame.
    k.slab(0, 1.1, 0.012, w + 0.22, 2.2, 0.1, charcoal);
    for (const s of [-1, 1]) {
      const c = s * (w * 0.25 + 0.004),
        leaf = w / 2 - 0.012;
      k.box(c, 1.066, 0.074, leaf, 2.11, 0.036, paint);
      k.box(c, 1.62, 0.0925, leaf - 0.13, 0.82, 0.008, paint);
      k.box(c, 0.66, 0.0925, leaf - 0.13, 0.82, 0.008, paint);
      k.slab(c, 0.095, 0.0935, leaf - 0.03, 0.15, 0.004, silver, 0, "metal");
      k.slab(s * 0.005, 1.066, 0.078, 0.007, 2.11, 0.034, black, 0, "rubber");
      k.box(s * (w / 2 + 0.05), 1.115, 0.082, 0.1, 2.23, 0.112, bone);
      k.box(s * (w / 2 + 0.006), 1.09, 0.112, 0.016, 2.18, 0.03, steel);
    }
    k.box(0, 2.178, 0.082, w + 0.2, 0.1, 0.112, bone);
    k.glow(0, 2.166, 0.139, w * 0.5, 0.018, 0.006, light, "slab", 0, 3);
    k.box(0, 0.008, 0.15, w + 0.18, 0.016, 0.22, silver, 0, "metal");
    for (let i = -3; i <= 3; i++)
      k.slab(i * w * 0.14, 0.017, 0.15, 0.012, 0.004, 0.18, dark);
    sign(k, name, 0, 2.334, 0.073, Math.min(w * 0.89, 1.17), 0.153);
    intercom(k, -w / 2 - 0.235, 1.36, 0.068);
  });
}
export function locker(k, x, y, z, w, h, d, tint = bone, drawers = 3) {
  k.slab(x, y + h / 2, z, w, h, d, charcoal);
  for (let i = 0; i < drawers; i++) {
    const t = h / drawers,
      Y = y + t * (i + 0.5),
      f = z + d / 2,
      grip = Math.min(0.21, w * 0.42);
    k.box(x, Y, f + 0.004, w - 0.018, t - 0.012, 0.032, tint);
    // A folded pull over a shadowed recess, and a card in its holder.
    k.slab(x, Y + 0.12 * t, f + 0.0205, grip + 0.03, 0.046, 0.004, charcoal);
    k.box(
      x,
      Y + 0.12 * t + 0.013,
      f + 0.03,
      grip,
      0.013,
      0.022,
      silver,
      0,
      "metal",
    );
    if (t > 0.22)
      k.slab(
        x - w * 0.31,
        Y + 0.12 * t,
        f + 0.021,
        Math.min(0.12, w * 0.16),
        0.036,
        0.003,
        cream,
      );
  }
}
export function caseBox(
  k,
  x,
  y,
  z,
  w = 0.76,
  h = 0.42,
  d = 0.53,
  tint = steel,
) {
  // Injection-moulded transit case: ribbed shell, gasket, draw latches and steel corners.
  k.at(x, y, z, 0, () => {
    const seam = h * 0.72;
    k.box(0, seam / 2, 0, w, seam - 0.006, d, tint);
    k.box(0, (h + seam) / 2, 0, w, h - seam - 0.006, d, tint);
    k.slab(0, seam, 0, w - 0.016, 0.014, d - 0.016, black, 0, "rubber");
    for (const s of [-1, 1]) {
      const X = s * w * 0.34;
      k.box(X, seam / 2, 0, 0.05, seam - 0.05, d + 0.018, tint);
      k.box(X, (h + seam) / 2, 0, 0.05, h - seam - 0.02, d + 0.018, tint);
      k.box(
        X,
        seam - 0.02,
        d / 2 + 0.014,
        0.046,
        0.07,
        0.016,
        silver,
        0,
        "metal",
      );
      k.box(X, seam + 0.014, d / 2 + 0.018, 0.034, 0.016, 0.018, dark);
      for (const t of [-1, 1])
        for (const q of [0.022, h - 0.022])
          k.box(
            s * (w / 2 - 0.018),
            q,
            t * (d / 2 - 0.018),
            0.046,
            0.05,
            0.046,
            silver,
          );
    }
    k.cable(
      [
        [-0.07, seam * 0.62, d / 2 + 0.004],
        [-0.062, seam * 0.62, d / 2 + 0.028],
        [0.062, seam * 0.62, d / 2 + 0.028],
        [0.07, seam * 0.62, d / 2 + 0.004],
      ],
      0.008,
      charcoal,
      8,
    );
    k.slab(0, seam * 0.3, d / 2 + 0.001, w * 0.26, h * 0.2, 0.004, cream);
    k.slab(0, seam * 0.33, d / 2 + 0.0035, w * 0.2, 0.006, 0.002, dark);
    k.slab(
      -w * 0.03,
      seam * 0.25,
      d / 2 + 0.0035,
      w * 0.14,
      0.005,
      0.002,
      dark,
    );
  });
}
/** A stretch of wall: painted sheet with reveals, a rail of fasteners and a metal skirting. */
export function panel(k, x, y, z, w, h, tint) {
  k.put("panel", tint, x, y, z, w, h, 1, 0, "wall");
  const n = Math.max(1, Math.round(w / 1.16)),
    step = w / n,
    foot = y - h / 2;
  for (let i = 0; i <= n; i++) {
    const X = x - w / 2 + i * step;
    if (i && i < n) k.slab(X, y, z + 0.001, 0.009, h, 0.005, charcoal);
    for (const Y of [0.34, 1.06, 2.3])
      if (Y < h && i < n)
        for (const e of [0.05, step - 0.05])
          k.rod(X + e, foot + Y, z + 0.002, 0.0062, 0.005, silver, [Q, 0, 0]);
  }
  k.slab(x, foot + 0.99, z + 0.001, w, 0.008, 0.005, charcoal);
}
export function consoleUnit(k, x, y, z, w, displays, tint = bone) {
  k.at(x, y, z, 0, () => {
    k.slab(0, 0.385, -0.03, w, 0.76, 0.44, dark);
    for (let s of [-1, 1]) {
      k.box((w / 2) * s - s * 0.06, 0.366, 0.211, 0.085, 0.732, 0.63, tint);
      k.box((w / 2) * s - s * 0.06, 0.03, 0.211, 0.11, 0.06, 0.65, charcoal);
    }
    k.box(0, 0.744, 0.226, w, 0.085, 0.78, tint);
    k.box(0, 0.818, 0.183, w + 0.02, 0.068, 0.867, charcoal);
    k.box(0, 0.836, 0.612, w + 0.024, 0.03, 0.02, silver, 0, "metal");
    k.slab(0, 1.34, -0.138, w, 0.882, 0.23, charcoal);
    const dw = (w - 0.06) / displays.length;
    for (let i = 0; i < displays.length; i++) {
      const dx = (i - (displays.length - 1) / 2) * dw;
      monitor(k, displays[i], dx, 1.435, -0.013, dw - 0.136, 0.51, -0.055);
      k.print("piano", dx, 1.014, -0.015, dw - 0.114, 0.205);
      k.print("piano", dx, 0.8525, 0.244, dw - 0.114, 0.24, [-Q, 0, 0]);
      keys(k, dx, 0.862, 0.49, dw - 0.126, 0.124, i, 2);
      if (i) k.slab(dx - dw / 2, 1.2, -0.019, 0.008, 0.62, 0.012, steel);
    }
    k.box(0, 1.83, -0.086, w + 0.025, 0.127, 0.373, tint);
    k.glow(0, 1.763, 0.06, w * 0.86, 0.012, 0.05, light, "slab", 0, 3.4);
    k.lamp(0, 1.755, 0.06, w * 0.86, 0.08, light, 6, [0, -1, 0.35]);
  });
}
