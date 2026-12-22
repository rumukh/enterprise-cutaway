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
  keys,
} from "./fittings.js";

function rack(k, x, y, z, n) {
  k.box(x, y + 0.034, z, n * 0.103 + 0.073, 0.068, 0.161, dark);
  for (let i = 0; i < n; i++) {
    const X = x + (i - (n - 1) / 2) * 0.103,
      h = [0.207, 0.155, 0.251][i % 3];
    k.rod(X, y + 0.062 + h / 2, z, 0.037, h, 0xc2dfe2, 0, "glass");
    k.rod(
      X,
      y + 0.067 + h * 0.29,
      z,
      0.032,
      h * 0.58,
      [0x46a4a8, orange, 0x84ae58, 0x598cbb][i % 4],
    );
    k.rod(X, y + 0.066 + h, z, 0.038, 0.025, silver, 0, "metal");
  }
  k.box(x, y + 0.117, z + 0.065, n * 0.103 + 0.014, 0.031, 0.017, steel);
}
export function sickbay(k, seed, staffed) {
  // Long axis of the biobed is X. Rotate an ordinary rig so its back lies on the pad.
  k.shadow(-0.89, 0, -1.34, 3.33, 1.66);
  k.box(-0.89, 0.05, -1.34, 1.814, 0.1, 0.751, dark);
  k.box(-0.89, 0.419, -1.34, 1.717, 0.68, 0.658, 0x828e98);
  k.slab(-0.89, 0.462, -1.001, 1.605, 0.519, 0.044, bone);
  k.slab(-0.89, 0.524, -0.973, 1.497, 0.217, 0.038, charcoal);
  k.print("ecg", -0.928, 0.524, -0.952, 0.777, 0.186);
  for (let i = 0; i < 4; i++)
    for (const s of [-1, 1])
      k.glow(
        -0.89 + 0.557 * s,
        0.454 + i * 0.044,
        -0.952,
        0.16 - i * 0.022,
        0.018,
        0.018,
        [cyan, orange, mint, light][i],
      );
  k.box(-0.89, 0.81, -1.34, 2.296, 0.151, 1.013, cream);
  k.box(-0.89, 0.916, -1.34, 2.208, 0.083, 0.933, 0x557f94);
  k.box(-1.736, 0.984, -1.34, 0.432, 0.078, 0.677, cream, [0, 0, -0.074]);
  if (staffed) {
    k.at(0.053, 1.048, -1.34, [-Q, 0, Q], () => {
      k.person(0, 0, 0, "support", 0, {
        id: 2,
        noShadow: true,
        head: [0.03, -0.18],
        hands: [
          [-0.118, 0.995, 0.155],
          [0.129, 1.021, 0.151],
        ],
        feet: [
          [-0.103, 0, 0.013],
          [0.11, 0, 0.012],
        ],
        toes: [-0.175, -0.18],
      });
    });
    // Sheet draped over the lower legs; rolled side bolsters.
    k.box(-0.282, 1.116, -1.34, 0.991, 0.345, 0.638, 0x6f9fb4);
    k.box(-0.768, 1.152, -1.34, 0.089, 0.298, 0.657, bone);
    for (let j = 0; j < 3; j++)
      k.box(
        -0.691 + j * 0.036,
        1.289,
        -1.34,
        0.014,
        0.011,
        0.623,
        j === 1 ? mustard : cream,
      );
    for (const s of [-1, 1])
      k.box(-0.273, 1.093, -1.34 + s * 0.346, 0.996, 0.297, 0.099, 0x51798f);
    k.person(-1.116, 0, -2.003, "medic", -0.18, {
      id: 11,
      pose: "scan",
      lean: 0.145,
      head: [0.468, -0.086],
      hands: [
        [-0.21, 1.137, 0.287],
        [0.17, 1.392, 0.534],
      ],
    });
  }
  k.box(-1.288, 1.969, -2.87, 2.458, 1.188, 0.149, 0x464d58);
  monitor(k, "bio", -1.724, 2.014, -2.767, 1.252, 0.887);
  monitor(k, "ecg", -0.53, 2.207, -2.767, 0.737, 0.452);
  k.print("patch", -0.536, 1.69, -2.791, 0.786, 0.299);
  k.box(-1.29, 2.628, -2.721, 2.565, 0.092, 0.421, cream);
  k.glow(-1.29, 2.565, -2.552, 2.143, 0.038, 0.103, light);
  // Side cart, medicine drawers and a bank of sample vials.
  locker(k, 0.456, 0.061, -2.51, 0.862, 1.041, 0.646, cream, 4);
  k.box(0.456, 1.128, -2.51, 0.916, 0.071, 0.704, dark);
  rack(k, 0.436, 1.167, -2.457, 6);
  k.box(0.479, 1.983, -2.742, 0.845, 0.796, 0.316, bone);
  sign(k, "MEDICAL STORES", 0.476, 2.239, -2.56, 0.726, 0.125);
  for (let i = 0; i < 2; i++)
    k.slab(
      0.476,
      1.747 + i * 0.205,
      -2.563,
      0.654,
      0.131,
      0.041,
      i ? 0x51798f : dark,
    );
  k.at(0.706, 0, -0.866, -0.192, () => {
    k.shadow(0, 0, 0, 0.975, 0.926);
    for (const s of [-1, 1])
      for (const t of [-1, 1]) {
        k.rod(s * 0.21, 0.535, t * 0.147, 0.017, 0.92, silver, 0, "metal");
        k.rod(s * 0.21, 0.052, t * 0.147, 0.052, 0.041, dark, [Q, 0, 0]);
      }
    for (let i = 0; i < 3; i++)
      k.box(0, 0.183 + i * 0.404, 0, 0.527, 0.048, 0.375, i ? bone : steel);
    k.box(0, 0.726, 0, 0.422, 0.24, 0.301, cream);
    k.slab(0, 0.734, 0.153, 0.162, 0.05, 0.016, red);
    k.slab(0, 0.734, 0.154, 0.052, 0.159, 0.016, red);
    rack(k, -0.081, 1.02, 0.018, 2);
    for (let i = 0; i < 2; i++)
      k.rod(0.121, 1.074, i * 0.125 - 0.052, 0.031, 0.117, silver, 0, "metal");
  });
}
export function transporter(k, seed, staffed) {
  const X = -0.748;
  k.box(X, 0.076, -1.58, 3.621, 0.152, 2.584, steel);
  k.slab(X, 0.115, -0.275, 3.49, 0.064, 0.04, ruby);
  k.box(X, 0.039, -0.156, 3.49, 0.078, 0.197, bone);
  k.slab(X, 1.488, -2.793, 3.669, 2.678, 0.198, 0x965536);
  k.print("grid", X, 1.477, -2.686, 3.586, 2.557);
  for (let i = -3; i <= 3; i++) {
    const x = X + i * 0.571;
    k.rod(x, 1.477, -2.657, 0.042, 2.54, mustard, 0, "metal");
    k.glow(x, 1.5, -2.614, 0.016, 2.31, 0.014, light);
  }
  k.box(X, 2.796, -1.563, 3.588, 0.152, 2.615, charcoal);
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 3; i++) {
      const x = X + (i - 1) * 1.052 + (j ? -0.098 : 0.103),
        z = -0.972 - j * 1.097;
      for (const [y, r, h, c] of [
        [0.173, 0.474, 0.045, dark],
        [0.207, 0.445, 0.043, mustard],
        [0.237, 0.388, 0.019, aqua],
        [0.248, 0.345, 0.012, 0xe0e7d3],
        [2.701, 0.467, 0.052, mustard],
        [2.649, 0.413, 0.064, bone],
      ])
        k.rod(x, y, z, r, h, c);
      k.rod(x, 2.606, z, 0.355, 0.025, light, 0, "lit");
      k.rod(x, 0.257, z, 0.282, 0.009, cyan, 0, "lit");
      for (let l = 0; l < 8; l++)
        k.at(x, 0.232, z, (l * PI) / 4, () =>
          k.glow(0, 0, 0.423, 0.038, 0.012, 0.026, light),
        );
    }
  if (staffed) {
    k.person(X + 0.103, 0.262, -0.972, "command", 0.307, {
      id: 14,
      rank: 1,
      pose: "rest",
      head: [0.06, 0.245],
    });
    k.person(X - 1.15, 0.262, -2.069, "science", 0.237, {
      id: 7,
      pose: "report",
      rank: 1,
    });
    caseBox(k, X + 0.97, 0.263, -2.069, 0.542, 0.39, 0.442, bone);
  }
  // Freestanding three-slider transporter console.
  k.at(1.772, 0, -0.834, -0.415, () => {
    k.shadow(0, 0, 0, 1.662, 1.312);
    k.box(0, 0.058, 0, 1.046, 0.116, 0.564, dark);
    k.box(0, 0.479, 0, 0.963, 0.798, 0.499, bone);
    k.box(0, 0.49, 0.25, 0.816, 0.61, 0.035, 0x394650);
    k.print("vents", 0, 0.551, 0.273, 0.624, 0.243);
    k.at(0, 0.986, 0, [-0.168, 0, 0], () => {
      k.box(0, -0.058, 0, 1.227, 0.144, 0.733, charcoal);
      keys(k, -0.229, 0.023, -0.173, 0.514, 0.213);
      monitor(k, "lock", -0.206, 0.116, 0.173, 0.508, 0.211, -0.4);
      for (let i = 0; i < 3; i++) {
        const x = 0.153 + 0.131 * i;
        k.slab(x, 0.026, -0.048, 0.086, 0.012, 0.458, steel);
        k.slab(x, 0.036, -0.048, 0.038, 0.014, 0.436, black);
        k.box(x, 0.077, -0.07 + 0.047 * i, 0.109, 0.089, 0.06, red);
        k.glow(x, 0.022, 0.266, 0.083, 0.024, 0.042, light);
      }
    });
  });
  if (staffed)
    k.person(2.031, 0, -1.497, "support", -0.414, {
      id: 6,
      pose: "work",
      hands: [
        [-0.127, 1.004, 0.434],
        [0.224, 1.07, 0.484],
      ],
      head: [0.09, -0.53],
    });
}

