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
  mustard,
  cyan,
  chair,
  monitor,
  keys,
  sign,
} from "./fittings.js";

function helm(k) {
  // Work in the pilots' frame: the local Z axis now points towards the bow.
  k.at(-1.34, 0, 0, -Q, () => {
    k.box(0, 0.067, 0.881, 2.83, 0.134, 0.64, charcoal);
    k.box(0, 0.411, 0.91, 2.68, 0.651, 0.51, bone);
    k.box(0, 0.413, 0.628, 2.479, 0.477, 0.057, steel);
    for (const s of [-1, 1]) {
      k.box(s * 1.415, 0.406, 0.837, 0.151, 0.745, 0.883, cream);
      k.slab(s * 1.493, 0.409, 0.876, 0.009, 0.493, 0.455, dark);
      k.print("vents", s * 1.5, 0.409, 0.876, 0.42, 0.453, s * Q);
    }
    k.at(0, 0.804, 0.816, [-0.16, 0, 0], () => {
      k.box(0, -0.082, 0, 2.996, 0.159, 1.026, cream);
      k.box(0, -0.005, 0, 2.962, 0.042, 1, charcoal);
      for (let s of [-1, 1]) {
        const x = 0.692 * s;
        keys(k, x, 0.027, -0.292, 0.925, 0.212, s > 0 ? 1 : 4);
        k.slab(x, 0.028, 0.089, 1.08, 0.032, 0.466, black);
        k.print(s > 0 ? "course" : "target", x, 0.047, 0.091, 0.717, 0.423, [
          -Q,
          PI,
          0,
          "YXZ",
        ]);
        for (const d of [-1, 1]) {
          for (let l = 0; l < 3; l++) {
            k.rod(
              x + d * 0.451,
              0.068,
              -0.044 + l * 0.133,
              0.037,
              0.061,
              silver,
              0,
              "metal",
            );
            k.rod(x + d * 0.451, 0.105, -0.044 + l * 0.133, 0.028, 0.015, dark);
          }
          for (let j = 0; j < 4; j++)
            k.glow(
              x + d * 0.561,
              0.032,
              -0.34 + j * 0.097,
              0.052,
              0.031,
              0.062,
              j === 1 ? 0xff6a45 : light,
              "box",
            );
        }
        k.box(x, 0.143, 0.39, 0.87, 0.231, 0.156, black, [-0.43, 0, 0]);
        k.print(
          s > 0 ? "02  /  NAVIGATION" : "01  /  HELM",
          x,
          0.153,
          0.297,
          0.743,
          0.088,
          [0.43, PI, 0, "YXZ"],
        );
      }
      for (let i = 0; i < 3; i++) {
        k.slab((i - 1) * 0.052, 0.033, 0.02, 0.035, 0.031, 0.431, steel);
        k.box(
          (i - 1) * 0.052,
          0.067,
          -0.057 + i * 0.059,
          0.048,
          0.047,
          0.099,
          i === 1 ? red : cream,
        );
      }
      k.box(0, 0.176, 0.439, 0.293, 0.376, 0.233, bone);
      k.put("dome", 0x9f2c24, 0, 0.376, 0.436, 0.108, 0.08, 0.108);
      k.put("ring", mustard, 0, 0.371, 0.436, 0.106, 0.106, 0.073, [Q, 0, 0]);
    });
    for (let s of [-1, 1]) {
      const x = 0.692 * s;
      chair(k, x, 0, 0);
      k.person(x, 0, 0, s > 0 ? "command" : "support", 0, {
        id: s > 0 ? 5 : 2,
        rank: 1,
        pose: "sit",
        seat: 0.46,
        lean: s > 0 ? 0.145 : 0.085,
        hands: [
          [-0.211, 0.787, 0.472],
          [0.213, 0.792, s > 0 ? 0.455 : 0.498],
        ],
        feet: [
          [-0.114, 0, 0.375],
          [0.123, 0, 0.395],
        ],
        curl: [0.1, 0.16],
        head: s > 0 ? [0.08, 0.25, 0.038] : [0.25, -0.15],
      });
    }
  });
}

