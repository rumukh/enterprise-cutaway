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
  teak,
  light,
  mustard,
  cyan,
  mint,
  chair,
  monitor,
  sign,
  locker,
} from "./fittings.js";
import { plant } from "./science.js";
import { mug, book } from "./props.js";

function lamp(k, x, y, z) {
  k.rod(x, y + 0.028, z, 0.117, 0.056, 0x554339);
  k.rod(x, y + 0.159, z, 0.021, 0.277, mustard, 0, "metal");
  k.put(
    "taper",
    0xffd691,
    x,
    y + 0.331,
    z,
    0.154,
    0.212,
    0.154,
    [PI, 0, 0],
    "lit",
  );
  k.rod(x, y + 0.446, z, 0.096, 0.018, teak);
}
function folios(k, x, y, z, n) {
  const palette = [ruby, 0x347888, mustard, bone, 0x5f483b];
  for (let i = 0; i < n; i++) {
    const h = 0.227 + ((i * 7) % 4) * 0.018;
    k.box(x + 0.046 * i, y + h / 2, z, 0.043, h, 0.178, palette[i % 5]);
    k.slab(
      x + 0.046 * i,
      y + h - 0.052,
      z + 0.092,
      0.034,
      0.017,
      0.008,
      0xe6d1a9,
    );
  }
}
export function quarters(k, seed, staffed) {
  const color = [0x4599b5, 0xb17045, 0x508a7d, 0xaf5249][seed % 4];
  // A berth against a built-in bookcase, with trunk drawers and folded linen.
  k.shadow(-1.263, 0, -1.971, 3.318, 1.961);
  locker(k, -1.243, 0.064, -1.966, 2.36, 0.401, 0.947, teak, 2);
  k.box(-1.242, 0.557, -1.951, 2.39, 0.192, 1.128, 0xf1e9d3);
  k.box(-0.952, 0.653, -1.958, 1.765, 0.12, 1.14, color);
  k.box(-0.952, 0.58, -1.408, 1.765, 0.21, 0.057, color);
  for (let j = 0; j < 3; j++)
    k.box(
      -1.733 + j * 0.059,
      0.707,
      -1.959,
      0.034,
      0.032,
      1.153,
      j === 1 ? mustard : bone,
    );
  k.box(-2.114, 0.72, -1.952, 0.533, 0.134, 0.834, cream, [0, 0.045, -0.16]);
  k.box(-2.457, 0.642, -1.974, 0.1, 1.217, 1.181, teak);
  k.slab(-1.226, 1.556, -2.878, 2.552, 1.953, 0.144, 0x744436);
  k.box(-1.226, 1.647, -2.766, 2.158, 1.026, 0.106, cream);
  k.print(seed % 2 ? "sky" : "saturn", -1.226, 1.647, -2.707, 2.036, 0.914);
  k.slab(-1.226, 2.463, -2.701, 2.43, 0.064, 0.375, bone);
  k.glow(-1.226, 2.422, -2.561, 1.951, 0.041, 0.107, light);
  k.box(-1.214, 1.034, -2.683, 2.422, 0.044, 0.327, teak);
  folios(k, -0.693, 1.059, -2.684, 9);
  locker(k, 0.421, 0.049, -2.279, 0.776, 0.667, 0.637, cream, 2);
  k.slab(0.421, 0.74, -2.279, 0.841, 0.049, 0.682, dark);
  lamp(k, 0.314, 0.768, -2.288);
  mug(k, 0.675, 0.768, -2.061, color);
  k.slab(0.438, 1.743, -2.706, 0.842, 0.064, 0.529, teak);
  plant(k, 0.273, 1.777, -2.672, seed, 0.814);
  folios(k, 0.544, 1.78, -2.691, 5);
  k.print("carpet", -0.628, 0.005, -0.78, 3.538, 1.219, [-Q, 0, 0]);
  chair(k, 0.456, 0.006, -0.783, -0.984);
  if (staffed)
    k.person(0.456, 0.006, -0.783, "science", -0.984, {
      id: seed % 2 ? 3 : 8,
      pose: "sit",
      seat: 0.46,
      lean: 0.088,
      head: [0.488, 0.02],
      smile: 0.21,
      hands: [
        [-0.128, 0.851, 0.281],
        [0.128, 0.846, 0.287],
      ],
      palm: ["side", "side"],
      both: "book",
    });
  k.rod(-0.378, 0.202, -0.641, 0.068, 0.395, steel);
  k.rod(-0.378, 0.025, -0.641, 0.225, 0.05, charcoal);
  k.rod(-0.378, 0.435, -0.641, 0.344, 0.079, teak);
  mug(k, -0.436, 0.477, -0.665, cream, 0.34);
  if (!staffed) book(k, -0.515, 0.725, -1.949, ruby, 0.272);
}

