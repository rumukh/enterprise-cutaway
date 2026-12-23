// Casts the sixteen crew members from MakeHuman's CC0 assets and packs them for the page.
//
//   node tools/bake-crew.mjs            writes src/assets/crew.bin, crew-skin.webp, crew-hair.webp
//
// Sources are pinned and cached in node_modules/.cache/crew (about 280 MB). Nothing here runs in
// the browser or in a normal build: rerun it only after changing the cast below.
// Licence of every source used: CC0 1.0, see src/assets/CREDITS.md.
import { createHash } from "node:crypto";
import { createReadStream, createWriteStream, existsSync } from "node:fs";
import { mkdir, open, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { deflateRawSync, inflateRawSync } from "node:zlib";
import { chromium } from "playwright-core";

const store = process.env.CREW_CACHE || "node_modules/.cache/crew",
  makehuman =
    "https://raw.githubusercontent.com/makehumancommunity/makehuman/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data/",
  mpfb =
    "https://raw.githubusercontent.com/makehumancommunity/mpfb2/30c159e4632ce72a6c0c6ec9650987cf432608cc/src/mpfb/data/",
  pack = {
    url: "https://files.makehumancommunity.org/asset_packs/makehuman_system_assets/makehuman_system_assets_cc0.zip",
    sha256: "b542127a8e25547c7c29c19f2d1d2adb9a664c80396ecd694095dbc8028a0107",
  };

// Who is who. Shapes are mixtures of MakeHuman targets; `tone` is how much light the skin of cheek
// and forehead sends back, in sRGB. Colours of hair and cloth belong to src/crew.js.
const M = "macrodetails/";
const both = (name, k) => ({
  [name.replace("*", "l")]: k,
  [name.replace("*", "r")]: k,
});
const cast = [
  {
    sex: "male",
    race: { caucasian: 1 },
    age: 0.06,
    build: { muscle: 0.12 },
    more: {
      "head/head-square": 0.25,
      "nose/nose-scale-vert-decr": 0.2,
      "chin/chin-width-incr": 0.2,
    },
    skin: "young_caucasian_male",
    tone: [208, 157, 129],
    hair: "short04",
    brow: "eyebrow001",
  },
  {
    sex: "female",
    race: { african: 0.75, caucasian: 0.25 },
    age: 0.05,
    build: {},
    more: { "head/head-oval": 0.4, "mouth/mouth-scale-horiz-incr": 0.15 },
    skin: "young_african_female",
    tone: [134, 92, 70],
    hair: "ponytail01",
    brow: "eyebrow010",
  },
  {
    sex: "male",
    race: { african: 1 },
    age: 0.1,
    build: { muscle: 0.2 },
    more: { "chin/chin-prominent-incr": 0.2, "head/head-rectangular": 0.2 },
    skin: "young_african_male",
    tone: [96, 64, 50],
    hair: "afro01",
    brow: "eyebrow002",
  },
  {
    sex: "female",
    race: { caucasian: 1 },
    age: 0.03,
    build: { weight: -0.2 },
    more: {
      "head/head-oval": 0.3,
      "nose/nose-scale-vert-decr": 0.35,
      "nose/nose-point-up": 0.3,
      ...both("cheek/*-cheek-bones-incr", 0.3),
    },
    skin: "young_caucasian_female",
    tone: [214, 170, 147],
    hair: "bob02",
    brow: "eyebrow009",
  },
  {
    sex: "male",
    race: { caucasian: 1 },
    age: 0.2,
    build: { muscle: 0.18, weight: 0.12 },
    more: {
      "head/head-rectangular": 0.4,
      "nose/nose-width2-incr": 0.2,
      "chin/chin-jaw-drop-incr": 0.2,
    },
    skin: "middleage_caucasian_male",
    tone: [200, 148, 120],
    hair: "short02",
    brow: "eyebrow003",
  },
  {
    sex: "female",
    race: { asian: 1 },
    age: 0.04,
    build: { weight: -0.15 },
    more: { "head/head-oval": 0.35, "chin/chin-width-decr": 0.2 },
    skin: "young_asian_female",
    tone: [212, 165, 134],
    hair: "ponytail01",
    brow: "eyebrow011",
  },
  {
    sex: "male",
    race: { caucasian: 0.55, african: 0.2, asian: 0.25 },
    age: 0.22,
    build: { weight: 0.22 },
    more: {
      "head/head-square": 0.3,
      "nose/nose-hump-incr": 0.35,
      "nose/nose-scale-depth-incr": 0.2,
    },
    skin: "middleage_asian_male",
    tone: [184, 132, 102],
    hair: "short01",
    brow: "eyebrow004",
  },
  {
    sex: "female",
    race: { african: 1 },
    age: 0.18,
    build: { weight: 0.2 },
    more: { "head/head-round": 0.3 },
    skin: "middleage_african_female",
    tone: [108, 73, 57],
    hair: "afro01",
    brow: "eyebrow012",
  },
  {
    sex: "male",
    race: { asian: 1 },
    age: 0.12,
    build: { weight: -0.2 },
    more: { "head/head-oval": 0.3, "nose/nose-hump-incr": 0.2 },
    skin: "young_asian_male",
    tone: [198, 148, 116],
    hair: "short04",
    brow: "eyebrow006",
  },
  {
    sex: "female",
    race: { caucasian: 1 },
    age: 0.08,
    build: { muscle: 0.2 },
    more: {
      "head/head-diamond": 0.3,
      "mouth/mouth-upperlip-volume-incr": 0.2,
      ...both("eyes/*-eye-scale-incr", 0.15),
    },
    skin: "young_caucasian_female2",
    tone: [215, 167, 142],
    hair: "ponytail01",
    brow: "eyebrow009",
  },
  {
    sex: "male",
    race: { african: 0.8, asian: 0.2 },
    age: 0.5,
    build: { muscle: 0.2, weight: 0.15 },
    more: { "head/head-rectangular": 0.25 },
    skin: "old_african_male",
    tone: [116, 79, 62],
    hair: "afro01",
    brow: "eyebrow005",
  },
  {
    sex: "female",
    race: { caucasian: 0.7, asian: 0.3 },
    age: 0.24,
    build: {},
    more: { "head/head-oval": 0.25, "nose/nose-hump-incr": 0.2 },
    skin: "middleage_caucasian_female",
    tone: [204, 155, 128],
    hair: "short03",
    brow: "eyebrow010",
  },
  {
    sex: "male",
    race: { caucasian: 1 },
    age: 0.38,
    build: { muscle: 0.12 },
    more: {
      "head/head-square": 0.35,
      "chin/chin-cleft-incr": 0.3,
      "chin/chin-width-incr": 0.2,
    },
    skin: "old_caucasian_male",
    tone: [206, 153, 128],
    hair: "short04",
    brow: "eyebrow007",
  },
  {
    sex: "female",
    race: { african: 0.7, asian: 0.3 },
    age: 0.02,
    build: { weight: -0.2 },
    more: { "head/head-oval": 0.3, "chin/chin-width-decr": 0.15 },
    skin: "young_african_female",
    tone: [128, 87, 66],
    hair: "afro01",
    brow: "eyebrow011",
  },
  {
    sex: "male",
    race: { caucasian: 0.7, african: 0.3 },
    age: 0.14,
    build: { muscle: 0.1 },
    more: { "head/head-oval": 0.2, "nose/nose-scale-vert-incr": 0.2 },
    skin: "young_caucasian_male2",
    tone: [190, 140, 112],
    hair: "short01",
    brow: "eyebrow008",
  },
  {
    sex: "female",
    race: { asian: 0.65, caucasian: 0.35 },
    age: 0.2,
    build: {},
    more: { "head/head-round": 0.25, "nose/nose-scale-vert-decr": 0.15 },
    skin: "middleage_asian_female",
    tone: [206, 158, 130],
    hair: "bob02",
    brow: "eyebrow012",
  },
];

// ---------------------------------------------------------------- sources
async function cached(name, url) {
  const path = join(store, name);
  if (!existsSync(path)) {
    await mkdir(dirname(path), { recursive: true });
    const r = await fetch(url);
    if (!r.ok) throw Error(`${r.status} ${url}`);
    await pipeline(Readable.fromWeb(r.body), createWriteStream(path + ".part"));
    await rename(path + ".part", path);
  }
  return path;
}
const text = async (name, url) => readFile(await cached(name, url), "utf8");
async function openPack() {
  const path = await cached("system-assets.zip", pack.url),
    hash = createHash("sha256");
  await pipeline(createReadStream(path), hash);
  if (hash.digest("hex") !== pack.sha256) throw Error("Asset pack changed");
  const file = await open(path),
    { size } = await file.stat(),
    tail = Buffer.alloc(66000);
  await file.read(tail, 0, tail.length, size - tail.length);
  const end = tail.lastIndexOf(Buffer.from([0x50, 0x4b, 5, 6])),
    list = Buffer.alloc(tail.readUInt32LE(end + 12));
  await file.read(list, 0, list.length, tail.readUInt32LE(end + 16));
  const entries = new Map();
  for (let i = 0; i < list.length;) {
    const [n, extra, note] = [28, 30, 32].map((k) => list.readUInt16LE(i + k));
    entries.set(list.toString("utf8", i + 46, i + 46 + n), {
      method: list.readUInt16LE(i + 10),
      size: list.readUInt32LE(i + 20),
      at: list.readUInt32LE(i + 42),
    });
    i += 46 + n + extra + note;
  }
  return {
    names: [...entries.keys()],
    async read(name) {
      const e = entries.get(name);
      if (!e) throw Error("Not in the pack: " + name);
      const head = Buffer.alloc(30);
      await file.read(head, 0, 30, e.at);
      const data = Buffer.alloc(e.size);
      await file.read(
        data,
        0,
        e.size,
        e.at + 30 + head.readUInt16LE(26) + head.readUInt16LE(28),
      );
      return e.method ? inflateRawSync(data) : data;
    },
    close: () => file.close(),
  };
}
function parseObj(source) {
  const v = [],
    vt = [],
    faces = [];
  let group = "";
  for (const line of source.split(/\r?\n/)) {
    const [k, ...a] = line.trim().split(/\s+/);
    if (k === "v") v.push(...a.slice(0, 3).map(Number));
    else if (k === "vt") vt.push([+a[0], +a[1]]);
    else if (k === "g") group = a[0];
    else if (k === "f")
      faces.push({
        group,
        v: a.map((t) => parseInt(t) - 1),
        t: a.map((t) => parseInt(t.split("/")[1]) - 1),
      });
  }
  return { v, vt, faces };
}
const targets = new Map();
async function target(name) {
  if (!targets.has(name))
    targets.set(
      name,
      (
        await text(
          `targets/${name}.target`,
          `${makehuman}targets/${name}.target`,
        )
      )
        .split(/\r?\n/)
        .filter((l) => l && l[0] !== "#")
        .map((l) => l.trim().split(/\s+/).map(Number)),
    );
  return targets.get(name);
}
async function morph(base, mix) {
  const v = Float64Array.from(base);
  for (const [name, w] of Object.entries(mix))
    if (w)
      for (const [i, x, y, z] of await target(name)) {
        v[i * 3] += x * w;
        v[i * 3 + 1] += y * w;
        v[i * 3 + 2] += z * w;
      }
  return v;
}
/** MakeHuman's macro sliders: age 0 is 25 years, 1 is 90; build runs from -1 to 1. */
function recipe({ sex, race, age, build: { muscle = 0, weight = 0 }, more }) {
  const mix = {};
  const add = (name, k) => k && (mix[name] = (mix[name] ?? 0) + k);
  for (const [years, k] of [
    ["young", 1 - age],
    ["old", age],
  ]) {
    for (const [r, share] of Object.entries(race))
      add(`${M}${r}-${sex}-${years}`, share * k);
    const u = `${M}universal-${sex}-${years}-`;
    add(
      `${u}${muscle < 0 ? "min" : "max"}muscle-averageweight`,
      Math.abs(muscle) * k,
    );
    add(
      `${u}averagemuscle-${weight < 0 ? "min" : "max"}weight`,
      Math.abs(weight) * k,
    );
  }

  return { ...mix, ...more };
}
// Hair and brows are bound to three vertices of the body with an offset in head sizes.
async function garment(kit, dir) {
  const file = kit.names.find((n) => n.startsWith(dir) && n.endsWith(".mhclo")),
    lines = (await kit.read(file)).toString().split(/\r?\n/),
    scale = {},
    bind = [];
  let on = false,
    mesh;
  for (const line of lines) {
    const a = line.trim().split(/\s+/);
    if (/^[xyz]_scale$/.test(a[0])) scale[a[0][0]] = a.slice(1).map(Number);
    else if (a[0] === "obj_file") mesh = a[1];
    else if (a[0] === "verts") on = true;
    else if (on && /^[\d-]/.test(a[0])) {
      const n = a.map(Number);
      bind.push(n.length === 1 ? [n[0], n[0], n[0], 1, 0, 0, 0, 0, 0] : n);
    }
  }
  const picture = kit.names.find(
    (n) => n.startsWith(dir) && /(diffuse|\d)\.png$/.test(n),
  );
  return {
    ...parseObj((await kit.read(dir + mesh)).toString()),
    picture,
    fit(body) {
      const s = ["x", "y", "z"].map((k, axis) => {
        const [a, b, d] = scale[k];
        return Math.abs(body[a * 3 + axis] - body[b * 3 + axis]) / d;
      });
      return bind.flatMap(([a, b, c, u, v, w, ...off]) =>
        off.map(
          (o, k) =>
            body[a * 3 + k] * u +
            body[b * 3 + k] * v +
            body[c * 3 + k] * w +
            o * s[k],
        ),
      );
    },
  };
}

// ---------------------------------------------------------------- packing
// Integers go in as differences from the previous vertex, split into byte planes for deflate.
const sheet = { arrays: {} },
  chunks = [];
let size = 0;
function put(name, values, stride = 1) {
  const n = values.length,
    z = new Uint32Array(n);
  let top = 0;
  for (let i = 0; i < n; i++) {
    const d = values[i] - (i >= stride ? values[i - stride] : 0);
    z[i] = d < 0 ? -2 * d - 1 : 2 * d;
    top = Math.max(top, z[i]);
  }
  const planes = top < 256 ? 1 : top < 65536 ? 2 : 3,
    out = new Uint8Array(n * planes);
  // Components apart: all x, then all y.
  let k = 0;
  for (let p = 0; p < planes; p++)
    for (let c = 0; c < stride; c++)
      for (let i = c; i < n; i += stride) out[k++] = (z[i] >> (8 * p)) & 255;
  sheet.arrays[name] = [size, n, stride, planes];
  chunks.push(out);
  size += out.length;
}
/** Quads in the order of their first corner, the other corners relative to it. */
function putQuads(name, list) {
  const quads = [];
  for (let i = 0; i < list.length; i += 4) {
    const q = list.slice(i, i + 4);
    // Turning by two corners keeps the diagonal along which the quad will be split.
    quads.push(q[2] < q[0] && q[3] !== q[2] ? [q[2], q[3], q[0], q[1]] : q);
  }
  quads.sort((a, b) => a[0] - b[0]);
  put(
    name + "0",
    quads.map((q) => q[0]),
  );
  put(
    name + "1",
    quads.flatMap((q) => q.slice(1).map((v) => v - q[0])),
    3,
  );
}
/** Reorder vertices so that each one follows a neighbour: differences stay small. */
function walk(faces) {
  const next = new Map(),
    order = new Map(),
    link = (a, b) => (next.get(a) ?? next.set(a, new Set()).get(a)).add(b);
  for (const f of faces)
    f.forEach((a, i) => {
      const b = f[(i + 1) % f.length];
      link(a, b);
      link(b, a);
    });
  for (const start of next.keys()) {
    const stack = [start];
    while (stack.length) {
      const a = stack.pop();
      if (order.has(a)) continue;
      order.set(a, order.size);
      stack.push(...[...next.get(a)].filter((b) => !order.has(b)));
    }
  }
  return order;
}
const square = (q) => (q.length === 3 ? [...q, q[2]] : q);
/** Split vertices along texture seams. Copies come after all originals. */
function unweld(faces, order) {
  const seen = new Map(),
    copies = [],
    tex = [];
  const quads = faces.map((f) =>
    f.v.map((v, k) => {
      const at = order.get(v),
        t = f.t[k];
      if (tex[at] === undefined) {
        tex[at] = t;
        return at;
      }
      if (tex[at] === t) return at;
      const key = at + "/" + t;
      if (!seen.has(key)) {
        seen.set(key, order.size + copies.length);
        copies.push([at, t]);
      }
      return seen.get(key);
    }),
  );
  return {
    quads: quads.flatMap(square),
    copies: copies.map(([at]) => at),
    tex: [...tex, ...copies.map(([, t]) => t)],
  };
}
const gather = (order, v) => {
  const out = new Float64Array(order.size * 3);
  for (const [from, to] of order)
    for (let k = 0; k < 3; k++) out[to * 3 + k] = v[from * 3 + k];
  return out;
};
// Decimetres in, whole steps out. Differences between people are smoother than the people.
const grid = 2600,
  loose = 1300;
const place = (name, v, from) =>
  put(
    name,
    Array.from(v, (x, i) =>
      Math.round((x - (from?.[i] ?? 0)) * (from ? loose : grid)),
    ),
    3,
  );

// ---------------------------------------------------------------- the cast
const kit = await openPack(),
  base = parseObj(await text("base.obj", makehuman + "3dobjs/base.obj")),
  rig = JSON.parse(
    await text("rig.json", mpfb + "rigs/standard/rig.game_engine.json"),
  ),
  { weights } = JSON.parse(
    await text("weights.json", mpfb + "rigs/standard/weights.game_engine.json"),
  );
const depth = (n) => (rig[n]?.parent ? 1 + depth(rig[n].parent) : 0),
  bones = Object.keys(rig).sort(
    (a, b) => depth(a) - depth(b) || (a < b ? -1 : 1),
  );
const pulls = Array.from({ length: base.v.length / 3 }, () => []);
bones.forEach((b, i) => {
  for (const [v, w] of weights[b] ?? []) if (w > 0.004) pulls[v].push([i, w]);
});
for (const p of pulls) p.sort((a, b) => b[1] - a[1]);
const lead = (v) => bones[pulls[v][0]?.[0]] ?? "";
const cubes = {};
for (const f of base.faces)
  if (f.group.startsWith("joint-"))
    f.v.forEach((v) => (cubes[f.group] ??= new Set()).add(v));
const jointOf = (end, body) => {
  const ids =
      end.strategy === "CUBE" ? [...cubes[end.cube_name]] : end.vertex_indices,
    c = [0, 0, 0];
  for (const i of ids)
    for (let k = 0; k < 3; k++) c[k] += body[i * 3 + k] / ids.length;
  return c;
};
const pull = (name, order) => {
  const ids = [],
    amount = [];
  for (const v of order.keys()) {
    const p = pulls[v].slice(0, 4),
      all = p.reduce((s, [, w]) => s + w, 0);
    for (let k = 0; k < 4; k++) {
      ids.push(p[k]?.[0] ?? 0);
      amount.push(p[k] ? Math.round((p[k][1] / all) * 255) : 0);
    }
  }
  put(name + "Bone", ids, 4);
  put(name + "Pull", amount, 4);
};

// Skin: head and neck without sockets and mouth, both hands, arms for short sleeves.
const inside = (u, v) =>
  (u < 0.16 && v > 0.54 && v < 0.64) || (u > 0.75 && v < 0.14);
const parts = { head: [], hand: [], arm: [] };
for (const f of base.faces) {
  if (f.group !== "body") continue;
  const b = lead(f.v[0]),
    [u, v] = base.vt[f.t[0]];
  if (/^(head|neck)/.test(b)) {
    if (!inside(u, v)) parts.head.push(f);
  } else if (/^(hand|index|middle|ring|pinky|thumb)/.test(b))
    parts.hand.push(f);
  else if (/^(upperarm|lowerarm)/.test(b)) parts.arm.push(f);
  else if (/^(spine_03|clavicle)/.test(b)) {
    // A yoke around the neck closes the gap below an open collar.
    if (base.v[f.v[0] * 3 + 1] > 4.95 && Math.abs(base.v[f.v[0] * 3]) < 1.5)
      parts.head.push(f);
  }
}
// Heads come first: everybody has their own head, while hands and arms are shared.
const skinFaces = Object.values(parts).flat(),
  skinOrder = walk(parts.head.map((f) => f.v)),
  heads = skinOrder.size;
for (const v of walk([...parts.hand, ...parts.arm].map((f) => f.v)).keys())
  if (!skinOrder.has(v)) skinOrder.set(v, skinOrder.size);
const headOrder = new Map([...skinOrder].slice(0, heads)),
  skin = unweld(skinFaces, skinOrder),
  suitFaces = base.faces.filter((f) => f.group === "helper-tights"),
  suitOrder = walk(suitFaces.map((f) => f.v)),
  lashFaces = base.faces.filter((f) => /eyelashes/.test(f.group)),
  lashOrder = walk(lashFaces.map((f) => f.v)),
  eyeball = (side) => [
    ...new Set(
      base.faces
        .filter((f) => f.group === `helper-${side}-eye`)
        .flatMap((f) => f.v),
    ),
  ];
Object.assign(sheet, { grid, loose, heads });
sheet.bones = bones.map((b) => [b, bones.indexOf(rig[b].parent)]);

const quads = (faces, order) =>
  faces.flatMap((f) => square(f.v.map((v) => order.get(v))));
let from = 0;
for (const [name, faces] of Object.entries(parts)) {
  putQuads(name, skin.quads.slice(from * 4, (from + faces.length) * 4));
  from += faces.length;
}
put("skinCopy", skin.copies);
pull("skin", skinOrder);
putQuads("suit", quads(suitFaces, suitOrder));
pull("suit", suitOrder);
putQuads("lash", quads(lashFaces, lashOrder));

// Texture tiles. `from` is [u, v, width, height] in the source, the rest is pixels in the tile.
const T2 = 2048,
  regions = {
    head: { from: [0.64, 0.147, 0.356, 0.673], scale: 0.43 },
    hand: { from: [0.36, 0.008, 0.405, 0.194], scale: 0.3 },
    neck: { from: [0.255, 0.85, 0.25, 0.13], scale: 0.26 },
  };
let row = 0;
for (const r of Object.values(regions)) {
  r.w = Math.round(r.from[2] * T2 * r.scale);
  r.h = Math.round(r.from[3] * T2 * r.scale);
  r.y = row;
  row += r.h;
}
const tile = { w: regions.head.w, h: row },
  flat = { x: regions.hand.w + 14, y: regions.hand.y + 14, r: 7 };
put(
  "skinUV",
  skin.tex
    .flatMap((t) => {
      const [u, v] = base.vt[t];
      for (const r of Object.values(regions)) {
        const [a, b, w, h] = r.from;
        if (u >= a && u <= a + w && v >= b && v <= b + h)
          return [
            (((u - a) / w) * r.w) / tile.w,
            (r.y + (1 - (v - b) / h) * r.h) / tile.h,
          ];
      }
      // Arms take one even patch of skin.
      return [flat.x / tile.w, flat.y / tile.h];
    })
    .map((x) => Math.round(x * 4095)),
  2,
);

const skeleton = (name, body) =>
  bones.flatMap((b) => jointOf(rig[b][name === "tip" ? "tail" : "head"], body));
const bodies = [];
for (const who of cast) bodies.push(await morph(base.v, recipe(who)));
const mean = {};
for (const sex of ["male", "female"]) {
  const own = bodies.filter((_, i) => cast[i].sex === sex);
  mean[sex] = Float64Array.from(own[0], (_, i) =>
    own.reduce((s, b) => s + b[i] / own.length, 0),
  );
  for (const [name, order] of [
    ["skin", skinOrder],
    ["suit", suitOrder],
    ["lash", lashOrder],
  ])
    place(`${name}:${sex}`, gather(order, mean[sex]));
  // Where every bone begins and ends: tips of fingers and toes have no child to point at.
  for (const name of ["joint", "tip"])
    place(`${name}:${sex}`, skeleton(name, mean[sex]));
}
// Closing lids: used half-way when somebody reads or looks down.
const lids = new Map();
for (const side of ["left", "right"])
  for (const [i, ...d] of await target(
    `expression/units/caucasian/eye-${side}-closure`,
  ))
    if (skinOrder.has(i)) lids.set(skinOrder.get(i), d);
const lidList = [...lids].sort((a, b) => a[0] - b[0]);
put(
  "lidAt",
  lidList.map(([i]) => i),
);
place(
  "lid",
  lidList.flatMap(([, d]) => d),
);

const styles = {};
for (const name of [...new Set(cast.map((c) => c.hair))]) {
  const s = (styles[name] = await garment(kit, `hair/${name}/`));
  if (!name.startsWith("afro")) continue;
  // Curls are grown by the page. All they need is the outermost shell of the model.
  const shell = new Set(s.faces[0].v);
  for (let before = 0; before < shell.size;) {
    before = shell.size;
    for (const { v } of s.faces)
      if (v.some((i) => shell.has(i))) v.forEach((i) => shell.add(i));
  }
  s.faces = s.faces.filter(({ v }) => shell.has(v[0]));
}
sheet.looks = [];
for (const [i, who] of cast.entries()) {
  const body = bodies[i];
  for (const [name, order] of [
    ["skin", headOrder],
    ["suit", suitOrder],
    ["lash", lashOrder],
  ])
    place(`${name}:${i}`, gather(order, body), gather(order, mean[who.sex]));
  for (const name of ["joint", "tip"])
    place(`${name}:${i}`, skeleton(name, body), skeleton(name, mean[who.sex]));
  const s = styles[who.hair];
  if (!s.home) {
    s.order = walk(s.faces.map((f) => f.v));
    s.home = gather(s.order, s.fit(body));
    const cut = unweld(s.faces, s.order);
    place("hair:" + who.hair, s.home);
    putQuads("wig:" + who.hair, cut.quads);
    put("hairCopy:" + who.hair, cut.copies);
    put(
      "hairUV:" + who.hair,
      cut.tex.flatMap((t) => s.vt[t].map((x) => Math.round(x * 1535))),
      2,
    );
  }
  place(`hair:${i}`, gather(s.order, s.fit(body)), s.home);
  sheet.looks.push({
    sex: who.sex,
    hair: who.hair,
    eyes: ["l", "r"].map((side) => {
      const ids = eyeball(side),
        c = [0, 1, 2].map(
          (k) => ids.reduce((sum, v) => sum + body[v * 3 + k], 0) / ids.length,
        ),
        far = (v) => Math.hypot(...c.map((x, k) => body[v * 3 + k] - x));
      return [...c, ids.reduce((sum, v) => sum + far(v), 0) / ids.length].map(
        (x) => +x.toFixed(4),
      );
    }),
  });
}

// ---------------------------------------------------------------- pictures
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/google-chrome",
});
const page = await browser.newPage();
await page.exposeFunction("asset", async (name) =>
  (await kit.read(name)).toString("base64"),
);
await page.evaluate(() => {
  globalThis.picture = async (name) => {
    const im = new Image();
    im.src = "data:image/png;base64," + (await globalThis.asset(name));
    await im.decode();
    return im;
  };
  globalThis.canvas = (w, h) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d", { willReadFrequently: true });
    g.imageSmoothingQuality = "high";
    return [c, g];
  };
});
// Brows are cards floating over the face. Find the skin below each of their pixels.
const sub = (a, b) => a.map((x, k) => x - b[k]),
  dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function below(p, facets) {
  let best = 1e9,
    uv;
  for (const { a, ab, ac, t } of facets) {
    const ap = sub(p, a),
      d00 = dot(ab, ab),
      d01 = dot(ab, ac),
      d11 = dot(ac, ac),
      d20 = dot(ap, ab),
      d21 = dot(ap, ac),
      den = d00 * d11 - d01 * d01 || 1e-12;
    let v = (d11 * d20 - d01 * d21) / den,
      w = (d00 * d21 - d01 * d20) / den;
    v = Math.min(1, Math.max(0, v));
    w = Math.min(1 - v, Math.max(0, w));
    const d = Math.hypot(...a.map((x, k) => x + ab[k] * v + ac[k] * w - p[k]));
    if (d < best) {
      best = d;
      uv = [0, 1].map(
        (k) =>
          base.vt[t[0]][k] * (1 - v - w) +
          base.vt[t[1]][k] * v +
          base.vt[t[2]][k] * w,
      );
    }
  }
  return uv;
}
async function browPoints(i) {
  const brow = await garment(kit, `eyebrows/${cast[i].brow}/`),
    body = bodies[i],
    pos = brow.fit(body),
    zone = [0, 1, 2].map((k) => {
      const all = pos.filter((_, j) => j % 3 === k);
      return [Math.min(...all) - 0.12, Math.max(...all) + 0.12];
    }),
    point = (v) => [body[v * 3], body[v * 3 + 1], body[v * 3 + 2]];
  const facets = parts.head
    .flatMap((f) =>
      [
        [0, 1, 2],
        [0, 2, 3],
      ].map((c) => ({
        p: c.map((k) => point(f.v[k])),
        t: c.map((k) => f.t[k]),
      })),
    )
    .filter(({ p }) =>
      p.some((q) => q.every((x, k) => x > zone[k][0] && x < zone[k][1])),
    )
    .map(({ p, t }) => ({
      a: p[0],
      ab: sub(p[1], p[0]),
      ac: sub(p[2], p[0]),
      t,
    }));
  const mask = await page.evaluate(async (name) => {
    const im = await globalThis.picture(name),
      [, g] = globalThis.canvas(512, 512);
    g.drawImage(im, 0, 0, 512, 512);
    return Array.from(g.getImageData(0, 0, 512, 512).data).filter(
      (_, k) => k % 4 === 3,
    );
  }, brow.picture);
  const dots = [],
    n = 26;
  for (const f of brow.faces) {
    const p = f.v.map((v) => pos.slice(v * 3, v * 3 + 3)),
      t = f.t.map((k) => brow.vt[k]);
    for (let a = 0; a < n; a++)
      for (let b = 0; b < n; b++) {
        const u = (a + 0.5) / n,
          v = (b + 0.5) / n,
          w =
            p.length === 4
              ? [(1 - u) * (1 - v), u * (1 - v), u * v, (1 - u) * v]
              : u + v < 1
                ? [1 - u - v, u, v]
                : null;
        if (!w) continue;
        const at = (list, k) => w.reduce((s, x, j) => s + x * list[j][k], 0),
          px = (x) => Math.min(511, Math.max(0, Math.floor(x * 512))),
          alpha = mask[px(1 - at(t, 1)) * 512 + px(at(t, 0))];
        if (alpha > 24)
          dots.push([
            ...below(
              [0, 1, 2].map((k) => at(p, k)),
              facets,
            ),
            alpha,
          ]);
      }
  }
  return dots;
}
// Where to read a complexion: cheeks and forehead, clear of eyes, lips and hair.
function complexion(i) {
  const body = bodies[i],
    [, ey, ez] = sheet.looks[i].eyes[0],
    spots = new Map();
  for (const f of parts.head)
    f.v.forEach((v, k) => {
      const [x, y, z] = [
        Math.abs(body[v * 3]),
        body[v * 3 + 1] - ey,
        body[v * 3 + 2] - ez,
      ];
      if (
        (z > -0.3 && y < -0.15 && y > -0.5 && x > 0.2 && x < 0.55) ||
        (z > -0.1 && y > 0.35 && y < 0.6 && x < 0.3)
      )
        spots.set(v, base.vt[f.t[k]]);
    });
  return [...spots.values()];
}
const across = 8,
  rows = Math.ceil(cast.length / across);
