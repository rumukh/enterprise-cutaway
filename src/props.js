const flat = Math.PI / 2,
  coal = 0x2b3336,
  cream = 0xf3ead6,
  steel = 0xb3bfc2;

export function mug(kit, x, y, z, color, turn = 0) {
  kit.at(x, y, z, turn, () => {
    kit.put("cup", color, 0, 0, 0, 0.038, 0.092, 0.038);
    kit.rod(0, 0.074, 0, 0.033, 0.004, 0x3a2418);
    kit.put("ring", color, 0.045, 0.048, 0, 0.023, 0.027, 0.04);
  });
}
export function book(kit, x, y, z, color, turn = 0) {
  kit.at(x, y, z, turn, () => {
    for (const s of [-1, 1])
      kit.at(0, 0, 0, [0, 0, s * 0.22], () => {
        kit.box(s * 0.076, 0, 0, 0.15, 0.008, 0.21, color);
        kit.box(s * 0.072, 0.011, 0, 0.138, 0.016, 0.196, cream);
        for (let i = 0; i < 6; i++)
          kit.slab(
            s * 0.072,
            0.0195,
            -0.07 + i * 0.026,
            0.105,
            0.001,
            0.005,
            0x8d8779,
          );
      });
  });
}
export function crate(kit, color = 0x93a5ae, trim = 0xdf7a35) {
  kit.box(0, 0, 0, 0.33, 0.22, 0.28, color);
  for (const s of [-1, 1]) kit.box(s * 0.12, 0, 0, 0.03, 0.228, 0.288, trim);
}
// Drawn upright at the palm; `s` is the side of the body.
export const held = {
  mug: (kit, s) =>
    mug(kit, -s * 0.045, -0.05, 0, 0xdb6b4c, s > 0 ? Math.PI : 0),
  spoon: (kit, s) => {
    kit.bar(
      [-s * 0.02, 0.02, -0.02],
      [-s * 0.03, -0.03, 0.12],
      0.004,
      steel,
      "rod",
      "metal",
    );
    kit.put(
      "dot",
      steel,
      -s * 0.031,
      -0.034,
      0.135,
      0.014,
      0.006,
      0.02,
      0,
      "metal",
    );
  },
  tricorder(kit, s) {
    kit.at(-s * 0.062, -0.035, 0, -s * 0.24, () => {
      kit.box(0, 0, 0, 0.133, 0.177, 0.084, 0x202126);
      kit.box(0, -0.016, 0.043, 0.13, 0.012, 0.004, steel);
      kit.box(0, -0.052, 0.043, 0.042, 0.019, 0.005, 0xb99c62);
      kit.box(0, 0.029, 0.041, 0.121, 0.063, 0.009, 0x75787b);
      for (let i = -1; i <= 1; i++)
        kit.rod(0.033 * i, 0.029, 0.051, 0.011, 0.014, coal, [flat, 0, 0]);
      kit.at(0, 0.085, 0.037, [0.35, 0, 0], () => {
        kit.box(0, 0.041, 0, 0.133, 0.085, 0.015, steel);
        kit.box(0, 0.048, -0.009, 0.11, 0.054, 0.009, coal);
        kit.glow(0, 0.048, -0.014, 0.077, 0.036, 0.003, 0xa1deeb);
        for (let i = -1; i <= 1; i++)
          kit.glow(
            i * 0.028,
            0.014,
            -0.01,
            0.014,
            0.006,
            0.004,
            i ? 0xf78836 : 0xffea94,
          );
      });
      kit.cable(
        [
          [-0.065, 0.061, 0],
          [-0.086, -0.074, 0.022],
          [0, -0.16, 0.053],
          [0.086, -0.084, 0.048],
          [0.065, 0.061, 0],
        ],
        0.005,
        coal,
        12,
      );
    });
  },
  scanner(kit, s) {
    kit.at(-s * 0.023, 0.01, 0.021, [-0.1, 0, -0.08 * s], () => {
      kit.rod(0, 0, 0, 0.017, 0.127, steel, 0, "metal");
      kit.rod(0, 0.05, 0, 0.022, 0.025, coal);
      kit.rod(0, -0.061, 0, 0.028, 0.028, 0x414551);
      kit.rod(0, -0.086, 0, 0.023, 0.025, 0xb1b8c8, 0, "metal");
      kit.rod(0, -0.101, 0, 0.015, 0.009, 0x93e9ed, 0, "lit");
      kit.rod(0, 0.075, 0, 0.011, 0.028, 0xc87234);
    });
  },
  wrench(kit, s) {
    kit.bar(
      [-s * 0.02, 0.0, -0.05],
      [-s * 0.02, -0.03, 0.2],
      0.01,
      steel,
      "rod",
      "metal",
    );
    kit.put(
      "ring",
      steel,
      -s * 0.02,
      -0.034,
      0.225,
      0.026,
      0.026,
      0.09,
      [0, flat, 0],
      "metal",
    );
  },
  flask(kit, s) {
    kit.put(
      "cone",
      0xbfe8ee,
      -s * 0.035,
      -0.02,
      0.03,
      0.055,
      0.12,
      0.055,
      0,
      "glass",
    );
    kit.put(
      "taper",
      0x63d6b4,
      -s * 0.035,
      -0.05,
      0.03,
      0.036,
      0.045,
      0.036,
      [Math.PI, 0, 0],
      "lit",
    );
    kit.rod(-s * 0.035, 0.055, 0.03, 0.013, 0.05, 0xdff4f6, 0, "glass");
  },
  tablet(kit, s) {
    kit.at(-s * 0.1, 0.03, 0.05, [-0.75, 0, 0], () => {
      kit.box(0, 0, 0, 0.23, 0.16, 0.012, coal);
      kit.glow(0, 0, 0.0075, 0.205, 0.136, 0.001, 0x9fe3dc);
      for (let i = 0; i < 4; i++)
        kit.glow(
          -0.05 + (i % 2) * 0.02,
          0.04 - i * 0.026,
          0.0085,
          0.08 + (i % 3) * 0.02,
          0.008,
          0.001,
          0x2f6f6a,
        );
    });
  },
};
export const shared = {
  crate: (kit) => crate(kit),
  slate(kit) {
    // Bezel faces the reader, with a clip, stylus and record switch on the outside.
    kit.at(0, 0, 0, [-2.16, 0, 0], () => {
      kit.box(0, 0, 0, 0.218, 0.274, 0.021, 0xab3933);
      kit.box(0, -0.015, 0.011, 0.185, 0.204, 0.008, 0x242b32);
      kit.box(0, -0.015, 0.016, 0.172, 0.19, 0.003, 0xdee0cb);
      for (let i = 0; i < 8; i++)
        kit.slab(
          -0.016,
          0.053 - i * 0.019,
          0.018,
          0.091 + (i % 3) * 0.02,
          0.004,
          0.001,
          0x657484,
        );
      kit.box(0.006, 0.105, 0.013, 0.109, 0.031, 0.008, 0x23282a);
      kit.glow(0.071, 0.105, 0.013, 0.013, 0.012, 0.003, 0xffd777);
      kit.box(0, 0.091, -0.013, 0.157, 0.016, 0.01, coal);
      kit.box(-0.015, 0.092, -0.02, 0.1, 0.007, 0.007, steel);
      kit.box(0.003, -0.031, -0.012, 0.076, 0.031, 0.004, 0x873328);
      kit.box(-0.009, -0.029, -0.015, 0.042, 0.005, 0.002, 0xe8c975);
    });
  },
  book: (kit) =>
    kit.at(0, 0.02, 0.03, [-0.69, 0, 0], () => book(kit, 0, 0, 0, 0xa8483a)),
};
