import * as T from "three";
import { Kit, V, assemble } from "./kit.js";
import { flesh, look, normals, from, store, strike } from "./human.js";
import { KIND, measured, patterns, soles, wearOn } from "./tailor.js";
import { costumes, crestOf } from "./costume.js";
import { held, shared } from "./props.js";
import { CASTS, FRINGE, PLAIN_CASTS, double } from "./surfaces.js";

const { clamp, smoothstep, lerp } = T.MathUtils;
const skins = [0xf0c2a2, 0xdda47f, 0xbf8257, 0x93603f, 0x66422f];
const hairs = {
  black: 0x211c1d,
  brown: 0x4a3022,
  chestnut: 0x7d482a,
  ginger: 0xb5622c,
  blond: 0xd3a95f,
  grey: 0x84858a,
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
const wardrobe = {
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
// Faces, builds and haircuts come from tools/bake-crew.mjs, in the same order.
export const looks = [
  { skin: 1, tone: "brown" },
  { skin: 3, tone: "black" },
  { skin: 4, tone: "black", size: 1.03 },
  { skin: 0, tone: "ginger", size: 0.97, eye: "green" },
  { skin: 0, tone: "blond", beard: 1, size: 1.04, eye: "blue" },
  { skin: 1, tone: "black" },
  { skin: 2, tone: "black", moustache: 1 },
  { skin: 4, tone: "brown" },
  { skin: 1, tone: "black", glasses: 1, size: 0.98 },
  { skin: 0, tone: "blond", size: 1.01, eye: "blue" },
  { skin: 3, tone: "grey", beard: 1 },
  { skin: 2, tone: "chestnut", eye: "hazel" },
  { skin: 1, tone: "grey", size: 1.01, eye: "blue" },
  { skin: 3, tone: "black", size: 0.965 },
  { skin: 2, tone: "chestnut", beard: 1, eye: "hazel" },
  { skin: 1, tone: "brown", glasses: 1 },
];
// World metres from the soles. A seat height replaces the hip height; index 0 is the -X side.
const poses = {
  stand: {
    hip: 0.9,
    feet: [
      [-0.1, 0, -0.01],
      [0.11, 0, 0.05],
    ],
    hands: [
      [-0.235, 0.83, 0.05],
      [0.235, 0.835, 0.04],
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

/** A silhouette from a dozen blocks for the whole-ship view. */
export function figure(k, options) {
  const who = { ...looks[options.id % looks.length], ...options },
    pose = { ...poses[who.pose ?? "stand"], ...who },
    { top, legs, boot } = wardrobe[who.wear];
  const scale = who.size ?? 1,
    seated = pose.seat !== undefined,
    hip = seated ? pose.seat + 0.085 : pose.hip * scale;
  k.at(0, hip, 0, [pose.lean ?? 0, pose.twist ?? 0, 0], () => {
    k.put("dot", top, 0, 0.27, 0, 0.17, 0.3, 0.115, 0, "cloth");
    k.put(
      "dot",
      skins[who.skin],
      0,
      0.672,
      0.01,
      0.078,
      0.115,
      0.095,
      0,
      "hide",
    );
    k.put(
      "dot",
      hairs[who.tone],
      0,
      0.71,
      -0.014,
      0.086,
      0.09,
      0.1,
      0,
      "cloth",
    );
  });
  for (let i = 0; i < 2; i++) {
    const s = i ? 1 : -1,
      foot = pose.feet[i],
      knee = [s * 0.095, (hip + 0.09) * 0.5, foot[2] * 0.5 + 0.05];
    if (seated) knee.splice(1, 2, 0.5, 0.408);
    if (who.pose === "kneel")
      knee.splice(1, 2, s > 0 ? 0.08 : 0.48, s > 0 ? 0 : 0.402);
    k.bar([s * 0.08, hip, 0], knee, 0.075, legs, "taper", "cloth");
    k.bar(
      knee,
      [foot[0], foot[1] + 0.085, foot[2]],
      0.056,
      legs,
      "taper",
      "cloth",
    );
    k.put(
      "slab",
      boot,
      foot[0],
      foot[1] + 0.055,
      foot[2] + 0.041,
      0.09,
      0.1,
      0.24,
      [pose.toes?.[i] || 0, 0, 0],
    );
    const [a, b, c] = pose.hands[i],
      shoulder = [s * 0.18, hip + 0.434, 0.39 * (pose.lean ?? 0)],
      elbow = [s * 0.21, hip + 0.17, c * 0.38];
    k.bar(shoulder, elbow, 0.05, top, "taper", "cloth");
    k.bar(elbow, [a, b, c], 0.042, top, "taper", "cloth");
  }
}
// ---------------------------------------------------------------- the real thing
const short = (x) => clamp(Math.round(x * 1e4), -32767, 32767);
/** Collects several pieces of cloth into one mesh. */
function bale() {
  const list = [],
    join = (size, pick) => {
      const index = new Uint32Array(size * 6);
      let at = 0,
        f = 0;
      for (const [p] of list) {
        const quads = pick(p);
        for (let i = 0; i < quads.length; i += 4, f += 6) {
          const [a, b, c, d] = [0, 1, 2, 3].map((k) => quads[i + k] + at);
          index.set([a, b, c, a, c, d], f);
        }
        at += p.n;
      }
      return new T.BufferAttribute(index, 1);
    },
    cells = (pick) => list.reduce((s, [p]) => s + pick(p).length / 4, 0);
  return {
    add(piece, note) {
      list.push([piece, note]);
    },
    /** Refinement keeps the first cut at the head of the list: a coarser weave for a quick look. */
    rough() {
      const pick = (p) => p.coarse ?? p.quads,
        g = new T.BufferGeometry();
      return g.setIndex(join(cells(pick), pick));
    },
    build() {
      const n = list.reduce((s, [p]) => s + p.n, 0),
        position = new Float32Array(n * 3),
        normal = new Int16Array(n * 4),
        rest = new Int16Array(n * 4),
        mark = new Int16Array(n * 4),
        crest = new Int16Array(n * 2),
        pick = (p) => p.quads;
      let at = 0;
      for (const [p, note] of list) {
        position.set(p.cloth, at * 3);
        for (let i = 0; i < p.n; i++) {
          const o = (at + i) * 4,
            r = [p.rest[i * 3], p.rest[i * 3 + 1], p.rest[i * 3 + 2]];
          for (let k = 0; k < 3; k++) {
            normal[o + k] = p.normal[i * 3 + k] * 32767;
            rest[o + k] = short(r[k]);
          }
          const [kind, high, cuff, cx, cy] = note(...r);
          mark[o] = kind;
          mark[o + 1] = short(high);
          mark[o + 2] = short(cuff);
          crest[(at + i) * 2] = short(cx);
          crest[(at + i) * 2 + 1] = short(cy);
        }
        at += p.n;
      }
      const g = new T.InstancedBufferGeometry();
      g.setAttribute("position", new T.BufferAttribute(position, 3));
      g.setAttribute("normal", new T.BufferAttribute(normal, 4, true));
      g.setAttribute("rest", new T.BufferAttribute(rest, 4));
      g.setAttribute("mark", new T.BufferAttribute(mark, 4));
      g.setAttribute("crest", new T.BufferAttribute(crest, 2));
      g.setIndex(join(cells(pick), pick));
      return g;
    },
  };
}
// What the shader needs to know about a point of the uniform.
function notes(own, top) {
  const m = measured(own),
    ends = m.cuffs.map(
      ({ elbow, wrist, line }) => wrist.clone().sub(elbow).dot(line) + 0.006,
    ),
    spot = [own.sex === "female" ? 0.078 : 0.088, m.neck.y - 0.182],
    p = V();
  return {
    top(x, y, z) {
      // Distance to the end of the sleeve, kept out of reach anywhere near the body.
      const s = x > 0 ? 1 : 0,
        { elbow, line } = m.cuffs[s];
      let cuff = ends[s] - p.set(x, y, z).sub(elbow).dot(line);
      if (Math.abs(x) < 0.25) cuff = Math.max(cuff, 0.3);
      const front = top === "tunic" || top === "short" ? z > m.neck.z : false;
      // Overalls carry no crest: there the second number is the height above the belt.
      return [
        KIND.tunic,
        m.collar(x, y, z),
        cuff,
        front ? x - spot[0] : 3,
        y - (top === "rolled" ? m.belt : spot[1]),
      ];
    },
    legs: () => [KIND.trousers, 0, 3, 3, 3],
    boot: (x, y) => [KIND.boot, y - 0.016, 3, 3, 3],
    sole: () => [KIND.sole, 0, 3, 3, 3],
  };
}
const triangles = (quads, out = []) => {
  for (let i = 0; i < quads.length; i += 4) {
    const [a, b, c, d] = quads.subarray(i, i + 4);
    out.push(a, b, c);
    if (c !== d) out.push(a, c, d);
  }
  return out;
};
const eyeTints = {
  blue: 0x4f7f9e,
  green: 0x5d7f56,
  hazel: 0x7a5a30,
  brown: 0x3b2314,
};

/**
 * Curls and beards are grown, not modelled: the same surface again and again, each time a little
 * further out, and the shader keeps only the strands long enough to get there.
 */
function fleece({ at, out, root, quads, dense, reach, layers, kind }) {
  const n = at.length / 3,
    total = n * layers,
    position = new Float32Array(total * 3),
    normal = new Int16Array(total * 4),
    lash = new Float32Array(total * 3),
    roots = new Float32Array(total * 3),
    sheet = Uint32Array.from(triangles(quads)),
    index = new Uint32Array(sheet.length * layers);
  for (let l = 0; l < layers; l++) {
    const high = layers > 1 ? l / (layers - 1) : 0,
      far = lerp(reach[0], reach[1], high);
    for (let i = 0; i < n; i++) {
      const o = (l * n + i) * 3;
      for (let k = 0; k < 3; k++) {
        position[o + k] =
          at[i * 3 + k] + out[i * 3 + k] * far * Math.sqrt(dense[i]);
        normal[(l * n + i) * 4 + k] = out[i * 3 + k] * 32767;
        roots[o + k] = root[i * 3 + k];
      }
      lash.set([kind, high, dense[i]], o);
    }
    sheet.forEach((i, k) => (index[l * sheet.length + k] = i + l * n));
  }
  const g = new T.InstancedBufferGeometry(),
    rough = new T.BufferGeometry();
  g.setAttribute("position", new T.BufferAttribute(position, 3));
  g.setAttribute("normal", new T.BufferAttribute(normal, 4, true));
  g.setAttribute("uv", new T.BufferAttribute(new Uint8Array(total * 2), 2));
  g.setAttribute("lash", new T.BufferAttribute(lash, 3));
  g.setAttribute("root", new T.BufferAttribute(roots, 3));
  g.setIndex(new T.BufferAttribute(index, 1));
  // A quick look makes do with three of the layers.
  rough.setIndex(
    new T.BufferAttribute(
      Uint32Array.from(
        [0.15, 0.5, 0.85].flatMap((k) => {
          const l = Math.round(k * (layers - 1)) * sheet.length;
          return Array.from(index.subarray(l, l + sheet.length));
        }),
      ),
      1,
    ),
  );
  return [g, rough];
}
function skinOf(own, frame, id, wear, lids, detail) {
  const s = store(),
    { heads, skinAtlas } = s.sheet,
    n = own.skin.length / 3,
    rest = own.skin.slice();
  s.lidAt.forEach((v, i) => {
    for (let k = 0; k < 3; k++) rest[v * 3 + k] += s.lid[i * 3 + k] * lids;
  });
  const flat = new Float32Array(n * 3),
    part = (a, b, joints) =>
      flesh(
        rest.subarray(a * 3, b * 3),
        s.skinBone.subarray(a * 4, b * 4),
        s.skinPull.subarray(a * 4, b * 4),
        frame,
        joints,
        own.rig,
        flat.subarray(a * 3, b * 3),
      );
  part(0, heads, own.joints);
  part(heads, n, own.common);
  // Below a long sleeve only the last few centimetres of the arm can be seen.
  const m = measured(own),
    bare = wear.sleeves ? -1 : 0.7,
    arm = [];
  for (let i = 0; i < s.arm.length; i += 4) {
    const v = s.arm[i] < n ? s.arm[i] : s.copies[s.arm[i] - n],
      x = own.skin[v * 3],
      { elbow, wrist } = m.cuffs[x > 0 ? 1 : 0],
      t =
        from(own.skin, v).sub(elbow).dot(wrist.clone().sub(elbow)) /
        elbow.distanceToSquared(wrist);
    if (t > bare || wear.sleeves) arm.push(...s.arm.subarray(i, i + 4));
  }
  const quads = Uint32Array.from([...s.head, ...s.hand, ...arm]),
    whole = quads.map((v) => (v < n ? v : s.copies[v - n])),
    smooth = normals(flat, whole),
    total = n + s.copies.length,
    position = new Float32Array(total * 3),
    normal = new Int16Array(total * 4),
    uv = new Float32Array(total * 2),
    beard = new Float32Array(total),
    [across, down] = skinAtlas,
    shade = whiskers(own, id);
  position.set(flat);
  for (let i = 0; i < total; i++) {
    const v = i < n ? i : s.copies[i - n];
    for (let k = 0; k < 3; k++) {
      position[i * 3 + k] = flat[v * 3 + k];
      normal[i * 4 + k] = smooth[v * 3 + k] * 32767;
    }
    uv[i * 2] = ((id % across) + s.uv[i * 2]) / across;
    uv[i * 2 + 1] = 1 - (Math.floor(id / across) + s.uv[i * 2 + 1]) / down;
    beard[i] =
      v < heads ? shade(rest[v * 3], rest[v * 3 + 1], rest[v * 3 + 2]) : 0;
  }
  const g = new T.InstancedBufferGeometry();
  g.setAttribute("position", new T.BufferAttribute(position, 3));
  g.setAttribute("normal", new T.BufferAttribute(normal, 4, true));
  g.setAttribute("uv", new T.BufferAttribute(uv, 2));
  g.setAttribute("beard", new T.BufferAttribute(beard, 1));
  g.setIndex(triangles(quads));
  if (!looks[id].beard && !looks[id].moustache) return { g };
  // The part of the face that carries a beard, as a surface of its own.
  const ids = new Map(),
    face = [];
  for (let i = 0; i < s.head.length; i += 4) {
    const q = whole.subarray(i, i + 4);
    if (q.some((v) => beard[v] > 0.04))
      for (const v of q) {
        if (!ids.has(v)) ids.set(v, ids.size);
        face.push(ids.get(v));
      }
  }
  const pick = (list) =>
      Float32Array.from(
        [...ids.keys()].flatMap((v) => [
          list[v * 3],
          list[v * 3 + 1],
          list[v * 3 + 2],
        ]),
      ),
    out = pick(smooth),
    fall = V(0, -1, 0).applyQuaternion(frame.q[s.id.head]);
  // Whiskers lie down a little.
  for (let i = 0; i < out.length; i += 3) {
    const v = V(out[i], out[i + 1], out[i + 2])
      .addScaledVector(fall, 0.45)
      .normalize();
    v.toArray(out, i);
  }
  return {
    g,
    beard: fleece({
      at: pick(flat),
      out,
      root: pick(rest),
      quads: Uint32Array.from(face),
      dense: Float32Array.from(ids.keys(), (v) => beard[v]),
      reach: [0.0004, looks[id].beard ? 0.0075 : 0.0045],
      layers: detail > 1 ? 12 : 5,
      kind: 3,
    }),
  };
}
/** Where a beard or a moustache grows, by landmarks of this particular face. */
function whiskers(own, id) {
  const { beard, moustache } = looks[id];
  if (!beard && !moustache) return () => 0;
  const eye = own.eye[0].at.clone().add(own.eye[1].at).multiplyScalar(0.5);
  let chin = 9;
  for (let i = 0; i < store().sheet.heads; i++) {
    const [x, y, z] = own.skin.subarray(i * 3, i * 3 + 3);
    if (Math.abs(x) < 0.012 && z > eye.z - 0.01) chin = Math.min(chin, y);
  }
  const h = eye.y - chin;
  return (x, y, z) => {
    const a = Math.abs(x),
      t = (y - chin) / h,
      front = z - eye.z;
    // A moustache droops towards the corners of the mouth and thins out.
    const wide = a / 0.034,
      lip =
        (1 -
          smoothstep(
            Math.abs(t - 0.487 + 0.05 * wide ** 2),
            0.03 - 0.012 * wide,
            0.062 - 0.02 * wide,
          )) *
        (1 - smoothstep(a, 0.027, 0.037)) *
        smoothstep(front, -0.05, -0.025);
    if (!beard) return lip;
    // The upper edge climbs from the corner of the mouth to the ear.
    const edge = 0.36 + smoothstep(a, 0.028, 0.07) * 0.62,
      mouth = smoothstep(Math.hypot(a / 0.03, (t - 0.375) / 0.075), 0.8, 1.1),
      below = smoothstep(t, -0.2, -0.03),
      jaw =
        (1 - smoothstep(t, edge - 0.05, edge + 0.04)) *
        below *
        mouth *
        smoothstep(front, -0.105, -0.085);
    return Math.max(jaw, lip);
  };
}
/** Curls grow from the mould of the wig, denser inside and frayed at the hairline. */
function curlsOf(own, frame, detail) {
  const s = store(),
    head = s.id.head,
    q = frame.q[head],
    at = from(own.joints, head),
    to = frame.p[head];
  const n = own.wig.length / 3;
  if (!s.mould) {
    const copies = s.read("hairCopy:" + own.hair),
      quads = s
        .quads("wig:" + own.hair)
        .map((i) => (i < n ? i : copies[i - n])),
      // Rings away from the edge.
      count = new Map(),
      ring = new Float32Array(n).fill(9);
    for (let i = 0; i < quads.length; i++) {
      const [a, b] = [quads[i], quads[(i & ~3) + ((i + 1) & 3)]].sort(
        (x, y) => x - y,
      );
      count.set(
        a * 9999 + b,
        (count.get(a * 9999 + b) ?? 0) + (a === b ? 0 : 1),
      );
    }
    for (const [key, c] of count)
      if (c === 1) ring[Math.floor(key / 9999)] = ring[key % 9999] = 0;
    for (let pass = 0; pass < 3; pass++)
      for (let i = 0; i < quads.length; i += 4) {
        const f = [...quads.subarray(i, i + 4)],
          low = Math.min(...f.map((v) => ring[v])) + 1;
        for (const v of f) ring[v] = Math.min(ring[v], low);
      }
    s.mould = { quads, dense: ring.map((r) => [0.12, 0.62, 0.92][r] ?? 1) };
  }
  const { quads, dense } = s.mould,
    rest = own.wig,
    smooth = normals(rest, quads),
    posed = new Float32Array(n * 3),
    out = new Float32Array(n * 3),
    core = new Float32Array(n * 3),
    v = V();
  for (let i = 0; i < n; i++) {
    v.fromArray(smooth, i * 3)
      .applyQuaternion(q)
      .toArray(out, i * 3);
    v.fromArray(rest, i * 3)
      .sub(at)
      .applyQuaternion(q)
      .add(to)
      .toArray(posed, i * 3);
    for (let k = 0; k < 3; k++)
      core[i * 3 + k] = posed[i * 3 + k] - out[i * 3 + k] * 0.007;
  }
  const inner = new T.InstancedBufferGeometry();
  inner.setAttribute("position", new T.BufferAttribute(core, 3));
  inner.setIndex(triangles(quads));
  return {
    // What stops the light: the ball of hair without its fringe.
    inner,
    curls: fleece({
      at: posed,
      out,
      root: rest,
      quads,
      dense,
      reach: [-0.013, 0.007],
      layers: detail > 1 ? 16 : 7,
      kind: 2,
    }),
  };
}
const curly = (own) => own.hair.startsWith("afro");
function hairOf(own, frame, lids) {
  const s = store(),
    { hairAtlas } = s.sheet,
    [across, down, names] = hairAtlas,
    head = s.id.head,
    q = frame.q[head],
    at = from(own.joints, head),
    to = frame.p[head];
  if (!s.wigs.has(own.hair) && !curly(own)) {
    const quads = s.quads("wig:" + own.hair),
      copies = s.read("hairCopy:" + own.hair),
      uv = s.uvOf("hairUV:" + own.hair, 1535),
      cell = names.indexOf(own.hair);
    for (let i = 0; i < uv.length; i += 2) {
      uv[i] = ((cell % across) + clamp(uv[i], 0.002, 0.998)) / across;
      uv[i + 1] =
        1 -
        (Math.floor(cell / across) + 1 - clamp(uv[i + 1], 0.002, 0.998)) / down;
    }
    s.wigs.set(own.hair, { quads, copies, uv });
  }
  // Curly heads take only their lashes from here.
  const { quads, copies, uv } = s.wigs.get(own.hair) ?? {
      quads: new Uint32Array(0),
      copies: [],
      uv: [],
    },
    n = curly(own) ? 0 : own.wig.length / 3,
    total = n + copies.length,
    lash = own.lash.length / 3,
    position = new Float32Array((total + lash) * 3),
    normal = new Int16Array((total + lash) * 4),
    st = new Float32Array((total + lash) * 2),
    kind = new Float32Array((total + lash) * 3),
    v = V(),
    whole = quads.map((i) => (i < n ? i : copies[i - n]));
  const place = (list, count, smooth, offset, pick) => {
    for (let i = 0; i < count; i++) {
      const k = pick(i);
      v.fromArray(list, k * 3)
        .sub(at)
        .applyQuaternion(q)
        .add(to)
        .toArray(position, (offset + i) * 3);
      v.fromArray(smooth, k * 3).applyQuaternion(q);
      normal.set([v.x * 32767, v.y * 32767, v.z * 32767], (offset + i) * 4);
    }
  };
  place(own.wig, total, normals(own.wig, whole), 0, (i) =>
    i < n ? i : copies[i - n],
  );
  st.set(uv);
  // Lashes ride on the lids.
  const lashes = own.lash.slice(),
    cell = names.length;
  s.lashOn ??= Array.from({ length: lash }, (_, i) => {
    let best = 9,
      near = 0;
    s.lidAt.forEach((k, j) => {
      const d = Math.hypot(
        ...[0, 1, 2].map((c) => own.skin[k * 3 + c] - own.lash[i * 3 + c]),
      );
      if (d < best) [best, near] = [d, j];
    });
    return near;
  });
  s.lashOn.forEach((j, i) => {
    for (let k = 0; k < 3; k++) lashes[i * 3 + k] += s.lid[j * 3 + k] * lids;
  });
  place(lashes, lash, normals(lashes, s.lash), total, (i) => i);
  const roots = lashRoots(own);
  for (let i = 0; i < lash; i++) {
    kind[(total + i) * 3] = 1;
    st[(total + i) * 2] =
      ((cell % across) + 0.02 + roots[i * 2] * 0.94) / across;
    st[(total + i) * 2 + 1] =
      1 -
      (Math.floor(cell / across) + (128 - roots[i * 2 + 1] * 112) / 384) / down;
  }
  const g = new T.InstancedBufferGeometry();
  g.setAttribute("position", new T.BufferAttribute(position, 3));
  g.setAttribute("normal", new T.BufferAttribute(normal, 4, true));
  g.setAttribute("uv", new T.BufferAttribute(st, 2));
  g.setAttribute("lash", new T.BufferAttribute(kind, 3));
  g.setIndex(
    triangles(
      s.lash.map((i) => i + total),
      triangles(quads),
    ),
  );
  return g;
}
// The lash strips have no useful texture: measure each point across the eye and off the lid.
function lashRoots(own) {
  const s = store();
  if (s.lashUV) return s.lashUV;
  const n = own.lash.length / 3,
    out = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const [x, y, z] = own.lash.subarray(i * 3, i * 3 + 3),
      { at, r } = own.eye[x > 0 ? 0 : 1];
    out[i * 2] = clamp((x - at.x) / (r * 2.5) + 0.5, 0, 1);
    out[i * 2 + 1] = clamp(
      (Math.hypot(x - at.x, y - at.y, z - at.z) / r - 1.06) / 0.5,
      0,
      1,
    );
  }
  return (s.lashUV = out);
}
const ball = new T.SphereGeometry(1, 24, 16).rotateX(Math.PI / 2);
function eyesOf(own, frame, [turn, dip]) {
  const s = store(),
    head = s.id.head,
    q = frame.q[head],
    at = from(own.joints, head),
    p = ball.attributes.position,
    n = p.count,
    position = new Float32Array(n * 6),
    normal = new Float32Array(n * 6),
    local = new Float32Array(n * 6),
    v = V(),
    look = q
      .clone()
      .multiply(new T.Quaternion().setFromEuler(new T.Euler(dip, turn, 0)));
  own.eye.forEach(({ at: centre, r }, k) => {
    const c = centre.clone().sub(at).applyQuaternion(q).add(frame.p[head]);
    for (let i = 0; i < n; i++) {
      const o = (k * n + i) * 3;
      v.fromBufferAttribute(p, i).toArray(local, o);
      v.applyQuaternion(look).toArray(normal, o);
      v.multiplyScalar(r * 0.985)
        .add(c)
        .toArray(position, o);
    }
  });
  const g = new T.InstancedBufferGeometry(),
    ix = Array.from(ball.index.array);
  g.setAttribute("position", new T.BufferAttribute(position, 3));
  g.setAttribute("normal", new T.BufferAttribute(normal, 3));
  g.setAttribute("ball", new T.BufferAttribute(local, 3));
  g.setIndex([...ix, ...ix.map((i) => i + n)]);
  return g;
}
const colour = (hex, k = 1) => new T.Color(hex).multiplyScalar(k).toArray();
/** One empty garment of each material: enough to compile them before anybody arrives. */
export function samples({ skin, hair }) {
  const rack = new T.Group();
  rack.visible = false;
  for (const material of Object.values(costumes(skin, hair)))
    if (material.userData.sketch)
      rack.add(
        new T.InstancedMesh(new T.InstancedBufferGeometry(), material, 1),
      );
  return double(rack);
}
/** Whatever takes long the first time and serves everybody later. */
export function* rehearse() {
  for (const id of [0, 1]) {
    yield* patterns(look(id));
    yield;
  }
}
/**
 * Dress one member of the crew. `detail` 1 is for a full room, 2 for a close-up.
 * It yields every few hundredths of a second, so that the page can breathe.
 */
export function* dress(matrix, options, lamps, pictures, detail = 2) {
  const id = options.id % looks.length,
    who = { ...looks[id], ...options },
    pose = { ...poses[who.pose ?? "stand"], ...options },
    wear = wardrobe[who.wear],
    own = look(id),
    size = who.size ?? 1,
    frame = strike(own, pose, size),
    set = costumes(pictures.skin, pictures.hair),
    group = new T.Group();
  yield;
  const nod = pose.head?.[0] ?? 0,
    dip = clamp(pose.eyes?.[1] ?? nod * 0.45 + 0.02, -0.3, 0.5),
    turn = clamp(pose.eyes?.[0] ?? 0, -0.5, 0.5),
    lids = clamp(0.1 + dip * 0.95, 0, 0.75);
  const top =
      wear.kind === "coverall"
        ? "rolled"
        : wear.sleeves === "short"
          ? "short"
          : "tunic",
    note = notes(own, top),
    cloth = bale();
  const jacket = yield* wearOn(top, own, frame, detail);
  cloth.add(jacket, note.top);
  cloth.add(yield* wearOn("trousers", own, frame, detail), note.legs);
  cloth.add(yield* wearOn("boot", own, frame, detail), note.boot);
  for (const s of soles(own, frame)) cloth.add(s, note.sole);
  const personal = (g, values) => {
    for (const [name, v] of Object.entries(values))
      g.setAttribute(
        name,
        new T.InstancedBufferAttribute(new Float32Array(v), v.length),
      );
    const eight = Array.from({ length: 8 }, (_, i) => lamps?.[i] ?? -1);
    g.setAttribute(
      "lampA",
      new T.InstancedBufferAttribute(new Float32Array(eight.slice(0, 4)), 4),
    );
    g.setAttribute(
      "lampB",
      new T.InstancedBufferAttribute(new Float32Array(eight.slice(4)), 4),
    );
    return g;
  };
  const world = matrix.clone().scale(V(size, size, size)),
    add = (g, material, layer, rough) => {
      const m = new T.InstancedMesh(g, material, 1);
      m.userData.rough = rough;
      m.setMatrixAt(0, world);
      if (layer) m.layers.enable(layer);
      group.add(m);
      return m;
    };
  const shade = (((id * 7919 + matrix.elements[12] * 31) % 1) + 1) % 1;
  add(
    personal(cloth.build(), {
      tintA: colour(wear.top, 0.94 + shade * 0.1),
      tintB: colour(wear.legs),
      badge: [
        crestOf(who.wear),
        who.rank ?? 0,
        wear.kind === "coverall" ? 1 : 0,
        shade,
      ],
    }),
    set.cloth,
    CASTS,
    cloth.rough(),
  );
  yield;
  const { g: skin, beard } = skinOf(own, frame, id, wear, lids, detail);
  add(personal(skin, { tintB: colour(hairs[who.tone], 0.8) }), set.skin, CASTS);
  yield;
  const flow = V(...(flows[own.hair] ?? [0, -1, 0])).applyQuaternion(
    frame.q[store().id.head],
  );
  const strands = { tintA: colour(hairs[who.tone]), flow: flow.toArray() };
  add(personal(hairOf(own, frame, lids), strands), set.hair, FRINGE);
  const grow = ([g, rough]) => add(personal(g, strands), set.hair, 0, rough);
  if (beard) grow(beard);
  if (curly(own)) {
    const { inner, curls } = curlsOf(own, frame, detail);
    grow(curls);
    const { layers } = add(inner, set.skin);
    layers.set(CASTS);
    layers.enable(PLAIN_CASTS);
  }
  add(
    personal(eyesOf(own, frame, [turn, dip - lids * 0.1]), {
      tintA: colour(eyeTints[who.eye ?? "brown"]),
    }),
    set.eyes,
  );
  const kit = new Kit();
  kit.frame = world;
  outfit(kit, own, frame, who, pose);
  if (top === "rolled") toolbelt(kit, own, jacket);
  for (const p of kit.parts) p.lamps = lamps;
  double(group);
  if (kit.parts.length) group.add(assemble(kit.parts));
  return group;
}
const flows = {
  short04: [0, -0.35, -1],
  ponytail01: [0, 0.1, -1],
  short01: [0, -0.6, -0.8],
};
/** What hangs on an engineer's belt, wherever the pose has taken it. */
function toolbelt(kit, own, { rest, cloth, normal, n }) {
  const { belt } = measured(own);
  const hang = (x, y, z, fn) => {
    let best = 9,
      v = 0;
    for (let i = 0; i < n; i++) {
      const d = Math.hypot(
        rest[i * 3] - x,
        rest[i * 3 + 1] - belt - y,
        rest[i * 3 + 2] - z,
      );
      if (d < best) [best, v] = [d, i];
    }
    const out = from(normal, v),
      side = V(0, 1, 0).cross(out).normalize(),
      m = new T.Matrix4().makeBasis(side, V().crossVectors(out, side), out),
      p = from(cloth, v);
    kit.at(p.x, p.y, p.z, new T.Quaternion().setFromRotationMatrix(m), fn);
  };
  const hide = 0x2a1a12,
    brass = 0xc79a4b;
  hang(0, 0.022, 0.2, () => {
    kit.slab(0, 0, 0.003, 0.05, 0.04, 0.007, brass, 0, "metal");
    kit.slab(0, 0, 0.006, 0.032, 0.024, 0.005, hide, 0, "hide");
    kit.slab(0.004, 0, 0.009, 0.034, 0.004, 0.003, brass, 0, "metal");
  });
  hang(-0.17, 0.02, 0.05, () => {
    kit.box(0, -0.035, 0.016, 0.082, 0.1, 0.036, hide, 0, "hide");
    kit.slab(0, -0.008, 0.036, 0.086, 0.05, 0.006, hide, 0, "hide");
    kit.rod(0, -0.022, 0.04, 0.006, 0.006, brass, [Math.PI / 2, 0, 0], "metal");
    kit.rod(0.026, 0.026, 0.016, 0.006, 0.05, 0xb7c0c4, 0, "metal");
    kit.rod(0.006, 0.022, 0.016, 0.005, 0.045, 0x9c2a20, 0, "plastic");
  });
  hang(0.17, 0.02, 0.05, () => {
    kit.slab(0, -0.005, 0.008, 0.034, 0.05, 0.012, hide, 0, "hide");
    kit.rod(0, -0.055, 0.02, 0.013, 0.13, 0x8f999e, 0, "metal");
    kit.rod(0, 0.016, 0.02, 0.0165, 0.03, 0x22272b, 0, "rubber");
  });
}
/** Things in hands and on faces. */
function outfit(kit, own, frame, who, pose) {
  const head = store().id.head,
    q = frame.q[head],
    origin = from(own.joints, head)
      .applyQuaternion(q)
      .negate()
      .add(frame.p[head]);
  frame.palms.forEach(
    (p, i) =>
      pose.hold?.[i] &&
      kit.at(p.x, p.y, p.z, 0, () => held[pose.hold[i]](kit, i ? 1 : -1)),
  );
  if (pose.both) {
    const c = frame.palms[0].clone().add(frame.palms[1]).multiplyScalar(0.5);
    kit.at(c.x, c.y, c.z, 0, () => shared[pose.both](kit));
  }
  kit.at(origin.x, origin.y, origin.z, q, () => {
    const [l, r] = own.eye.map((e) => e.at);
    if (who.glasses) {
      const z = l.z + 0.0205,
        dark = 0x14110f;
      for (const e of [l, r]) {
        const s = Math.sign(e.x);
        kit.put(
          "ring",
          dark,
          e.x * 1.03,
          e.y - 0.003,
          z,
          0.0235,
          0.0205,
          0.012,
          [0, s * 0.09, 0],
          "gloss",
        );
        kit.rod(
          e.x * 1.03,
          e.y - 0.003,
          z,
          0.022,
          0.0012,
          0xdde8ee,
          [Math.PI / 2, 0, 0],
          "glass",
        );
        kit.bar(
          [e.x + s * 0.0245, e.y + 0.004, z - 0.003],
          [s * 0.076, e.y + 0.003, z - 0.105],
          0.0016,
          dark,
          "rod",
          "gloss",
        );
      }
      kit.bar(
        [r.x * 0.32, l.y + 0.003, z + 0.002],
        [l.x * 0.32, l.y + 0.003, z + 0.002],
        0.0015,
        dark,
        "rod",
        "gloss",
      );
    }
    if (pose.earpiece) {
      const x = l.x + 0.047,
        y = l.y - 0.012,
        z = l.z - 0.094,
        flat = Math.PI / 2;
      kit.rod(x, y, z, 0.011, 0.018, 0x1a1c1f, [0, 0, flat], "plastic");
      kit.rod(x + 0.012, y, z, 0.008, 0.014, 0xc4cad0, [0, 0, flat], "metal");
      kit.rod(x + 0.024, y, z, 0.0055, 0.014, 0xd6a65a, [0, 0, flat], "metal");
    }
  });
}