sheet.skinAtlas = [across, rows];
await page.evaluate(
  ([w, h]) =>
    ([globalThis.skin, globalThis.skinG] = globalThis.canvas(w, h)) && 0,
  [across * tile.w, rows * tile.h],
);
for (const [i, who] of cast.entries()) {
  const dots = await browPoints(i);
  await page.evaluate(
    async ({ source, regions, tile, flat, x0, y0, dots, S, tone, spots }) => {
      const im = await globalThis.picture(source),
        g = globalThis.skinG;
      // Nothing in a tile may be blank: cells between islands still get filtered in.
      g.drawImage(
        im,
        ...[0.45 * S, 0.25 * S, 0.05 * S, 0.05 * S],
        ...[x0, y0, tile.w, tile.h],
      );
      for (const r of Object.values(regions)) {
        const [u, v, w, h] = r.from;
        g.drawImage(
          im,
          ...[u * S, (1 - v - h) * S, w * S, h * S],
          ...[x0, y0 + r.y, r.w, r.h],
        );
      }
      // The pictures are studio-lit and dark skins come out far too red. Keep light and shade,
      // keep half of what is local in the colour and set the rest to the reflectance of real skin.
      {
        const area = g.getImageData(x0, y0, tile.w, tile.h),
          d = area.data,
          lin = Float32Array.from({ length: 256 }, (_, i) =>
            i < 11 ? i / 3294.6 : ((i / 255 + 0.055) / 1.055) ** 2.4,
          ),
          out = (x) =>
            255 *
            (x < 0.0031308
              ? 12.92 * x
              : 1.055 * Math.min(1, x) ** (1 / 2.4) - 0.055),
          weight = [0.35, 0.5, 0.15],
          [u0, v0, uw, vh] = regions.head.from,
          mean = [0, 0, 0];
        for (const [u, v] of spots) {
          const k =
            (Math.round((1 - (v - v0) / vh) * (regions.head.h - 1)) * tile.w +
              Math.round(((u - u0) / uw) * (regions.head.w - 1))) *
            4;
          for (let j = 0; j < 3; j++) mean[j] += lin[d[k + j]] / spots.length;
        }
        for (let k = 0; k < d.length; k += 4) {
          const r = [0, 1, 2].map((j) => lin[d[k + j]] / mean[j]),
            l = r.reduce((s, x, j) => s + x * weight[j], 0);
          for (let j = 0; j < 3; j++)
            d[k + j] = out(
              lin[tone[j]] * Math.max(0, l + (r[j] - l) * 0.5) ** 1.08,
            );
        }
        g.putImageData(area, x0, y0);
      }
      // Hair covers the crown: keep its colour and drop the detail.
      {
        const w = regions.head.w * 0.34,
          h = regions.head.h,
          [c, s] = globalThis.canvas(24, 24);
        s.drawImage(g.canvas, x0, y0, w, h, 0, 0, 24, 24);
        g.drawImage(c, 0, 0, 24, 24, x0, y0, w, h);
      }
      // One even patch for the arms, taken from the back of the hand.
      const spot = g.getImageData(
          x0 + 40,
          y0 + regions.hand.y + 70,
          24,
          24,
        ).data,
        c = [0, 0, 0];
      for (let k = 0; k < spot.length; k += 4)
        for (let j = 0; j < 3; j++) c[j] += spot[k + j] / (spot.length / 4);
      g.fillStyle = `rgb(${c.map(Math.round)})`;
      g.fillRect(
        ...[x0 + flat.x - flat.r - 4, y0 + flat.y - flat.r - 4],
        ...[2 * flat.r + 8, 2 * flat.r + 8],
      );
      // Brow mask: kept in alpha, so 255 is bare skin.
      const area = g.getImageData(x0, y0, tile.w, tile.h),
        hits = new Float32Array(tile.w * tile.h),
        [u0, v0, uw, vh] = regions.head.from;
      for (const [u, v, a] of dots) {
        const x = ((u - u0) / uw) * regions.head.w - 0.5,
          y = (1 - (v - v0) / vh) * regions.head.h - 0.5,
          ix = Math.floor(x),
          iy = Math.floor(y);
        for (const [dx, dy] of [
          [0, 0],
          [1, 0],
          [0, 1],
          [1, 1],
        ]) {
          const k = (iy + dy) * tile.w + ix + dx,
            share = (1 - Math.abs(x - ix - dx)) * (1 - Math.abs(y - iy - dy));
          hits[k] = Math.max(hits[k], share * a * 1.25);
        }
      }
      for (let k = 0; k < hits.length; k++)
        area.data[k * 4 + 3] = 255 - Math.min(230, hits[k]);
      g.putImageData(area, x0, y0);
    },
    {
      source: kit.names.find(
        (n) => n.startsWith(`skins/${who.skin}/`) && n.endsWith(".png"),
      ),
      regions,
      tile,
      flat,
      x0: (i % across) * tile.w,
      y0: Math.floor(i / across) * tile.h,
      dots,
      tone: who.tone,
      spots: complexion(i),
      S: T2,
    },
  );
  console.log("skin", i, who.skin, dots.length);
}
// Hair keeps only its strands: brightness around one half, coverage in alpha.
const names = Object.keys(styles).filter((name) => !name.startsWith("afro")),
  cell = 384,
  wide = 4,
  tall = Math.ceil((names.length + 1) / wide),
  corner = (i) => [(i % wide) * cell, Math.floor(i / wide) * cell];