export function plant(k, x, y, z, seed = 1, size = 1) {
  k.at(
    x,
    y,
    z,
    seed * 0.71,
    () => {
      k.put("cup", 0x93553e, 0, 0, 0, 0.126, 0.214, 0.126);
      k.rod(0, 0.199, 0, 0.11, 0.017, 0x443126);
      for (let i = 0; i < 9; i++)
        k.put(
          "leaf",
          [0x65a05e, 0x43694e, 0x699453, 0x4b8774][i % 4],
          0,
          0.211,
          0,
          0.16,
          0.32 + (i % 3) * 0.144,
          0.32,
          [0.065 * (i % 6), 2.39 * i, 0, "YXZ"],
        );
    },
    size,
  );
}
export function laboratory(k, seed, staffed, botany = false) {
  k.shadow(-0.798, 0, -1.482, 4, 1.556);
  for (let j = 0; j < 4; j++)
    locker(
      k,
      -2.221 + j * 0.879,
      0,
      -1.451,
      0.869,
      0.896,
      0.796,
      j % 2 ? bone : steel,
      j % 2 ? 3 : 2,
    );
  k.box(-0.903, 0.928, -1.451, 3.596, 0.084, 0.913, charcoal);
  k.slab(-0.899, 0.883, -0.975, 3.376, 0.036, 0.024, orange);
  k.slab(-0.9, 1.63, -2.899, 3.566, 1.797, 0.127, dark);
  for (let j = 0; j < 3; j++) {
    let x = -2.127 + 1.227 * j;
    if (j === 0 || botany) {
      for (let a = 0; a < 2; a++) {
        let y = 1.058 + a * 0.715;
        k.box(x, y, -2.573, 1.155, 0.057, 0.551, steel);
        if (botany)
          for (let l = -1; l <= 1; l++)
            plant(
              k,
              x + l * 0.337,
              y + 0.034,
              -2.551,
              seed + j + l,
              0.491 + ((j + l + 1) % 3) * 0.052,
            );
        else rack(k, x, y + 0.031, -2.426, 8);
        k.glow(
          x,
          y + 0.59,
          -2.566,
          1.027,
          0.041,
          0.328,
          botany ? 0xffcfe5 : light,
        );
      }
    } else {
      monitor(k, j === 1 ? "scan" : "saturn", x, 1.973, -2.736, 1.056, 0.669);
      k.print("patch", x, 1.334, -2.805, 1.014, 0.33);
    }
  }
  k.box(-0.901, 2.584, -2.59, 3.585, 0.148, 0.603, bone);
  k.glow(-0.921, 2.5, -2.303, 3.238, 0.041, 0.073, cyan);
  if (botany) {
    for (let j = 0; j < 4; j++)
      plant(k, -2.329 + j * 0.551, 0.976, -1.431, j, 0.735 + j * 0.167);
    k.box(0.342, 0.99, -1.417, 0.762, 0.039, 0.606, steel);
    rack(k, 0.288, 1.014, -1.378, 4);
  } else {
    rack(k, -2.15, 0.975, -1.296, 6);
    k.box(-1.33, 1.006, -1.414, 0.515, 0.07, 0.394, bone);
    // Angled optical head and eyepieces above a specimen stage.
    k.rod(-1.367, 1.219, -1.572, 0.06, 0.413, steel);
    k.box(-1.328, 1.401, -1.438, 0.193, 0.164, 0.36, cream);
    k.rod(-1.331, 1.252, -1.339, 0.056, 0.245, charcoal);
    for (const s of [-1, 1])
      k.rod(
        -1.337 + s * 0.048,
        1.543,
        -1.312,
        0.031,
        0.253,
        dark,
        [0.73, 0, 0],
      );
    k.glow(-1.349, 1.064, -1.316, 0.164, 0.014, 0.134, cyan);
    monitor(k, "scan", 0.361, 1.288, -1.776, 0.706, 0.384, -0.15);
    k.slab(0.361, 1.06, -1.782, 0.132, 0.186, 0.121, steel);
    keys(k, 0.377, 0.99, -1.356, 0.671, 0.219, 2);
    k.at(-0.427, 0.978, -1.563, 0.3, () => {
      k.rod(0, 0.021, 0, 0.237, 0.047, steel);
      k.rod(0, 0.319, 0, 0.216, 0.547, 0x8adaf6, 0, "glass");
      for (let j = 0; j < 5; j++)
        k.put(
          "cone",
          j % 2 ? 0x8acfd7 : 0xba7abe,
          -0.095 + 0.046 * j,
          0.16 + (j % 3) * 0.057,
          0,
          0.061,
          0.272 + (j % 3) * 0.069,
          0.061,
          [0.05, 0.4 * j, 0.316 - 0.16 * j],
        );
      k.rod(0, 0.61, 0, 0.228, 0.034, bone);
    });
  }
  if (staffed)
    k.person(
      botany ? 0.376 : -0.736,
      0,
      -0.59,
      botany ? "medic" : "science",
      botany ? -1.092 : -1.27,
      {
        id: botany ? 15 : 1,
        head: [0.246, -0.068],
        hands: [
          [-0.188, 1.031, 0.281],
          [0.096, 1.28, 0.314],
        ],
        hold: [null, "flask"],
        rank: 1,
      },
    );
}
