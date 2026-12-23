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
  consoleUnit,
} from "./fittings.js";

export function passage(k, i) {
  // Walkway behind the sloping external truss. Terminals alternate with lift stops.
  for (let j = -2; j <= 2; j++) {
    let x = j * 4.67 - 1.31;
    k.at(x, 0, -0.91, 0, () => {
      k.slab(0, 1.496, 0, 4.665, 2.985, 0.17, 0x70828d);
      k.put("panel", 0x95a4ae, 0, 1.486, 0.094, 4.581, 2.937, 1);
      for (const [y, h, color] of [
        [0.129, 0.258, dark],
        [0.995, 0.128, ruby],
        [2.821, 0.362, dark],
      ])
        k.slab(0, y, 0.144, 4.646, h, 0.097, color);
      k.slab(-2.216, 1.493, 0.274, 0.201, 2.981, 0.516, cream);
      k.slab(-2.21, 1.494, 0.558, 0.086, 2.953, 0.059, red);
      k.glow(0, 2.665, 0.431, 3.613, 0.064, 0.456, light);
      k.open(() => {
        k.slab(0, 2.847, 1.913, 4.649, 0.209, 3.599, steel);
        k.slab(0, 0.008, 1.863, 4.643, 0.016, 1.956, dark);
      });
      for (let s of [-1, 1])
        k.slab(0, 0.02, 1.861 + s * 0.923, 4.648, 0.009, 0.043, mustard);
      if (j === 0 || Math.abs(j) === 2) {
        door(
          k,
          0.012,
          0,
          0.26,
          j === 0 ? "TURBOLIFT" : "ACCESS  12",
          j === 0 ? red : 0x38666f,
          1.626,
        );
        monitor(
          k,
          i % 2 ? "ship" : "course",
          1.572,
          1.512,
          0.165,
          0.715,
          0.441,
        );
        for (let n = 0; n < 3; n++)
          k.glow(
            -1.536,
            1.318 + n * 0.121,
            0.147,
            0.543,
            0.067,
            0.124,
            [light, cyan, orange][n],
          );
      } else {
        k.slab(0.045, 1.516, 0.195, 2.749, 1.557, 0.182, dark);
        k.print(i % 2 ? "signal" : "ship", -0.463, 1.538, 0.293, 1.544, 1.064);
        k.print("patch", 0.804, 1.521, 0.293, 0.918, 1.174);
        k.print("vents", 1.875, 1.343, 0.223, 0.517, 1.672);
        k.slab(0.015, 0.883, 0.414, 2.718, 0.131, 0.577, charcoal);
        k.print("piano", 0.081, 0.954, 0.52, 2.353, 0.248, [-Q, 0, 0]);
      }
    });
  }
  const x = i % 2 ? -5.97 : 1.91;
  k.person(
    x,
    0.016,
    1.052,
    i % 3 ? "support" : "science",
    i % 2 ? 1.23 : -1.342,
    {
      pose: i % 3 ? "walk" : "carry",
      both: i % 3 ? undefined : "crate",
      head: [0.035, i % 2 ? -0.297 : 0.237],
    },
  );
  if (i === 4) {
    k.person(0.648, 0.016, 0.737, "command", 0.186, { id: 10, pose: "report" });
    k.mark("passage", [0.846, 1.294, 1.196], [-0.101, 0.118, 1], 7.253);
  }
}
function manifold(k) {
  // A warm transfer gallery behind a dark screen: seven glass columns carry the stream.
  k.box(0, 3.202, -5.1, 9.586, 6.317, 0.386, 0x4a231c);
  k.print("coils", 0, 3.195, -4.888, 7.91, 5.794);
  for (let i = -3; i <= 3; i++) {
    const x = i * 1.03,
      z = -3.25;
    k.rod(x, 3.2, z, 0.15, 5.1, 0xf26a22, 0, "lit").coat[1] = 1.15;
    k.rod(x, 3.2, z + 0.125, 0.045, 5.1, 0xffcf8f, 0, "lit").coat[1] = 3.2;
    k.rod(x, 3.2, z, 0.3, 5.1, 0xffc9a0, 0, "glass");
    for (const [y, r, h] of [
      [0.52, 0.42, 0.26],
      [0.7, 0.36, 0.14],
      [5.7, 0.36, 0.14],
      [5.88, 0.42, 0.26],
    ])
      k.rod(x, y, z, r, h, 0xa8683f, 0, "metal");
    for (const y of [1.72, 3.2, 4.68]) {
      k.rod(x, y, z, 0.335, 0.05, 0xb9774a, 0, "metal");
      k.rod(x, y, z, 0.35, 0.018, 0x5d3b2a, 0, "metal");
    }
    for (const s of [-1, 1])
      k.rod(x + s * 0.36, 3.2, z + 0.05, 0.016, 5.1, silver, 0, "metal");
  } // The stream lights its own pipework from within and the whole deck in front of it.
  k.lamp(0, 1.4, -2.3, 6.6, 1.2, 0xff8a45, 3.2, [0, 0.35, -1]);
  k.lamp(0, 3.2, -2.02, 6.8, 5.3, 0xff7f3a, 2.3, [0, 0, 1]);
  for (const s of [-1, 1]) {
    k.box(s * 4.026, 3.218, -3.973, 1.114, 6.371, 4.546, ruby);
    k.box(s * 3.697, 3.146, -1.666, 0.358, 6.284, 0.33, 0x8f3524);
    k.box(s * 3.497, 3.192, -1.479, 0.101, 5.574, 0.161, bone);
    for (let i = 0; i < 9; i++)
      k.rod(s * 3.697, 0.42 + i * 0.68, -1.496, 0.022, 0.016, silver, [
        Q,
        0,
        0,
      ]);
    k.slab(0, 3.198 + s * 2.853, -2.486, 7.466, 0.483, 2.149, dark);
    k.glow(0, 3.202 + s * 2.634, -1.763, 6.848, 0.05, 0.054, 0xffaf61);
  }
  k.box(0, 0.22, -3.2, 7.3, 0.4, 1.5, 0x3a2620);
  for (let i = -21; i <= 21; i++)
    k.slab(i * 0.161, 3.167, -2.109, 0.022, 5.232, 0.05, 0x1e1514, 0, "steel");
  for (let i = 0; i < 13; i++)
    k.slab(
      0,
      0.598 + i * 0.427,
      -2.07,
      6.911,
      0.03,
      0.03,
      0x1e1514,
      0,
      "steel",
    );
  k.box(0, 6.028, -1.416, 7.66, 0.568, 0.592, ruby);
  sign(k, "MATTER STREAM", 0, 6.031, -1.099, 2.337, 0.317);
}
function bank(k) {
  for (let i = -1; i < 2; i++) {
    const X = i * 1.871;
    k.rod(X, 3.15, -1.512, 0.766, 6.152, aqua);
    // Riveted seams of the pressure jacket.
    for (const a of [-0.62, -0.2, 0.2, 0.62])
      for (let n = 0; n < 12; n++)
        k.rod(
          X + 0.768 * Math.sin(a),
          0.84 + n * 0.44,
          -1.512 + 0.768 * Math.cos(a),
          0.013,
          0.012,
          silver,
          [Q, 0, -a, "ZXY"],
        );
    for (let y of [0.197, 0.647, 1.861, 3, 3.887, 5.14, 6.097]) {
      k.rod(X, y, -1.512, 0.811, 0.138, steel, 0, "metal");
      k.rod(X, y + 0.081, -1.512, 0.802, 0.039, mustard);
    }
    for (let y of [0.389, 2.424, 4.469, 5.62])
      k.rod(X, y, -1.512, 0.774, 0.079, i ? cyan : light, 0, "lit");
    for (const s of [-1, 1]) {
      k.rod(X + s * 0.587, 3.142, -0.976, 0.062, 6.111, silver, 0, "metal");
      k.cable(
        [
          [X + s * 0.43, 5.999, -1.16],
          [X + s * 0.43, 5.87, -0.468],
          [X + s * 0.191, 5.361, -0.416],
          [X + s * 0.214, 5.182, -1.119],
        ],
        0.051,
        ruby,
      );
    }
    k.box(X, 1.312, -0.727, 1.011, 0.863, 0.199, steel);
    monitor(
      k,
      i < 0 ? "scan" : i ? "reactor" : "ship",
      X,
      1.474,
      -0.602,
      0.774,
      0.319,
    );
    k.print("piano", X, 1.105, -0.616, 0.786, 0.176);
  }
}
function ladder(k, x) {
  for (let i = 0; i < 10; i++)
    k.bar(
      [x - 0.355, 0.213 + i * 0.321, 0.594],
      [x + 0.355, 0.213 + i * 0.321, 0.594],
      0.028,
      silver,
    );
  for (const s of [-1, 1]) {
    k.rod(x + s * 0.379, 2.14, 0.594, 0.045, 4.27, mustard);
    for (let y of [0.233, 1.745, 3.111])
      k.bar(
        [x + s * 0.372, y, 0.591],
        [x + s * 0.372, y, -0.872],
        0.033,
        steel,
      );
  }
}
function rail(k, start, end, y, z) {
  for (let h of [0.457, 0.907])
    k.bar([start, y + h, z], [end, y + h, z], 0.034, h > 0.5 ? red : steel);
  const n = Math.ceil((end - start) / 1.27);
  for (let j = 0; j <= n; j++) {
    const x = start + ((end - start) * j) / n;
    k.rod(x, y + 0.453, z, 0.032, 0.914, silver);
    k.rod(x, y + 0.063, z, 0.056, 0.126, dark);
  }
}
function coupling(k) {
  k.box(0, 0.334, 0, 1.002, 0.667, 0.721, steel);
  k.slab(0, 0.092, 0, 1.027, 0.137, 0.756, charcoal);
  k.slab(0, 0.643, 0, 1.036, 0.065, 0.77, mustard);
  for (const s of [-1, 1]) {
    k.rod(s * 0.324, 0.391, 0.376, 0.123, 0.111, silver, [Q, 0, 0], "metal");
    k.rod(s * 0.324, 0.391, 0.451, 0.092, 0.06, dark, [Q, 0, 0]);
    k.put("ring", red, s * 0.324, 0.391, 0.49, 0.093, 0.093, 0.107);
    for (let i = 0; i < 3; i++)
      k.slab(s * 0.324, 0.391, 0.49, 0.016, 0.178, 0.019, red, [
        0,
        0,
        (i * PI) / 3,
      ]);
  }
  k.print("vents", 0, 0.362, 0.367, 0.299, 0.297);
  k.rod(0, 0.806, 0, 0.306, 0.238, black);
  k.rod(0, 0.935, 0, 0.327, 0.044, bone);
  k.print("stripes", 0, 0.746, 0.315, 0.531, 0.126);
  k.rod(0, 0.962, 0, 0.236, 0.027, cyan, 0, "lit");
  k.cable(
    [
      [-0.393, 0.561, -0.211],
      [-0.576, 0.192, -0.101],
      [-0.447, 0.034, 0.656],
      [0.709, 0.048, 0.755],
      [0.927, 0.053, 0.211],
      [0.623, 0.219, -0.279],
      [0.42, 0.458, -0.281],
    ],
    0.023,
    0x1e2229,
    24,
  );
}
export function engineering(k) {
  k.mark("power", [0, 3.083, -0.919], [0.104, 0.138, 1], 14.953);
  k.mark("repair", [-3.713, 1.118, 0.089], [-0.114, 0.158, 1], 5.197);
  k.mark("console", [6.854, 1.141, 0.184], [0.181, 0.106, 1], 6.148);
  k.slab(0, 3.161, -7.159, 23.899, 6.363, 0.421, 0x313b47);
  k.open(() => {
    k.slab(0, 0.001, -1.832, 23.933, 0.009, 5.66, 0x4f5b66, 0, "steel");
    for (let i = -11; i <= 11; i++)
      k.slab(i * 1.04, 0.0062, -1.832, 0.009, 0.003, 5.66, charcoal);
    for (const z of [-0.36, -1.5, -2.9])
      k.slab(0, 0.0062, z, 23.9, 0.003, 0.009, charcoal);
    k.slab(0, 6.231, -2.022, 23.995, 0.239, 5.808, 0x3e444d);
  });
  k.slab(0, 0.01, 0.763, 22.84, 0.011, 0.039, mustard);
  k.slab(0, 0.011, 0.866, 22.84, 0.011, 0.029, cream);
  manifold(k);
  for (let s of [-1, 1]) {
    k.at(s * 7.234, 0, 0, 0, () => bank(k));
    k.slab(s * 7.842, 3.242, -0.274, 8.112, 0.129, 2.512, steel);
    k.slab(s * 7.842, 3.178, 1.021, 8.221, 0.224, 0.119, ruby);
    rail(k, s > 0 ? 4.211 : -9.568, s > 0 ? 9.568 : -4.211, 3.306, 0.855);
    ladder(k, 10.518 * s);
    for (let i = 0; i < 3; i++) {
      k.glow(s * (4.777 + i * 2.755), 3.074, -0.084, 1.896, 0.084, 0.37, light);
      k.glow(
        s * (4.777 + i * 2.755),
        6.085,
        -0.303,
        1.965,
        0.086,
        0.331,
        light,
      );
    }
    k.slab(s * 11.403, 3.112, -1.195, 0.62, 6.286, 3.12, ruby);
    k.glow(s * 11.412, 2.313, 0.397, 0.25, 4.346, 0.102, light);
    k.slab(s * 11.387, 2.65, 0.502, 0.474, 0.128, 0.218, steel);
    rail(k, s > 0 ? 8.482 : -11.799, s > 0 ? 11.799 : -8.482, 0.009, 1.027);
    for (let j = 0; j < 3; j++)
      k.print("stripes", s * (1.873 + j * 3.715), -0.119, 1.236, 2.015, 0.106);
  }
  // Field replacement on the main deck, away from the foreground rail.
  k.at(-3.425, 0.006, -0.398, -0.445, () => coupling(k));
  k.box(-4.601, 0.027, 0.083, 0.619, 0.051, 0.612, 0x3c4346);
  k.person(-4.559, 0.006, 0.077, "engineer", 1.295, {
    id: 10,
    pose: "kneel",
    lean: 0.294,
    head: [0.29, 0.251],
    hands: [
      [-0.163, 0.75, 0.549],
      [0.112, 0.427, 0.503],
    ],
    palm: ["down", "side"],
    hold: [null, "wrench"],
  });
  k.person(-2.286, 0.006, 0.087, "support", -0.998, {
    id: 1,
    rank: 1,
    pose: "report",
    head: [0.445, -0.342],
  });
  caseBox(k, -5.633, 0.013, 0.232, 1.017, 0.498, 0.568, mustard);
  k.print("patch", -5.708, 0.275, 0.53, 0.362, 0.174);
  k.person(-6.927, 0.008, -0.009, "engineer", -2.84, {
    id: 6,
    pose: "reach",
    hands: [
      [-0.179, 1.087, 0.48],
      [0.187, 1.504, 0.517],
    ],
    head: [0.039, 0.3],
  });
  k.person(6.674, 3.309, 0.233, "support", -0.929, {
    id: 5,
    pose: "listen",
    head: [-0.024, 0.156],
  });
  k.person(-7.702, 3.309, 0.164, "engineer", 1.331, { id: 2, pose: "walk" });
  // Central dilithium housing and the transverse control desk.
  k.at(0.449, 0.006, -0.38, 0, () => {
    k.rod(0, 0.083, 0, 0.859, 0.157, charcoal);
    k.put("taper", bone, 0, 0.488, 0, 0.558, 0.74, 0.558, [PI, 0, 0]);
    k.rod(0, 0.886, 0, 0.774, 0.177, steel);
    k.rod(0, 0.982, 0, 0.719, 0.041, dark);
    k.rod(0, 1.025, 0, 0.417, 0.038, 0xf7b255, 0, "lit");
    for (let j = 0; j < 6; j++)
      k.at(0, 0, 0, (j * PI) / 3, () => {
        k.put(
          "cone",
          j % 2 ? 0xffab73 : 0xffde96,
          0.117,
          1.239,
          0.052,
          0.112,
          0.429,
          0.114,
          [0, 0, -0.259],
          "lit",
        );
        k.glow(0, 1.014, 0.621, 0.28, 0.031, 0.079, j % 2 ? light : cyan);
      });
    k.rod(0, 1.291, 0, 0.407, 0.56, 0xaeebfa, 0, "glass");
    k.rod(0, 1.58, 0, 0.429, 0.052, silver);
  });
  k.at(6.126, 0.007, -0.396, 0, () => {
    for (let i = -1; i < 2; i++)
      locker(k, 1.076 * i, 0.016, 0, 1.047, 0.764, 0.677, bone, 2);
    k.box(0, 0.823, 0, 3.489, 0.104, 0.971, charcoal);
    for (let j = 0; j < 3; j++) {
      monitor(
        k,
        ["ship", "reactor", "scan"][j],
        (j - 1) * 1.102,
        1.14,
        0.189,
        0.95,
        0.386,
        -0.283,
      );
      keys(k, (j - 1) * 1.071, 0.884, 0.369, 0.844, 0.132, j, 2);
    }
    sign(k, "POWER CONTROL", 0, 0.618, 0.401, 1.158, 0.133);
  });
  k.person(5.326, 0.007, 0.561, "support", -2.954, {
    id: 4,
    rank: 1,
    pose: "work",
    hands: [
      [-0.2, 0.967, 0.49],
      [0.179, 1.007, 0.524],
    ],
  });
  k.person(7.575, 0.008, 0.462, "engineer", -0.892, { id: 15, pose: "report" });
}
