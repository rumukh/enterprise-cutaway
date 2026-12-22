import * as T from "three";
import { V, mix, ramp, girth } from "./kit.js";
import { held, shared } from "./props.js";

const flat = Math.PI / 2,
  ink = 0x17191c,
  sole = 0x24282c,
  brass = 0xe0b469,
  leather = 0x7a4f33,
  steel = 0xb3bfc2;
export const skins = [0xf0c2a2, 0xdda47f, 0xbf8257, 0x93603f, 0x66422f];
export const hairs = {
  black: 0x211c1d,
  brown: 0x4a3022,
  chestnut: 0x7d482a,
  ginger: 0xb5622c,
  blond: 0xd3a95f,
  grey: 0xa3a5aa,
};

// Duty uniforms: department shirt, black collar and trousers, gold braid on the cuffs.
const duty = (top, more) => ({
  kind: "tunic",
  top,
  trim: 0xe6bd62,
  legs: 0x1f242b,
  boot: 0x13161a,
  ...more,
});
export const wardrobe = {
  command: duty(0xe6aa3d),
  science: duty(0x318fc8),
  support: duty(0xd33730),
  medic: duty(0x7fbcd2, { sleeves: "short" }),
  engineer: duty(0xc8472f, {
    kind: "coverall",
    legs: 0xc8472f,
    pocket: 0xa83a27,
    pads: 0x8e3122,
    sleeves: "rolled",
  }),
};
export const looks = [
  { skin: 1, hair: "crop", tone: "brown" },
  { f: 1, skin: 3, hair: "bun", tone: "black" },
  { skin: 4, hair: "curls", tone: "black", size: 1.03 },
  { f: 1, skin: 0, hair: "bob", tone: "ginger", size: 0.97 },
  { skin: 0, hair: "crop", tone: "blond", beard: 1, size: 1.04 },
  { f: 1, skin: 1, hair: "tail", tone: "black" },
  { skin: 2, hair: "crop", tone: "black", moustache: 1 },
  { f: 1, skin: 4, hair: "afro", tone: "brown" },
  { skin: 1, hair: "sleek", tone: "black", glasses: 1, size: 0.98 },
  { f: 1, skin: 0, hair: "braid", tone: "blond", size: 1.01 },
  { skin: 3, hair: "crop", tone: "grey", beard: 1 },
  { f: 1, skin: 2, hair: "sleek", tone: "chestnut" },
  { skin: 1, hair: "crop", tone: "grey", size: 1.01 },
  { f: 1, skin: 3, hair: "curls", tone: "black", size: 0.965 },
  { skin: 2, hair: "crop", tone: "chestnut", beard: 1 },
  { f: 1, skin: 1, hair: "bob", tone: "brown", glasses: 1 },
];
// World metres from the soles. A seat height replaces the hip height; index 0 is the -X side.
export const poses = {
  stand: {
    hip: 0.9,
    feet: [
      [-0.1, 0, -0.01],
      [0.11, 0, 0.05],
    ],
    hands: [
      [-0.25, 0.86, 0.07],
      [0.25, 0.86, 0.06],
    ],
  },
  walk: {
    hip: 0.86,
    lean: 0.05,
    feet: [
      [-0.08, 0.05, -0.34],
      [0.08, 0.01, 0.28],
    ],
    toes: [0.7, -0.2],
    hands: [
      [-0.23, 0.9, 0.22],
      [0.23, 0.88, -0.17],
    ],
  },
  sit: {
    seat: 0.45,
    lean: 0.06,
    feet: [
      [-0.12, 0, 0.42],
      [0.12, 0, 0.47],
    ],
    hands: [
      [-0.12, 0.65, 0.33],
      [0.12, 0.65, 0.35],
    ],
    palm: ["down", "down"],
  },
  work: {
    hip: 0.9,
    lean: 0.14,
    feet: [
      [-0.11, 0, -0.02],
      [0.12, 0, 0.06],
    ],
    hands: [
      [-0.17, 0.97, 0.42],
      [0.17, 0.97, 0.42],
    ],
    palm: ["down", "down"],
    head: [0.32, 0],
  },
  carry: {
    hip: 0.875,
    lean: -0.04,
    feet: [
      [-0.09, 0.03, -0.25],
      [0.09, 0, 0.24],
    ],
    toes: [0.5, -0.1],
    hands: [
      [-0.175, 1.04, 0.36],
      [0.175, 1.04, 0.36],
    ],
  },
  reach: {
    hip: 0.9,
    lean: 0.06,
    feet: [
      [-0.1, 0, -0.04],
      [0.1, 0, 0.05],
    ],
    hands: [
      [-0.2, 0.93, 0.3],
      [0.16, 1.62, 0.5],
    ],
    palm: ["down", "side"],
    head: [-0.3, -0.12],
  },
  kneel: {
    hip: 0.483,
    lean: 0.2,
    feet: [
      [-0.11, 0, 0.3],
      [0.1, 0, -0.43],
    ],
    toes: [0, 1.25],
    hands: [
      [-0.16, 0.42, 0.5],
      [0.16, 0.36, 0.5],
    ],
    head: [0.3, 0],
  },
  report: {
    hip: 0.898,
    lean: 0.026,
    head: [0.43, -0.08],
    feet: [
      [-0.13, 0, 0.07],
      [0.13, 0, -0.06],
    ],
    hands: [
      [-0.12, 1.13, 0.32],
      [0.095, 1.15, 0.3],
    ],
    both: "slate",
    curl: [0.55, 0.6],
  },
  listen: {
    hip: 0.9,
    head: [0.08, -0.34, -0.07],
    feet: [
      [-0.12, 0, 0.04],
      [0.115, 0, -0.08],
    ],
    hands: [
      [-0.22, 0.84, 0.125],
      [0.118, 1.56, 0.039],
    ],
    palm: ["side", "side"],
    curl: [0.42, 0.16],
    earpiece: true,
  },
  scan: {
    hip: 0.89,
    lean: 0.12,
    head: [0.29, 0.15],
    feet: [
      [-0.1, 0, 0],
      [0.14, 0, 0.14],
    ],
    hands: [
      [-0.115, 1.075, 0.244],
      [0.205, 1.16, 0.497],
    ],
    hold: ["tricorder", "scanner"],
  },
  rest: {
    hip: 0.885,
    feet: [
      [-0.105, 0, 0.075],
      [0.12, 0, -0.105],
    ],
    hands: [
      [-0.04, 0.985, -0.188],
      [0.034, 0.972, -0.2],
    ],
    elbow: [0.2, -0.44, -1],
    head: [-0.07, 0.23],
  },
};