sheet.hairAtlas = [wide, tall, names];
await page.evaluate(
  ([w, h]) =>
    ([globalThis.hair, globalThis.hairG] = globalThis.canvas(w, h)) && 0,
  [wide * cell, tall * cell],
);
for (const [i, name] of names.entries())
  await page.evaluate(
    async ({ source, x, y, cell }) => {
      const im = await globalThis.picture(source),
        [c, g] = globalThis.canvas(cell, cell);
      g.drawImage(im, 0, 0, cell, cell);
      const d = g.getImageData(0, 0, cell, cell),
        p = d.data,
        grey = (k) => p[k] * 0.3 + p[k + 1] * 0.59 + p[k + 2] * 0.11;
      let sum = 0,
        n = 0;
      for (let k = 0; k < p.length; k += 4)
        if (p[k + 3] > 128) {
          sum += grey(k);
          n++;
        }
      for (let k = 0; k < p.length; k += 4) {
        const l = (grey(k) * n) / sum;
        p[k] =
          p[k + 1] =
          p[k + 2] =
            p[k + 3] < 8 ? 128 : Math.min(255, 128 * l ** 0.85);
        // Eight steps of coverage compress far better and look the same.
        p[k + 3] = Math.round(p[k + 3] / 36.43) * 36.43;
      }
      g.putImageData(d, 0, 0);
      globalThis.hairG.drawImage(c, x, y);
    },
    { source: styles[name].picture, x: corner(i)[0], y: corner(i)[1], cell },
  );
