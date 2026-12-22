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
  teak,
  ruby,
  orange,
  light,
  mustard,
  cyan,
  mint,
  aqua,
  chair,
  monitor,
  keys,
  sign,
  locker,
  caseBox,
  door,
  panel,
  consoleUnit,
} from "./fittings.js";
import { sickbay, transporter, laboratory } from "./science.js";
import { quarters, tableRoom } from "./habitation.js";

const locations = {
  briefing: "BRIEFING ROOM",
  sickbay: "SICKBAY",
  quarters: "CREW QUARTERS",
  transporter: "TRANSPORTER",
  chess: "RECREATION",
  lab: "LABORATORY",
  grow: "HYDROPONICS",
  support: "LIFE SUPPORT",
  systems: "DATA PROCESSING",
  stores: "CARGO  02",
  aux: "AUXILIARY",
};
// Deck 6 is a continuous walk along the open edge of the saucer. The other
// wedges and the secondary hull have their own, less densely occupied watches.
const tour = [
  "briefing",
  "sickbay",
  "lab",
  "chess",
  "quarters",
  "transporter",
  "grow",
  "systems",
  "support",
  "stores",
];
const primary = [
  "quarters",
  "systems",
  "quarters",
  "lab",
  "support",
  "stores",
  "quarters",
  "aux",
  "systems",
  "quarters",
  "grow",
  "systems",
];
const secondary = [
  "systems",
  "support",
  "stores",
  "aux",
  "systems",
  "stores",
  "quarters",
  "support",
  "lab",
  "aux",
  "support",
];
export function saucerRoom(k, w, deck, j, port) {
  const index = deck * 11 + j + (port ? 29 : 0),
    hero = deck === 4 && !port;
  let type = hero
    ? tour[j]
    : primary[(deck * 5 + j + (port ? 7 : 0)) % primary.length];
  if (deck === 5 && j === 0 && port) type = "transporter";
  if (deck === 6 && j === 1 && port) type = "briefing";
  if (deck === 3 && j === 3 && port) type = "chess";
  if (deck === 7) type = port ? "aux" : "systems";
  cabin(k, w, type, index, hero || index % 3 === 1, hero);
}
export function hullRoom(k, deck, j) {
  const seed = (deck + 4) * 13 + j;
  let type = secondary[(j + (deck + 4) * 4) % secondary.length];
  if (deck === -2 && j === 4) type = "sickbay";
  if (deck === 3 && j === 7) type = "transporter";
  cabin(k, 6, type, seed, seed % 4 === 0, false);
}
function machinery(k, seed, staffed) {
  for (let i = 0; i < 3; i++) {
    let x = -2.07 + i * 1.131;
    k.shadow(x, 0.004, -1.876, 1.49, 1.58);
    k.rod(x, 1.316, -1.877, 0.435, 2.441, 0x376570);
    for (const [h, r, c] of [
      [0.094, 0.485, dark],
      [0.255, 0.46, mustard],
      [0.483, 0.45, steel],
      [1.172, 0.456, dark],
      [1.865, 0.46, mustard],
      [2.133, 0.445, steel],
      [2.477, 0.47, dark],
    ])
      k.rod(x, h, -1.877, r, 0.109, c);
    k.rod(x, 2.706, -1.877, 0.22, 0.389, steel);
    for (let h of [0.381, 2.289])
      k.rod(x, h, -1.877, 0.454, 0.053, i === 1 ? light : cyan, 0, "lit");
    k.box(x, 1.391, -1.452, 0.556, 0.691, 0.122, charcoal);
    k.print(
      i === 0 ? "target" : i === 1 ? "reactor" : "scan",
      x,
      1.512,
      -1.384,
      0.423,
      0.279,
    );
    k.print("piano", x, 1.21, -1.384, 0.423, 0.155);
    for (let s of [-1, 1])
      k.rod(x + s * 0.325, 1.159, -1.536, 0.045, 1.28, steel, 0, "metal");
  }
  if (staffed)
    k.person(-0.526, 0, -0.718, "engineer", -2.377, {
      pose: "work",
      hands: [
        [-0.234, 1.139, 0.408],
        [0.092, 1.21, 0.417],
      ],
      head: [0.2, -0.117],
    });
}
function terminal(k, seed, staffed, aux) {
  const choices = aux
    ? ["ship", "reactor", "target"]
    : seed % 2
      ? ["course", "signal", "scan"]
      : ["sky", "ship", "bay"];
  consoleUnit(k, -0.846, 0, -2.316, 3.331, choices, aux ? steel : bone);
  for (let i = 0; i < 3; i++) {
    const x = -1.952 + i * 1.102;
    k.slab(x, 2.284, -2.852, 1.038, 0.634, 0.168, charcoal);
    k.print(choices[(i + 1) % 3], x, 2.285, -2.761, 0.956, 0.54);
  }
  for (const s of [-1, 1]) {
    const x = -0.848 + s * 0.773;
    chair(k, x, 0, -1.214, PI - s * 0.248);
    if (staffed && s === -1)
      k.person(x, 0, -1.214, aux ? "support" : "science", PI - s * 0.249, {
        pose: "sit",
        seat: 0.46,
        lean: 0.166,
        head: [-0.146, -0.19],
        hands: [
          [-0.14, 0.898, 0.454],
          [0.18, 0.906, 0.485],
        ],
      });
  }
  if (staffed && seed % 2 === 0)
    k.person(1.13, 0, -0.706, aux ? "support" : "command", -1.244, {
      pose: "report",
      rank: 1,
    });
}
function stores(k, seed, staffed) {
  for (let a = 0; a < 3; a++) {
    const x = -2.032 + a * 1.158;
    for (const s of [-1, 1])
      k.slab(x + s * 0.554, 1.272, -2.49, 0.052, 2.534, 0.869, steel);
    for (let i = 0; i < 3; i++) {
      k.slab(x, 0.127 + 0.802 * i, -2.49, 1.12, 0.114, 0.853, dark);
      if ((i + seed + a) % 7 === 1) continue;
      caseBox(
        k,
        x,
        0.193 + 0.802 * i,
        -2.401,
        0.913,
        0.566,
        0.654,
        [mustard, bone, steel, aqua][(i + seed + a) % 4],
      );
    }
  }
  for (let i = 0; i < 2; i++)
    caseBox(
      k,
      -1.638,
      0.017 + i * 0.536,
      -1.056,
      0.854,
      0.522,
      0.669,
      i ? bone : orange,
    );
  k.print("stripes", -0.871, 0.004, -0.229, 3.588, 0.122, [-Q, 0, 0]);
  if (staffed)
    k.person(0.255, 0, -0.867, "support", 1.027, {
      pose: "carry",
      both: "crate",
    });
}
function cabin(k, w, type, seed, staffed, hero) {
  const h = 2.945,
    doorX = w / 2 - 0.991,
    wall = seed % 2 ? 0x889ba4 : 0x81929d;
  k.slab(0, 0.017, -1.52, w, 0.034, 3.044, dark);
  k.slab(
    0,
    0.02,
    -1.536,
    w - 0.138,
    0.037,
    2.976,
    seed % 2 ? 0x657683 : 0x566976,
  );
  k.slab(0, h / 2, -3.11, w, h, 0.202, wall);
  k.slab(-w / 2, h / 2, -1.511, 0.161, h, 3.204, cream);
  k.slab(-w / 2, h / 2, 0.066, 0.212, h, 0.163, red);
  k.at(0, 0.039, 0, 0, () => {
    if (hero)
      k.mark(
        type,
        [0, 1.42, -1.454],
        [
          type === "sickbay" || type === "briefing" || type === "lab"
            ? 0.061
            : -0.091,
          0.115,
          1,
        ],
        Math.min(w + 0.13, 6.44),
      );
    panel(k, 0, 1.462, -3, w - 0.106, 2.914, wall);
    k.slab(0, 2.764, -2.853, w - 0.124, 0.309, 0.279, dark);
    k.slab(0, 2.661, -2.692, w - 0.124, 0.046, 0.045, seed % 3 ? red : mustard);
    k.slab(0, 0.089, -2.901, w - 0.076, 0.178, 0.114, dark);
    k.slab(-w / 2 + 0.118, 1.474, -1.538, 0.061, 2.918, 3.014, bone);
    k.slab(-w / 2 + 0.18, 0.089, -1.498, 0.069, 0.178, 2.974, steel);
    k.slab(
      -w / 2 + 0.178,
      2.656,
      -1.521,
      0.066,
      0.111,
      2.946,
      seed % 3 ? red : mustard,
    );
    k.slab(-w / 2 + 0.163, 1.421, -0.477, 0.077, 2.85, 0.218, charcoal);
    k.glow(-w / 2 + 0.202, 1.427, -0.473, 0.018, 1.689, 0.066, light);
    k.slab(0, 2.864, -0.834, w - 0.136, 0.109, 0.528, steel);
    k.glow(0, 2.799, -0.766, w * 0.699, 0.043, 0.244, seed % 4 ? light : cyan);
    k.slab(0, 2.92, -1.549, w, 0.034, 3.061, 0x727986);
    for (const side of [-1, 1])
      k.slab(side * (w / 2 - 0.34), 2.782, -0.183, 0.421, 0.274, 0.184, dark);
    k.slab(0, 0.012, -0.132, w - 0.205, 0.02, 0.042, steel);
    k.glow(doorX, 0.009, -0.319, 1.233, 0.009, 0.033, seed % 3 ? light : cyan);
    door(
      k,
      doorX,
      0,
      -2.931,
      locations[type],
      seed % 3 ? 0xb33830 : 0x327174,
      1.175,
    );
    if (w > 6.78) {
      const width = (w - 5.979) / 2;
      for (const s of [-1, 1]) {
        let x = s > 0 ? 1.193 + width / 2 : -2.853 - width / 2;
        locker(k, x, 0, -2.525, width - 0.105, 2.504, 0.745, steel, 4);
        k.print("vents", x, 2.253, -2.118, width - 0.184, 0.254);
      }
    }
    switch (type) {
      case "briefing":
      case "chess":
        tableRoom(k, seed, staffed, type === "chess");
        break;
      case "quarters":
        quarters(k, seed, staffed);
        break;
      case "lab":
      case "grow":
        laboratory(k, seed, staffed, type === "grow");
        break;
      case "sickbay":
        sickbay(k, seed, staffed);
        break;
      case "transporter":
        transporter(k, seed, staffed);
        break;
      case "systems":
      case "aux":
        terminal(k, seed, staffed, type === "aux");
        break;
      case "stores":
        stores(k, seed, staffed);
        break;
      case "support":
        machinery(k, seed, staffed);
        break;
    }
  });
}