// Two-bone reach: where the elbow or knee goes when the end must land on `goal`.
function solve(root, goal, a, b, pole) {
  const dir = goal.clone().sub(root),
    d = T.MathUtils.clamp(
      dir.length(),
      Math.abs(a - b) + 0.02,
      (a + b) * 0.998,
    );
  dir.normalize();
  const along = (a * a - b * b + d * d) / (2 * d),
    lift = Math.sqrt(Math.max(0, a * a - along * along));
  const out = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize();
  return [
    root.clone().addScaledVector(dir, along).addScaledVector(out, lift),
    root.clone().addScaledVector(dir, d),
  ];
}
// Local -Y runs along the bone, +Z leans toward `side`.
function bone(kit, from, to, side, fn) {
  const y = from.clone().sub(to).normalize(),
    x = new T.Vector3().crossVectors(y, side);
  if (x.lengthSq() < 1e-4) x.crossVectors(y, V(0, 1, 0.05));
  x.normalize();
  const basis = new T.Matrix4().makeBasis(
    x,
    y,
    new T.Vector3().crossVectors(x, y),
  );
  kit.at(
    from.x,
    from.y,
    from.z,
    new T.Quaternion().setFromRotationMatrix(basis),
    fn,
  );
}
function leg(kit, s, hip, foot, pitch, wear) {
  const c = wear.legs,
    front = V(s * 0.1, 0.12, 1);
  const [knee, ankle] = solve(
    hip,
    foot
      .clone()
      .add(
        V(
          0,
          0.09 * Math.cos(pitch) +
            (pitch > 0 ? 0.187 : -0.083) * Math.sin(pitch),
          0,
        ),
      ),
    0.42,
    0.4,
    front,
  );
  bone(kit, hip, knee, front, () => {
    kit.put("ball", c, 0, 0, 0, 0.075, 0.075, 0.075);
    kit.put("taper", c, 0, -0.21, 0, 0.075, 0.42, 0.075);
    if (wear.pocket) {
      kit.box(s * 0.068, -0.22, 0.004, 0.028, 0.13, 0.09, wear.pocket);
      kit.box(
        s * 0.071,
        -0.168,
        0.004,
        0.03,
        0.028,
        0.095,
        mix(wear.pocket, 0xffffff, 0.12),
      );
    }
  });
  bone(kit, knee, ankle, front, () => {
    kit.put("ball", c, 0, 0, 0, 0.06, 0.06, 0.06);
    kit.put("taper", c, 0, -0.19, 0, 0.06, 0.38, 0.06);
    if (wear.pads)
      kit.put("ball", wear.pads, 0, -0.004, 0.03, 0.048, 0.06, 0.038);
    for (const [y, r, tilt] of [
      [-0.055, 0.053, 0.2],
      [-0.2, 0.05, -0.15],
    ])
      kit.put("ring", c, 0, y, 0, r, r, 0.06, [flat + tilt, 0, 0]);
    kit.rod(0, -0.31, 0, 0.052, 0.16, wear.boot);
    kit.put(
      "ring",
      mix(wear.boot, 0xffffff, 0.18),
      0,
      -0.232,
      0,
      0.051,
      0.051,
      0.1,
      [flat, 0, 0],
    );
  });
  kit.at(ankle.x, ankle.y, ankle.z, [pitch, s * 0.14, 0], () => {
    kit.put("ball", wear.boot, 0, 0, -0.002, 0.05, 0.056, 0.056);
    kit.box(0, -0.038, 0.045, 0.086, 0.07, 0.225, wear.boot);
    kit.put("ball", wear.boot, 0, -0.036, 0.142, 0.045, 0.036, 0.05);
    kit.box(0, -0.079, 0.052, 0.098, 0.022, 0.27, sole);
  });
}
function hand(kit, s, curl, color) {
  kit.put("ball", color, 0, -0.262, 0, 0.018, 0.043, 0.035);
  [0.92, 1, 0.96, 0.8].forEach((len, i) =>
    kit.at(0, -0.296, 0.0255 - i * 0.017, [0, 0, -s * curl], () => {
      kit.put("dot", color, 0, -0.013 * len, 0, 0.0088, 0.021 * len, 0.0086);
      kit.at(0, -0.029 * len, 0, [0, 0, -s * curl * 1.1], () =>
        kit.put("dot", color, 0, -0.012 * len, 0, 0.0078, 0.018 * len, 0.0078),
      );
    }),
  );
  kit.at(-s * 0.006, -0.245, 0.03, [-0.65, 0, -s * curl * 0.5], () => {
    kit.put("dot", color, 0, -0.014, 0, 0.0105, 0.026, 0.011);
    kit.at(0, -0.034, 0, [0.35, 0, -s * curl * 0.4], () =>
      kit.put("dot", color, 0, -0.01, 0, 0.0085, 0.018, 0.009),
    );
  });
}
function arm(
  kit,
  s,
  root,
  goal,
  { palm = "side", curl = 0.35, elbow = [0.5, -1, -0.6] },
  wear,
  skin,
) {
  const [joint, end] = solve(
    root,
    goal,
    0.28,
    0.27,
    V(s * elbow[0], elbow[1], elbow[2]),
  );
  const sleeves = wear.sleeves ?? "long",
    c = wear.top;
  const thumb = {
    side: V(0, 1, 1),
    down: V(-s, 0.05, 0.05),
    up: V(s, 0.05, 0.05),
  }[palm];
  bone(kit, root, joint, V(0, 0, 1), () => {
    kit.put("ball", c, 0, -0.002, 0, 0.053, 0.055, 0.053);
    kit.put(
      "taper",
      sleeves === "short" ? skin : c,
      0,
      -0.14,
      0,
      sleeves === "short" ? 0.046 : 0.052,
      0.28,
      sleeves === "short" ? 0.046 : 0.052,
    );
    if (sleeves === "short") {
      kit.put("taper", c, 0, -0.065, 0, 0.059, 0.13, 0.059);
      kit.put("ring", c, 0, -0.128, 0, 0.047, 0.047, 0.07, [flat, 0, 0]);
    }
    if (sleeves === "rolled")
      for (const y of [-0.222, -0.24])
        kit.put("ring", c, 0, y, 0, 0.043, 0.043, 0.13, [flat, 0, 0]);
  });
  bone(kit, joint, end, thumb, () => {
    const low = sleeves === "long" ? c : skin;
    kit.put("ball", low, 0, 0, 0, 0.0405, 0.043, 0.0405);
    kit.put("taper", low, 0, -0.112, 0, 0.0405, 0.225, 0.0405);
    if (sleeves === "long") {
      for (const y of [-0.04, -0.085])
        kit.put("ring", c, 0, y, 0, 0.035, 0.035, 0.06, [flat + 0.2, 0, 0]);
      for (let i = 0; i <= (wear.rank ?? 0); i++)
        kit.put(
          "ring",
          wear.trim,
          0,
          -0.214 + i * 0.018,
          0,
          0.0305,
          0.0305,
          0.045,
          [flat, 0, 0],
        );
    } else if (s < 0) {
      kit.put("hoop", leather, 0, -0.205, 0, 0.0325, 0.016, 0.0325);
      kit.put(
        "rod",
        steel,
        0.033,
        -0.205,
        0,
        0.014,
        0.006,
        0.014,
        [0, 0, flat],
        "metal",
      );
    }
    hand(kit, s, curl, skin);
  });
  return end;
}
function torso(kit, f, wear, skin) {
  const { kind, top, trim } = wear,
    female = f === "f",
    grow = kind === "coverall" ? 1.04 : 1;
  const around = (y, a, out = 0) => {
    const chest = female
      ? 0.02 *
        Math.max(0, 1 - ((y - 0.345) / 0.075) ** 2) *
        Math.max(0, Math.cos(a))
      : 0;
    const r = ramp(girth[f], y) * grow + out;
    return [r * Math.sin(a), y, 0.66 * r * Math.cos(a) + chest];
  };
  const stud = (shape, color, y, a, w, h, d, out = 0, roll = 0, finish) =>
    kit.put(
      shape,
      color,
      ...around(y, a, out),
      w,
      h,
      d,
      [0, Math.atan2(Math.sin(a), Math.cos(a) / 0.66), roll],
      finish,
    );
  const strap = (points, r, color) =>
    kit.path(
      points.map((p) => around(...p)),
      r,
      color,
    );
  const band = (color, y, h, out = 0.002) => {
    const r = ramp(girth[f], y) * grow + out;
    kit.put("hoop", color, 0, y, 0, r, h, 0.66 * r);
  };
  const collar = (color, r = 0.056, y = 0.55, t = 0.14) =>
    kit.put("ring", color, 0, y, 0, r, r * 0.95, t, [flat, 0, 0]);
  kit.put("hips", wear.legs, 0, 0, 0, 1, 1, 0.66);
  kit.put(female ? "topF" : "topM", top, 0, 0, 0, grow, 1, 0.66 * grow);
  kit.put("rod", skin, 0, 0.57, 0.002, 0.045, 0.12, 0.047);
  const dark = mix(top, 0x000000, 0.32);
  ({
    tunic() {
      band(dark, 0.008, 0.012, 0.002);
      for (const s of [-1, 1])
        strap(
          [
            [0.53, s * 0.55, 0.003],
            [0.48, s * 0.72, 0.002],
            [0.42, s * 0.95, 0.001],
          ],
          0.0024,
          dark,
        );
      collar(ink, 0.059, 0.55, 0.24);
      for (const s of [-1, 1])
        strap(
          [
            [0.55, s * 1.4, 0.003],
            [0.535, s * 0.55, 0.005],
            [0.506, 0, 0.005],
          ],
          0.009,
          ink,
        );
      const a = 0.49;
      kit.at(
        ...around(0.384, a, 0.007),
        [female ? -0.21 : 0.04, 0.37, -0.08],
        () => {
          kit.put("badge", ink, 0, 0, 0, 0.06, 0.079, 1);
          kit.put("badge", 0xffd978, 0, 0, 0.0012, 0.052, 0.069, 1, 0, "lit");
          if (wear.dept === "science" || wear.dept === "medic") {
            kit.put(
              "ring",
              ink,
              0,
              0.005,
              0.003,
              0.011,
              0.004,
              0.008,
              [0, 0, 0.55],
            );
            kit.put("dot", ink, 0, 0.005, 0.004, 0.004, 0.004, 0.001);
          } else if (wear.dept === "command") {
            for (let i = 0; i < 3; i++)
              kit.put(
                "dot",
                ink,
                0,
                0.006,
                0.003,
                0.002,
                i ? 0.01 : 0.016,
                0.001,
                [0, 0, (i * Math.PI) / 3],
              );
          } else {
            kit.put(
              "ring",
              ink,
              0,
              0.005,
              0.003,
              0.006,
              0.008,
              0.01,
              [0, 0, -0.6],
            );
          }
        },
      );
    },
    coverall() {
      strap(
        [
          [0.06, 0],
          [0.16, 0],
          [0.26, 0],
          [0.36, 0],
          [0.45, 0],
          [0.52, 0],
        ],
        0.004,
        ink,
      );
      for (const s of [-1, 1]) {
        stud("box", wear.pocket, 0.35, s * 0.55, 0.075, 0.08, 0.014, 0.002);
        stud("box", dark, 0.385, s * 0.55, 0.08, 0.02, 0.018, 0.003);
      }
      band(leather, 0.03, 0.04, 0.008);
      stud("box", brass, 0.03, 0, 0.05, 0.036, 0.014, 0.008, 0, "metal");
      stud("box", leather, -0.02, 1.3, 0.08, 0.1, 0.05, 0.03);
      stud("rod", steel, 0.05, 1.4, 0.008, 0.11, 0.008, 0.04, 0, "metal");
      stud("box", 0xf0a33c, 0.05, 1.15, 0.018, 0.09, 0.018, 0.04);
      stud("dot", trim, 0.43, 0.5, 0.013, 0.017, 0.004, 0.003, 0, "metal");
      collar(top, 0.055, 0.55, 0.18);
    },
  })[kind]();
}
function head(kit, who, wear, [nod, yaw, roll = 0]) {
  const c = skins[who.skin ?? 0],
    tone = hairs[who.tone ?? "brown"],
    lip = mix(c, 0x832e28, 0.63);
  const iris = [0x4c7f8f, 0x5b3a22, 0x4f7a4a][
    (who.skin ?? 0) ? 1 : who.f ? 2 : 0
  ];
  kit.at(0, 0.6, 0.012, [nod, yaw, roll], () => {
    kit.put(who.f ? "faceF" : "faceM", c, 0, 0, 0, 1, 1, 1);
    kit.put("dot", c, 0, 0.061, 0.101, who.f ? 0.01 : 0.0115, 0.009, 0.012);
    if (who.earpiece) {
      kit.rod(0.095, 0.081, -0.003, 0.023, 0.02, ink, [0, 0, flat]);
      kit.rod(0.112, 0.081, -0.003, 0.015, 0.029, steel, [0, 0, flat], "metal");
      kit.rod(0.132, 0.081, -0.003, 0.009, 0.016, brass, [0, 0, flat], "metal");
    }
    for (const s of [-1, 1]) {
      kit.put(
        "dot",
        mix(c, 0x7a3a2c, 0.12),
        s * 0.0095,
        0.058,
        0.093,
        0.0075,
        0.0065,
        0.0085,
      );
      kit.put("dot", c, s * 0.082, 0.08, -0.006, 0.011, 0.026, 0.018, [
        0,
        s * 0.35,
        0,
      ]);
      kit.put(
        "dot",
        mix(c, 0x7a3a2c, 0.3),
        s * 0.0885,
        0.081,
        -0.002,
        0.005,
        0.015,
        0.009,
        [0, s * 0.35, 0],
      );
      kit.put("dot", 0xf8f5ef, s * 0.031, 0.0915, 0.084, 0.015, 0.0087, 0.009, [
        0,
        s * 0.3,
        0,
      ]);
      kit.put("dot", iris, s * 0.0305, 0.0915, 0.0917, 0.0066, 0.0068, 0.0034);
      kit.put("dot", ink, s * 0.0305, 0.0915, 0.094, 0.0038, 0.004, 0.0018);
      kit.put(
        "dot",
        0xfff8ef,
        s * 0.0305 - 0.0014,
        0.093,
        0.0956,
        0.0014,
        0.0014,
        0.0008,
        0,
        "lit",
      );
      kit.put(
        "dot",
        mix(tone, 0x512722, 0.45),
        s * 0.031,
        0.0971,
        0.087,
        0.0153,
        0.00165,
        0.005,
        [0, s * 0.35, s * 0.04],
      );
      kit.put(
        "dot",
        mix(tone, c, 0.12),
        s * 0.032,
        0.1142,
        0.089,
        0.0165,
        who.f ? 0.0028 : 0.0038,
        0.005,
        [0, s * 0.35, -s * 0.12],
      );
      kit.put("dot", lip, s * 0.009, 0.031, 0.085, 0.011, 0.0026, 0.005, [
        0,
        s * 0.25,
        s * (who.smile ?? 0.12),
      ]);
    }
    kit.put("dot", lip, 0, 0.0262, 0.0838, 0.0115, 0.0042, 0.006);
    const cap = (shape, w = 0.0895, h = 0.113, d = 0.103) =>
      kit.put(shape, tone, 0, 0.093, -0.006, w, h, d);
    const styles = {
      crop: () => cap("crop"),
      sleek: () => cap("sleek"),
      bob: () => cap("bob", 0.096, 0.115, 0.107),
      bun() {
        cap("sleek");
        kit.put("ball", tone, 0, 0.178, -0.082, 0.043, 0.04, 0.043);
        kit.put("ring", tone, 0, 0.168, -0.076, 0.036, 0.036, 0.12, [
          flat - 0.75,
          0,
          0,
        ]);
        kit.put("ring", wear.trim, 0, 0.158, -0.07, 0.03, 0.03, 0.07, [
          flat - 0.75,
          0,
          0,
        ]);
      },
      tail() {
        cap("sleek");
        kit.put(
          "ring",
          wear.trim,
          0,
          0.15,
          -0.1,
          0.02,
          0.02,
          0.12,
          [0.5, 0, 0],
        );
        for (let i = 0; i < 6; i++)
          kit.put(
            "dot",
            tone,
            0.004 * i,
            0.145 - i * 0.034,
            -0.12 - Math.sin(i * 0.55) * 0.03,
            0.03 - i * 0.0025,
            0.034,
            0.03 - i * 0.0025,
          );
      },
      braid() {
        cap("sleek");
        for (let i = 0; i < 11; i++) {
          const t = i / 10,
            x = 0.05 + t * 0.07,
            y = 0.03 - t * 0.27,
            z = -0.085 + Math.sin(t * 2.2) * 0.2;
          kit.put(
            "dot",
            tone,
            x + (i % 2 ? 0.007 : -0.007),
            y,
            z,
            0.022 - t * 0.006,
            0.02,
            0.021 - t * 0.005,
            [0, 0, i % 2 ? 0.5 : -0.5],
          );
        }
        kit.put("ring", wear.trim, 0.122, -0.262, 0.078, 0.014, 0.014, 0.12, [
          flat,
          0,
          0,
        ]);
        kit.put("dot", tone, 0.124, -0.285, 0.08, 0.013, 0.025, 0.013);
      },
      curls: () => tufts(24, 1, 0.029),
      afro: () => tufts(46, 1.24, 0.036),
    };
    const tufts = (n, grow, size) => {
      cap("crop");
      for (let i = 0; i < n; i++) {
        const a = i * 2.4,
          up = 1 - ((i + 0.5) / n) * 1.12,
          r = Math.sqrt(Math.max(0, 1 - up * up));
        const z = Math.cos(a) * r;
        if (z > 0.35 && up < 0.62) continue;
        kit.put(
          "dot",
          tone,
          Math.sin(a) * r * 0.086 * grow,
          0.1 + up * 0.11 * grow,
          -0.012 + z * 0.096 * grow,
          size,
          size,
          size,
        );
      }
    };
    styles[who.hair ?? "crop"]();
    if (who.beard) kit.put("beard", tone, 0, 0.03, 0.021, 0.066, 0.064, 0.074);
    if (who.beard || who.moustache)
      for (const s of [-1, 1])
        kit.put("dot", tone, s * 0.015, 0.0425, 0.0885, 0.019, 0.0065, 0.0085, [
          0,
          s * 0.45,
          -s * 0.3,
        ]);
    if (who.glasses) {
      for (const s of [-1, 1]) {
        kit.put("ring", ink, s * 0.031, 0.09, 0.1, 0.0195, 0.0175, 0.03);
        kit.bar([s * 0.05, 0.094, 0.098], [s * 0.084, 0.094, 0.0], 0.0022, ink);
      }
      kit.bar([-0.012, 0.094, 0.101], [0.012, 0.094, 0.101], 0.0022, ink);
    }
  });
}
export function person(kit, x, y, z, turn, options = {}) {
  const who = { ...looks[(options.id ?? 0) % looks.length], ...options };
  const pose = { ...poses[options.pose ?? "stand"], ...options };
  const wear = { ...wardrobe[who.wear], rank: who.rank, dept: who.wear };
  const f = who.f ? "f" : "m",
    size = who.size ?? 1,
    skin = skins[who.skin ?? 0];
  const world = (p) => V(...p).multiplyScalar(1 / size),
    seated = pose.seat !== undefined;
  kit.at(
    x,
    y,
    z,
    turn,
    () => {
      const hip = V(
        0,
        seated ? pose.seat / size + 0.085 : pose.hip,
        pose.back ?? 0,
      );
      const tilt = new T.Quaternion().setFromEuler(
        new T.Euler(pose.lean ?? 0, pose.twist ?? 0, pose.roll ?? 0),
      );
      kit.at(hip.x, hip.y, hip.z, tilt, () => {
        torso(kit, f, wear, skin);
        head(
          kit,
          { ...who, earpiece: pose.earpiece },
          wear,
          pose.head ?? [0, 0],
        );
      });
      const palms = [-1, 1].map((s, i) => {
        leg(
          kit,
          s,
          V(s * 0.08, 0, 0).add(hip),
          world(pose.feet[i]),
          pose.toes?.[i] ?? 0,
          wear,
        );
        const grip = pose.hold?.[i] || pose.both;
        const root = V(s * (who.f ? 0.146 : 0.168), 0.44, 0)
          .applyQuaternion(tilt)
          .add(hip);
        return arm(
          kit,
          s,
          root,
          world(pose.hands[i]),
          {
            palm: pose.palm?.[i],
            curl: pose.curl?.[i] ?? (grip ? 0.85 : 0.35),
            elbow: pose.elbow,
          },
          wear,
          skin,
        );
      });
      palms.forEach(
        (p, i) =>
          pose.hold?.[i] &&
          kit.at(p.x, p.y, p.z, 0, () => held[pose.hold[i]](kit, i ? 1 : -1)),
      );
      const middle = palms[0].clone().add(palms[1]).multiplyScalar(0.5);
      if (pose.both)
        kit.at(middle.x, middle.y, middle.z, 0, () => shared[pose.both](kit));
    },
    size,
  );
}