function chess(k, x, y, z) {
  // Three offset four-by-four surfaces, two outriggers and tiny turned pieces.
  k.at(x, y, z, -0.375, () => {
    k.rod(0, 0.017, 0, 0.189, 0.034, steel);
    k.rod(0, 0.212, 0, 0.011, 0.402, mustard, 0, "metal");
    for (let level = 0; level < 3; level++) {
      const x = (level - 1) * 0.097,
        y = 0.083 + level * 0.146,
        z = (level - 1) * 0.084;
      k.box(x, y, z, 0.293, 0.012, 0.293, 0xbacdd4);
      k.print("chess", x, y + 0.007, z, 0.282, 0.282, [-Q, 0, 0]);
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 4; j++) {
          if ((i * 7 + j * 3 + level * 2) % 5 >= 2) continue;
          const X = x + (i - 1.5) * 0.07,
            Z = z + (j - 1.5) * 0.07,
            C = (i + j + level) % 2 === 0 ? 0x222633 : 0xe2be75;
          k.rod(X, y + 0.014, Z, 0.022, 0.014, C);
          k.put("taper", C, X, y + 0.037, Z, 0.012, 0.039, 0.012);
          k.put("dot", C, X, y + 0.065, Z, 0.015, 0.017, 0.015);
        }
      if (level !== 1) {
        const s = level ? 1 : -1;
        k.rod(x + s * 0.181, y + 0.025, z, 0.006, 0.093, mustard);
        k.slab(x + s * 0.181, y + 0.074, z, 0.12, 0.009, 0.12, 0x779cab);
        k.rod(x + s * 0.181, y + 0.104, z, 0.016, 0.052, s > 0 ? black : cream);
      }
    }
  });
}
function dispenser(k) {
  k.box(-1.986, 1.192, -2.709, 1.199, 2.384, 0.491, bone);
  k.slab(-1.986, 1.672, -2.451, 0.992, 1.074, 0.029, charcoal);
  k.print("piano", -1.988, 1.982, -2.432, 0.859, 0.259);
  for (const s of [-1, 1]) {
    k.slab(-1.986 + s * 0.224, 1.492, -2.429, 0.404, 0.466, 0.031, 0x38474f);
    k.glow(-1.986 + s * 0.224, 1.704, -2.397, 0.336, 0.025, 0.044, light);
    k.box(-1.986 + s * 0.224, 1.31, -2.347, 0.396, 0.049, 0.274, steel);
  }
  mug(k, -1.807, 1.341, -2.311, cream);
  k.box(-1.987, 1.092, -2.344, 1.243, 0.065, 0.412, dark);
  k.print("vents", -1.986, 0.461, -2.457, 0.842, 0.361);
}
export function tableRoom(k, seed, staffed, recreation = false) {
  if (recreation) {
    dispenser(k);
    monitor(k, "sky", -0.152, 1.852, -2.834, 2.008, 1.129);
    k.box(-0.144, 1.106, -2.675, 2.19, 0.058, 0.398, teak);
    plant(k, 0.713, 1.14, -2.603, seed, 0.538);
    folios(k, -1.09, 1.138, -2.622, 8);
  } else {
    k.slab(-0.873, 1.753, -2.872, 3.498, 1.671, 0.144, steel);
    monitor(k, "saturn", -1.288, 1.786, -2.766, 2.423, 1.257);
    monitor(k, "course", 0.433, 2.108, -2.759, 0.778, 0.604);
    monitor(k, "signal", 0.433, 1.408, -2.759, 0.778, 0.552);
    k.slab(-0.873, 0.848, -2.715, 3.452, 0.111, 0.382, cream);
  }
  const x = -0.73,
    z = -1.226;
  k.shadow(x, 0, z, 2.754, 1.72);
  k.at(x, 0, z, 0, () => {
    k.rod(0, 0.038, 0, 0.362, 0.075, dark);
    k.put("taper", bone, 0, 0.41, 0, 0.122, 0.741, 0.122, [PI, 0, 0]);
    k.box(0, 0.759, 0, 1.472, 0.105, 0.873, charcoal);
    k.put("rod", teak, 0, 0.809, 0, 0.97, 0.064, 0.631);
    k.put(
      "rod",
      recreation ? cream : 0x708890,
      0,
      0.845,
      0,
      0.963,
      0.017,
      0.62,
    );
    if (recreation) {
      chess(k, 0, 0.86, 0);
      mug(k, 0.54, 0.861, 0.188, ruby, -0.61);
      mug(k, -0.55, 0.861, -0.283, 0x416279, 2.75);
    } else {
      for (const s of [-1, 1]) {
        k.at(s * 0.328, 0.86, 0, s * Q, () => {
          k.box(0, 0.024, 0, 0.542, 0.047, 0.318, black);
          monitor(
            k,
            s > 0 ? "course" : "ship",
            0,
            0.182,
            -0.021,
            0.468,
            0.244,
            -0.298,
          );
          k.print("piano", 0, 0.051, 0.1, 0.437, 0.097, [-Q, 0, 0]);
        });
        k.box(s * 0.64, 0.891, s * 0.22, 0.273, 0.062, 0.158, ruby);
        k.glow(s * 0.64, 0.926, s * 0.22, 0.152, 0.012, 0.094, light);
      }
      k.rod(0, 0.93, -0.35, 0.059, 0.144, silver);
      k.rod(0, 1.022, -0.35, 0.034, 0.066, black);
    }
  });
  for (const s of [-1, 1]) {
    const X = x + s * 1.277,
      Yaw = -s * Q + s * 0.082;
    chair(k, X, 0, z, Yaw);
    if (staffed)
      k.person(X, 0, z, s < 0 ? "science" : "command", Yaw, {
        id: recreation ? (s > 0 ? 0 : 13) : s > 0 ? 14 : 3,
        pose: "sit",
        lean: s < 0 ? 0.08 : 0.19,
        rank: s < 0 ? 0 : 1,
        seat: 0.46,
        head: [recreation ? 0.134 : 0.02, s * 0.094],
        smile: 0.21,
        hands:
          s < 0
            ? [
                [-0.204, 0.91, 0.445],
                [0.202, 0.909, 0.412],
              ]
            : [
                [-0.198, 0.918, 0.477],
                [0.151, 1.136, 0.46],
              ],
        palm: s > 0 ? ["down", "up"] : ["down", "down"],
        curl: [0.18, 0.24],
      });
  }
}