// The last cell holds lashes: thin tapering strokes, roots at the bottom.
await page.evaluate(([x, y]) => {
  const g = globalThis.hairG;
  g.strokeStyle = "#555";
  g.lineCap = "round";
  for (let i = 0; i < 40; i++) {
    const a = 6 + (i * 374) / 40 + Math.sin(i * 7.7) * 3,
      lean = (i / 40 - 0.5) * 34 + Math.sin(i * 3.1) * 6,
      tall = 88 + Math.sin(i * 5.3) * 22,
      at = (k) => [x + a + lean * (k / 8) ** 1.6, y + 128 - (tall * k) / 8];
    for (let k = 0; k < 8; k++) {
      g.lineWidth = 6.5 - k * 0.72;
      g.beginPath();
      g.moveTo(...at(k));
      g.lineTo(...at(k + 1));
      g.stroke();
    }
  }
}, corner(names.length));
const encode = async (name, quality) =>
  Buffer.from(
    (
      await page.evaluate(
        ([name, q]) => globalThis[name].toDataURL("image/webp", q),
        [name, quality],
      )
    ).split(",")[1],
    "base64",
  );
const skinPicture = await encode("skin", 0.74),
  hairPicture = await encode("hair", 0.55);
await browser.close();
await kit.close();

const head = Buffer.from(JSON.stringify(sheet)),
  length = Buffer.alloc(4);
length.writeUInt32LE(head.length);
const raw = Buffer.concat([length, head, ...chunks]),
  packed = deflateRawSync(raw, { level: 9 });
await mkdir("src/assets", { recursive: true });
await writeFile("src/assets/crew.bin", packed);
await writeFile("src/assets/crew-skin.webp", skinPicture);
await writeFile("src/assets/crew-hair.webp", hairPicture);
const kb = (b) => Math.round(b.length / 1024) + " KB";
console.log(
  `meshes ${kb(raw)} -> ${kb(packed)}, skin ${kb(skinPicture)}, hair ${kb(hairPicture)}`,
);
console.log(
  `tile ${tile.w}x${tile.h}, head ${heads}, skin ${skinOrder.size}+${skin.copies.length}, suit ${suitOrder.size}`,
);
