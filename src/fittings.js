// Furniture is scaled to the people. Local +Z is the front of a cabinet or chair.
export const PI = Math.PI,
  Q = PI / 2;
export const cream = 0xe6e2cf,
  bone = 0xc2cbcb,
  steel = 0x758491,
  silver = 0xaab7bf,
  dark = 0x273540,
  charcoal = 0x151a22,
  black = 0x0c1014,
  teak = 0x965535,
  red = 0xbb352b,
  ruby = 0x8e2824,
  orange = 0xee7541,
  mustard = 0xd1993e,
  aqua = 0x32646a,
  light = 0xffedc1,
  cyan = 0x79def8,
  mint = 0x87e1af;
const range = [0xff754f, 0xf3ce78, 0xffefdb, 0x86d2ee, 0x5ddabf];
export function monitor(k, id, x, y, z, w, h, tilt = 0) {
  k.at(x, y, z, [tilt, 0, 0], () => {
    k.box(0, 0, 0, w + 0.095, h + 0.093, 0.081, charcoal);
    k.slab(0, 0, 0.041, w + 0.027, h + 0.025, 0.014, 0x080f17);
    k.print(id, 0, 0, 0.05, w, h);
    k.glow(w / 2 - 0.018, -h / 2 - 0.025, 0.043, 0.03, 0.009, 0.006, mint);
  });
}
export function sign(k, id, x, y, z, w = 0.84, h = 0.125) {
  k.slab(x, y, z, w + 0.032, h + 0.02, 0.024, steel);
  k.print(id, x, y, z + 0.013, w, h);
}
export function chair(k, x, y, z, yaw = 0, command = false) {
  const h = command ? 0.5 : 0.46;
  k.at(x, y, z, yaw, () => {
    k.shadow(0, 0, 0, 1.14, 1.02);
    k.rod(0, 0.023, 0, 0.273, 0.046, dark);
    k.rod(0, 0.057, 0, 0.19, 0.03, silver, 0, "metal");
    k.rod(0, 0.203, 0, 0.067, 0.3, steel, 0, "metal");
    k.rod(0, 0.325, 0, 0.126, 0.082, dark);
    k.box(0, h - 0.127, -0.01, 0.55, 0.105, 0.51, command ? charcoal : cream);
    k.box(
      0,
      h - 0.062,
      0.008,
      0.505,
      0.124,
      0.48,
      command ? 0x343239 : 0xc04130,
    );
    k.at(0, h + 0.19, -0.228, [-0.135, 0, 0], () => {
      k.box(0, 0, -0.029, 0.56, 0.626, 0.095, command ? charcoal : cream);
      k.box(0, 0.036, 0.026, 0.497, 0.5, 0.083, command ? 0x343239 : 0xb23126);
      if (command) {
        for (let i = 0; i < 4; i++)
          k.box(0, -0.122 + i * 0.112, 0.06, 0.465, 0.105, 0.035, 0x28272c);
        k.box(0, 0.278, 0.054, 0.478, 0.094, 0.079, 0x39343a);
      }
    });
    if (command)
      for (const s of [-1, 1]) {
        k.box(s * 0.31, 0.524, -0.079, 0.132, 0.414, 0.453, black);
        k.box(s * 0.316, 0.605, 0.053, 0.169, 0.185, 0.68, teak);
        k.box(s * 0.316, 0.702, 0.049, 0.17, 0.04, 0.688, charcoal);
        k.box(s * 0.316, 0.73, -0.074, 0.14, 0.034, 0.365, 0x35353c);
        k.slab(s * 0.316, 0.722, 0.246, 0.144, 0.013, 0.236, black);
        for (let i = 0; i < 3; i++)
          for (let j = 0; j < 2; j++)
            k.glow(
              s * 0.316 + (j - 0.5) * 0.064,
              0.736,
              0.17 + i * 0.074,
              0.041,
              0.017,
              0.049,
              range[(i + j + (s > 0 ? 2 : 0)) % 5],
              "box",
            );
      }
  });
}
// A modular keyboard with raised jewels on a sloped black bed. At the helm the
// hands come from -Z, at a wall station the operator approaches from +Z.
export function keys(k, x, y, z, w, d = 0.22, seed = 0, rows = 3) {
  k.slab(x, y, z, w, 0.024, d, black);
  const n = Math.max(3, Math.floor(w / 0.053));
  for (let i = 0; i < n; i++)
    for (let j = 0; j < rows; j++) {
      const dx = x + ((i - (n - 1) / 2) * (w - 0.026)) / n,
        dz = z + ((j - (rows - 1) / 2) * (d - 0.025)) / rows;
      const color = range[(Math.floor(i / 3) + j + seed) % range.length];
      k.slab(
        dx,
        y + 0.018,
        dz,
        ((w - 0.045) / n) * 0.76,
        0.017,
        ((d - 0.04) / rows) * 0.81,
        (i + j + seed) % 7 === 0 ? 0x464e53 : color,
        0,
        (i + j + seed) % 7 === 0 ? "matte" : "lit",
      );
    }
}
export function door(k, x, y, z, name, paint = red, w = 1.32) {
  k.at(x, y, z, 0, () => {
    k.slab(0, 1.114, 0, w + 0.23, 2.228, 0.125, dark);
    k.slab(0, 1.075, 0.074, w + 0.05, 2.15, 0.05, black);
    for (const s of [-1, 1]) {
      k.box(
        s * (w * 0.25 + 0.006),
        1.061,
        0.106,
        w / 2 - 0.017,
        2.122,
        0.021,
        paint,
      );
      k.slab(s * (w / 2 + 0.066), 1.114, 0.09, 0.06, 2.228, 0.065, bone);
      k.slab(s * (w / 2 + 0.025), 1.07, 0.087, 0.015, 2.14, 0.079, charcoal);
    }
    k.slab(0, 2.113, 0.119, w, 0.034, 0.015, ruby);
    k.glow(0, 2.163, 0.124, w * 0.65, 0.026, 0.012, light);
    k.slab(0, 0.009, 0.17, w + 0.08, 0.018, 0.257, steel);
    sign(k, name, 0, 2.334, 0.073, Math.min(w * 0.89, 1.17), 0.153);
    k.box(-w / 2 - 0.219, 1.28, 0.076, 0.15, 0.34, 0.069, charcoal);
    for (let i = 0; i < 3; i++)
      k.glow(
        -w / 2 - 0.22,
        1.184 + i * 0.081,
        0.113,
        0.082,
        0.036,
        0.013,
        [orange, cream, mint][i],
      );
  });
}
export function locker(k, x, y, z, w, h, d, tint = bone, drawers = 3) {
  k.slab(x, y + h / 2, z, w, h, d, charcoal);
  for (let i = 0; i < drawers; i++) {
    const Y = y + (h / drawers) * (i + 0.5);
    k.box(x, Y, z + d / 2, w - 0.024, h / drawers - 0.016, 0.03, tint);
    k.slab(
      x,
      Y + (0.14 * h) / drawers,
      z + d / 2 + 0.021,
      Math.min(0.206, w * 0.48),
      0.042,
      0.022,
      dark,
    );
    k.slab(
      x,
      Y + (0.14 * h) / drawers + 0.012,
      z + d / 2 + 0.032,
      Math.min(0.182, w * 0.42),
      0.014,
      0.014,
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
  k.at(x, y, z, 0, () => {
    k.box(0, h / 2, 0, w, h, d, tint);
    k.slab(0, h * 0.79, 0, w + 0.003, 0.021, d + 0.004, charcoal);
    for (const s of [-1, 1]) {
      k.box(s * w * 0.34, h * 0.5, 0, 0.064, h + 0.015, d + 0.019, dark);
      k.slab(s * w * 0.34, h * 0.76, d * 0.52, 0.044, 0.061, 0.018, silver);
    }
    k.slab(0, h * 0.54, d / 2, w * 0.27, h * 0.32, 0.009, cream);
    k.slab(0, h * 0.54, d / 2 + 0.006, w * 0.18, 0.016, 0.006, charcoal);
    k.glow(0, h * 0.93, d / 2, 0.035, 0.017, 0.015, orange);
  });
}
export function panel(k, x, y, z, w, h, tint) {
  k.put("panel", tint, x, y, z, w, h, 1);
}
export function consoleUnit(k, x, y, z, w, displays, tint = bone) {
  k.at(x, y, z, 0, () => {
    k.shadow(0, 0, 0.14, w * 1.28, 1.24);
    k.slab(0, 0.385, 0, w, 0.76, 0.504, dark);
    for (let s of [-1, 1])
      k.box((w / 2) * s - s * 0.08, 0.366, 0.211, 0.122, 0.732, 0.63, tint);
    k.slab(0, 0.732, 0.226, w, 0.116, 0.78, tint);
    k.box(0, 0.818, 0.183, w + 0.02, 0.091, 0.867, charcoal);
    k.slab(0, 1.34, -0.138, w, 0.882, 0.23, dark);
    const dw = (w - 0.06) / displays.length;
    for (let i = 0; i < displays.length; i++) {
      const dx = (i - (displays.length - 1) / 2) * dw;
      monitor(k, displays[i], dx, 1.435, -0.013, dw - 0.136, 0.51, -0.055);
      k.print("piano", dx, 1.014, -0.015, dw - 0.114, 0.205);
      k.print("piano", dx, 0.865, 0.244, dw - 0.114, 0.24, [-Q, 0, 0]);
      keys(k, dx, 0.877, 0.49, dw - 0.126, 0.124, i, 2);
    }
    k.box(0, 1.83, -0.086, w + 0.025, 0.127, 0.373, tint);
    k.glow(0, 1.786, 0.107, w * 0.8, 0.024, 0.009, light);
  });
}