function stations(k) {
  const plots = [
    "sky",
    "course",
    "signal",
    "ship",
    "reactor",
    "target",
    "scan",
    "saturn",
  ];
  const reports = [
    "bay",
    "scan",
    "target",
    "course",
    "lock",
    "ship",
    "signal",
    "reactor",
  ];
  for (let i = 0; i < 8; i++) {
    const a = PI + ((i + 0.5) * PI) / 8,
      r = 5.074;
    k.at(Math.cos(a) * r, -0.15, Math.sin(a) * r, -a - Q, () => {
      // Each bay has a canted CRT, service strip, working surface and undercut footwell.
      k.slab(0, 0.5, -0.064, 2.062, 1, 0.4, 0x424753);
      k.box(0, 0.742, 0.29, 1.861, 0.154, 0.77, bone);
      k.box(0, 0.813, 0.272, 1.856, 0.081, 0.831, charcoal);
      k.slab(0, 1.42, -0.108, 2.016, 1.267, 0.25, 0x191d27);
      k.box(0, 1.996, -0.078, 2.074, 0.11, 0.33, bone);
      k.glow(0, 1.928, 0.086, 1.862, 0.03, 0.024, light, "slab", 0, 4);
      k.lamp(0, 1.905, 0.1, 1.86, 0.1, light, 7, [0, -1, 0.42]);
      k.box(0, 2.112, -0.044, 2.036, 0.165, 0.33, 0x42434f);
      k.slab(0, 2.206, -0.057, 2.05, 0.045, 0.326, red);
      monitor(k, plots[i], -0.086, 1.573, 0.026, 1.471, 0.533, 0.068);
      for (let j = 0; j < 6; j++) {
        k.glow(
          0.803,
          1.356 + j * 0.083,
          0.036,
          0.145,
          0.044,
          0.041,
          (i + j) % 4 === 0 ? 0xf77754 : j % 2 ? cyan : light,
        );
      }
      k.print(reports[i], -0.457, 1.036, 0.034, 0.721, 0.298);
      k.print("piano", 0.413, 1.044, 0.034, 0.708, 0.279);
      for (let j = 0; j < 3; j++) {
        k.print("patch", (j - 1) * 0.546, 0.857, 0.256, 0.479, 0.284, [
          -Q,
          0,
          0,
        ]);
        keys(k, (j - 1) * 0.546, 0.865, 0.529, 0.489, 0.155, (i + j) % 4, 2);
      }
      k.box(-0.979, 1.334, 0.042, 0.045, 1.194, 0.137, steel);
      if (i === 2 || i === 5) {
        chair(k, 0, 0.0, 1.111, PI);
        k.person(0, 0, 1.111, i === 2 ? "science" : "support", PI, {
          id: i === 2 ? 4 : 3,
          pose: "sit",
          seat: 0.46,
          lean: 0.12,
          head: i === 2 ? [-0.235, 0.35] : [0.045, 0.15],
          hands: [
            [-0.193, 0.898, 0.472],
            [0.183, 0.912, 0.451],
          ],
          earpiece: i === 5,
        });
      }
      if (i === 1 || i === 6) {
        for (let s of [-1, 1]) {
          k.box(
            s * 0.107,
            1.121,
            0.176,
            0.189,
            0.216,
            0.299,
            black,
            [-0.28, 0, 0],
          );
          k.rod(s * 0.107, 1.166, 0.348, 0.071, 0.095, steel, [Q - 0.28, 0, 0]);
          k.rod(s * 0.107, 1.187, 0.393, 0.06, 0.039, black, [Q - 0.28, 0, 0]);
        }
        sign(
          k,
          i === 1 ? "SCIENCE" : "COMMUNICATIONS",
          0,
          0.635,
          0.163,
          0.89,
          0.126,
        );
      }
    });
  }
  // Rail follows the exposed platform, with real breaks for the gangways.
  for (const [first, last] of [
    [3.49, 4.188],
    [4.47, 4.956],
    [5.244, 5.96],
  ]) {
    const p = (a, h, r = 3.388) => [r * Math.cos(a), h, r * Math.sin(a)],
      along = (n, h) =>
        Array.from({ length: n + 1 }, (_, i) =>
          p(first + ((last - first) * i) / n, h),
        );
    k.cable(along(8, 0.771), 0.046, red, 10, "paint");
    k.cable(along(8, 0.4), 0.014, silver, 10, "metal");
    for (const a of [first, last])
      k.put("ball", red, ...p(a, 0.771), 0.046, 0.046, 0.046);
    for (let i = 0; i <= 3; i++) {
      const a = first + (last - first) * (0.08 + i * 0.28);
      k.bar(p(a, 0), p(a, 0.745), 0.022, silver, "rod", "metal");
      k.bar(p(a, 0), p(a, 0.018), 0.062, steel);
      k.bar(p(a, 0.018), p(a, 0.05), 0.034, charcoal);
      k.bar(p(a, 0.72), p(a, 0.748), 0.034, charcoal);
    }
  }
}
export function bridge(k) {
  k.mark("helm", [-1.128, 1.055, 0.037], [-0.252, 0.21, 1], 5.16);
  k.mark("watch", [0.593, 1.04, -0.071], [-0.5, 0.14, 1], 4.284);
  k.mark("comms", [2.336, 1.001, -0.416], [0.052, 0.105, 1], 4.045);
  // Deck zero is the top surface of the command platform, not the base of the dome.
  k.open(() => {
    k.rod(0, -0.253, 0, 5.96, 0.204, 0x434955);
    k.rod(0, -0.181, 0, 5.872, 0.064, 0x4d5564, 0, "carpet");
    k.rod(0, -0.1, 0, 3.851, 0.16, 0x333c48);
    k.rod(0, -0.011, 0, 3.86, 0.022, silver, 0, "metal");
    k.rod(0, -0.004, 0, 3.8, 0.012, 0x566270, 0, "carpet");
  });
  for (let i = 0; i < 40; i++)
    k.at(0, 0, 0, (i * PI) / 20, () =>
      k.slab(0, -0.1, 3.852, 0.006, 0.13, 0.004, black),
    );
  // The dome is one large soft light; the walls are tinted from below as on the stage.
  k.lamp(0.3, 3.9, -0.5, 6, 4.6, 0xfff0dc, 1.5);
  k.lamp(-2.2, 3.2, 2.6, 4, 1.2, 0xffe6cc, 2.6, [0.25, -0.62, -0.75]);
  k.lamp(3.4, 2.9, 2.2, 3, 1.2, 0xd8e6ff, 2.2, [-0.3, -0.6, -0.8]);
  stations(k);
  helm(k);
  chair(k, 0.41, 0.002, 0, -1.345, true);
  k.person(0.41, 0.002, 0, "command", -1.345, {
    id: 12,
    pose: "sit",
    seat: 0.5,
    rank: 2,
    lean: -0.045,
    head: [-0.042, 0.294, -0.044],
    hands: [
      [-0.305, 0.768, 0.196],
      [0.312, 0.771, 0.132],
    ],
    feet: [
      [-0.146, 0, 0.47],
      [0.156, 0, 0.413],
    ],
  });
  k.person(1.98, 0.003, -0.647, "science", -0.92, {
    id: 9,
    pose: "report",
    rank: 1,
  });
  k.person(3.039, 0, -0.229, "support", -0.72, {
    id: 13,
    pose: "listen",
    rank: 1,
    head: [0.08, -0.08, -0.05],
  });
  k.person(0.284, 0, -2.698, "science", -0.604, {
    id: 8,
    pose: "rest",
    head: [0.1, 0.155],
  });
}
