import * as T from "three";
import { SOLE, dir, flesh, from, normals, store } from "./human.js";

// Uniforms are cut from a close-fitting suit, eased, refined and draped over the posed body.
// A few dozen passes of a cloth solver are enough: folds appear where a pose has spare fabric.
const { clamp, smoothstep, lerp } = T.MathUtils,
  V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const KIND = { tunic: 0, trousers: 1, boot: 2, sole: 3 };

// Catmull-Clark refinement as a table of weights: the same cut fits every body and pose.
function refine(quads, n) {
  const edges = new Map(),
    faces = quads.length / 4,
    around = Array.from({ length: n }, () => ({ faces: [], edges: [] }));
  for (let f = 0; f < faces; f++)
    for (let k = 0; k < 4; k++) {
      const a = quads[f * 4 + k],
        b = quads[f * 4 + ((k + 1) % 4)],
        key = a < b ? a * n + b : b * n + a;
      let e = edges.get(key);
      if (!e) {
        e = { id: edges.size, a, b, faces: [] };
        edges.set(key, e);
        around[a].edges.push(e);
        around[b].edges.push(e);
      }
      e.faces.push(f);
      around[a].faces.push(f);
    }
  const start = [0],
    index = [],
    weight = [];
  const row = (terms) => {
    for (const [i, w] of terms) {
      index.push(i);
      weight.push(w);
    }
    start.push(index.length);
  };
  const corner = (f, w) => [0, 1, 2, 3].map((k) => [quads[f * 4 + k], w / 4]);
  for (let v = 0; v < n; v++) {
    const { faces: F, edges: E } = around[v],
      rim = E.filter((e) => e.faces.length < 2);
    if (rim.length)
      row([
        [v, 0.75],
        ...rim
          .slice(0, 2)
          .map((e) => [e.a === v ? e.b : e.a, 0.25 / Math.min(2, rim.length)]),
      ]);
    else {
      const m = F.length;
      row([
        [v, (m - 3) / m + 1 / m],
        ...E.map((e) => [e.a === v ? e.b : e.a, 1 / (m * m)]),
        ...F.flatMap((f) => corner(f, 1 / (m * m))),
      ]);
    }
  }
  for (let f = 0; f < faces; f++) row(corner(f, 1));
  for (const { a, b, faces: F } of edges.values())
    row(
      F.length < 2
        ? [
            [a, 0.5],
            [b, 0.5],
          ]
        : [[a, 0.25], [b, 0.25], ...F.flatMap((f) => corner(f, 0.25))],
    );
  const edge = (a, b) =>
      n + faces + edges.get(a < b ? a * n + b : b * n + a).id,
    next = [];
  for (let f = 0; f < faces; f++)
    for (let k = 0; k < 4; k++) {
      const a = quads[f * 4 + k];
      next.push(
        a,
        edge(a, quads[f * 4 + ((k + 1) % 4)]),
        n + f,
        edge(quads[f * 4 + ((k + 3) % 4)], a),
      );
    }
  return {
    n: start.length - 1,
    quads: Uint32Array.from(next),
    start: Uint32Array.from(start),
    index: Uint32Array.from(index),
    weight: Float32Array.from(weight),
  };
}
function spread(table, x, stride = 3) {
  const out = new Float32Array(table.n * stride);
  for (let v = 0; v < table.n; v++)
    for (let k = table.start[v]; k < table.start[v + 1]; k++)
      for (let c = 0; c < stride; c++)
        out[v * stride + c] += x[table.index[k] * stride + c] * table.weight[k];
  return out;
}
// Threads along the weave, across it and over two cells against sharp creases.
function weave(quads, n) {
  const seen = new Set(),
    kinds = [[], [], []],
    near = Array.from({ length: n }, () => new Map());
  const link = (a, b, k) => {
    const key = a < b ? a * n + b : b * n + a;
    if (a === b || seen.has(key)) return;
    seen.add(key);
    kinds[k].push(a * 3, b * 3);
  };
  for (let i = 0; i < quads.length; i += 4)
    for (let k = 0; k < 4; k++) {
      const a = quads[i + k],
        b = quads[i + ((k + 1) % 4)],
        d = quads[i + ((k + 3) % 4)];
      link(a, b, 0);
      for (const x of [b, d]) {
        if (!near[a].has(x)) near[a].set(x, new Set());
      }
      near[a].get(b).add(d);
      near[a].get(d).add(b);
    }
  for (let i = 0; i < quads.length; i += 4) {
    link(quads[i], quads[i + 2], 1);
    link(quads[i + 1], quads[i + 3], 1);
  }
  // The thread runs on to the neighbour with which it shares no cell.
  near.forEach((list) => {
    for (const [a, beside] of list)
      for (const b of list.keys())
        if (a < b && !beside.has(b) && list.size === 4) link(a, b, 2);
  });
  // Offsets into the coordinates, one run per kind of thread.
  let end = 0;
  return {
    pairs: Uint32Array.from(kinds.flat()),
    ends: kinds.map((list) => (end += list.length / 2)),
  };
}
/** Cut a piece out of the suit. `keep` marks vertices inside, `trim` slides the rest to the seam. */
function cut(keep) {
  const { suit } = store(),
    faces = [];
  for (let i = 0; i < suit.length; i += 4) {
    const q = suit.subarray(i, i + 4);
    if (q.some((v) => keep(v))) faces.push(...q);
  }
  const ids = new Map();
  for (const v of faces) if (!ids.has(v)) ids.set(v, ids.size);
  const quads = Uint32Array.from(faces, (v) => ids.get(v)),
    verts = Uint32Array.from(ids.keys()),
    inside = [];
  // Every vertex outside slides along an edge towards a vertex inside.
  for (let i = 0; i < quads.length; i += 4)
    for (let k = 0; k < 4; k++) {
      const a = quads[i + k],
        b = quads[i + ((k + 1) % 4)];
      if (keep(verts[a]) !== keep(verts[b])) {
        const [out, into] = keep(verts[a]) ? [b, a] : [a, b];
        inside[out] ??= into;
      }
    }
  // The far corner of a cell with one vertex inside slides along the diagonal.
  for (let i = 0; i < quads.length; i += 4) {
    const q = quads.subarray(i, i + 4),
      into = q.find((v) => keep(verts[v]));
    for (const v of q) if (!keep(verts[v])) inside[v] ??= into;
  }
  const levels = [{ quads, n: verts.length }];
  return {
    verts,
    inside,
    levels,
    level(k) {
      while (levels.length <= k) {
        const l = levels.at(-1);
        levels.push(refine(l.quads, l.n));
      }
      levels[k].threads ??= weave(levels[k].quads, levels[k].n);
      return levels[k];
    },
  };
}
const cuts = new Map();
export function measured(own) {
  if (own.marks) return own.marks;
  const { id } = store(),
    at = (n) => from(own.joints, id[n]);
  const hip = at("thigh_l").y,
    neck = at("neck_01"),
    ankle = at("foot_l").y;
  // Find the foot of the neck on this body: how thick it is and how high the shoulder starts.
  let thick = 0;
  const slope = [];
  for (let i = 0; i < own.suit.length; i += 3) {
    const [x, y, z] = own.suit.subarray(i, i + 3);
    if (Math.abs(y - neck.y - 0.045) < 0.014)
      thick = Math.max(thick, Math.abs(x));
    if (Math.abs(z - neck.z) < 0.05 && y > neck.y - 0.12)
      slope.push([Math.abs(x), y]);
  }
  const ring = thick + 0.019,
    near = slope
      .map(([x, y]) => [Math.abs(x - ring), y])
      .sort((a, b) => a[0] - b[0])
      .slice(0, 6),
    seat = near.reduce((s, [, y]) => s + y, 0) / near.length;
  return (own.marks = {
    hip,
    neck,
    ankle,
    chest: at("spine_03").y,
    head: at("head"),
    // Height above the seat of the collar, which slopes to the pit of the neck and dips in front.
    // Beyond the neck it drops quickly: the shoulder is almost level and would run along the edge.
    collar: (x, y, z) =>
      y -
      seat +
      0.42 * (z - neck.z) -
      0.9 * Math.max(0, Math.hypot(x, z - neck.z) - ring) +
      (z > neck.z ? 0.034 * Math.max(0, 1 - Math.abs(x) / 0.038) : 0),
    hem: hip - 0.022,
    waist: at("spine_01").y + 0.012,
    // Lower edge of an engineer's belt.
    belt: at("spine_01").y - 0.018,
    cuffs: ["r", "l"].map((e) => ({
      elbow: at("lowerarm_" + e),
      wrist: at("hand_" + e),
      shoulder: at("upperarm_" + e),
      line: dir(at("lowerarm_" + e), at("hand_" + e)),
      upper: dir(at("upperarm_" + e), at("lowerarm_" + e)),
    })),
    legs: ["r", "l"].map((e) => ({
      knee: at("calf_" + e),
      ankle: at("foot_" + e),
      ball: at("ball_" + e),
      line: dir(at("calf_" + e), at("foot_" + e)),
    })),
  });
}
/** The body under the clothes, shared by all pieces of one look. */
function underlay(own) {
  if (own.under) return own.under;
  const { suit } = store();
  return (own.under = normals(own.suit, suit));
}
const BAND = 0.034,
  BELT = 0.044;
/** Signed distance to the seams of a piece: positive inside. */
function outline(name, own) {
  const { suitBone, bones } = store(),
    m = measured(own),
    p = own.suit;
  return (v) => {
    const [x, y, z] = [p[v * 3], p[v * 3 + 1], p[v * 3 + 2]],
      bone = bones[suitBone[v * 4]][0],
      limb = /arm|hand/.test(bone);
    if (name === "boot")
      return /calf|foot|ball/.test(bone) ? m.ankle + 0.17 - y : -1;
    if (name === "trousers")
      return limb ? -1 : Math.min(m.waist + 0.055 - y, y - m.ankle - 0.062);
    if (limb) {
      if (name === "tunic") return 1;
      const { shoulder, upper } = m.cuffs[x > 0 ? 1 : 0];
      return (
        (name === "short" ? 0.165 : 0.222) - V(x, y, z).sub(shoulder).dot(upper)
      );
    }
    return Math.min(
      y - (name === "rolled" ? m.belt : m.hem),
      BAND - m.collar(x, y, z),
    );
  };
}
// One cut serves everybody of the same sex; each body then finds its own seams.
function piece(name, own) {
  const key = own.sex + name;
  if (!cuts.has(key)) {
    const side = outline(name, own);
    cuts.set(
      key,
      cut((v) => side(v) > 0),
    );
  }
  return cuts.get(key);
}
const eases = {
  tunic: 0.0075,
  short: 0.0085,
  rolled: 0.013,
  trousers: 0.011,
  boot: 0.0065,
};
/** Rest shape of one piece on one body: slid to its seams, eased and pulled taut over hollows. */
function sew(name, own) {
  own.sewn ??= new Map();
  if (own.sewn.has(name)) return own.sewn.get(name);
  const c = piece(name, own),
    m = measured(own),
    under = underlay(own),
    { suitBone, suitPull } = store(),
    n = c.verts.length,
    body = new Float32Array(n * 3),
    normal = new Float32Array(n * 3),
    x = new Float32Array(n * 3),
    bone = new Int32Array(n * 4),
    pull = new Int32Array(n * 4),
    ease = eases[name];
  c.verts.forEach((v, i) => {
    for (let k = 0; k < 3; k++) {
      body[i * 3 + k] = own.suit[v * 3 + k];
      normal[i * 3 + k] = under[v * 3 + k];
    }
    for (let k = 0; k < 4; k++) {
      bone[i * 4 + k] = suitBone[v * 4 + k];
      pull[i * 4 + k] = suitPull[v * 4 + k];
    }
  });
  // Slide what sticks out to the exact seam.
  const side = outline(name, own);
  c.inside.forEach((into, out) => {
    const a = side(c.verts[into]),
      b = side(c.verts[out]);
    from(body, into)
      .lerp(from(body, out), a > b ? clamp(a / (a - b), 0.02, 1.7) : 1)
      .toArray(body, out * 3);
    for (let k = 0; k < 4; k++) {
      bone[out * 4 + k] = bone[into * 4 + k];
      pull[out * 4 + k] = pull[into * 4 + k];
    }
  }); // Hems hang level whatever the cells of the suit do.
  const hem = {
    tunic: m.hem,
    short: m.hem,
    rolled: m.belt,
    trousers: m.ankle + 0.062,
  }[name];
  if (hem)
    for (let i = 0; i < n; i++) {
      const y = body[i * 3 + 1];
      if (
        y < hem ||
        (c.inside[i] !== undefined &&
          y < hem + 0.05 &&
          Math.abs(body[i * 3]) < 0.3)
      )
        body[i * 3 + 1] = hem;
    }
  const near = Array.from({ length: n }, () => new Set()),
    { quads } = c.levels[0];
  for (let i = 0; i < quads.length; i++) {
    const a = quads[i],
      b = quads[(i & ~3) + ((i + 1) & 3)];
    near[a].add(b);
    near[b].add(a);
  }
  const gap = new Float32Array(n).fill(ease),
    leg = (i) => m.legs[body[i * 3] > 0 ? 1 : 0];
  for (let i = 0; i < n; i++) {
    const y = body[i * 3 + 1];
    if (name === "tunic" || name === "short") {
      // Free below the ribs, close at the shoulders and the collar.
      if (Math.abs(body[i * 3]) < 0.2)
        gap[i] += 0.008 * smoothstep(m.chest - y, -0.02, 0.14);
      else if (name === "tunic") {
        const { wrist } = m.cuffs[body[i * 3] > 0 ? 1 : 0];
        gap[i] = lerp(
          gap[i],
          0.0025,
          smoothstep(from(body, i).distanceTo(wrist), 0.13, 0.03),
        );
      }
      gap[i] = lerp(
        gap[i],
        0.0035,
        smoothstep(m.collar(body[i * 3], y, body[i * 3 + 2]), -0.05, 0),
      );
    }
    // The belt of an overall holds the cloth to the body.
    if (name === "rolled")
      gap[i] = lerp(0.007, gap[i], smoothstep(y, m.belt + 0.02, m.belt + 0.09));
    for (let k = 0; k < 3; k++)
      x[i * 3 + k] = body[i * 3 + k] + normal[i * 3 + k] * gap[i];
  }
  if (name === "trousers")
    for (let i = 0; i < n; i++) {
      // Close under the shirt, or they would show through its hem.
      const tucked = smoothstep(body[i * 3 + 1], m.hem - 0.05, m.hem + 0.01);
      gap[i] = lerp(gap[i], 0.0025, tucked);
      for (let k = 0; k < 3; k++)
        x[i * 3 + k] = body[i * 3 + k] + normal[i * 3 + k] * gap[i];
    }
  if (name !== "boot") {
    // Tension: relax towards the neighbours, but never into the body.
    const relax = (i, pull) => {
      let s = 0;
      const mid = [0, 0, 0];
      for (const j of near[i])
        for (let k = 0; k < 3; k++) mid[k] += x[j * 3 + k];
      for (let k = 0; k < 3; k++) {
        x[i * 3 + k] = lerp(x[i * 3 + k], mid[k] / near[i].size, pull);
        s += (x[i * 3 + k] - body[i * 3 + k]) * normal[i * 3 + k];
      }
      if (s < gap[i])
        for (let k = 0; k < 3; k++)
          x[i * 3 + k] += normal[i * 3 + k] * (gap[i] - s);
    };
    const passes = name === "trousers" ? 10 : own.sex === "female" ? 26 : 16;
    for (let pass = 0; pass < passes; pass++)
      for (let i = 0; i < n; i++) if (c.inside[i] === undefined) relax(i, 0.5);
    // Along the spine the tension goes on until the cloth spans the hollow like a taut skin.
    const spine = from(own.joints, store().id.pelvis).z - 0.03,
      hollow = [];
    for (let i = 0; i < n; i++) {
      const y = body[i * 3 + 1],
        pull =
          0.5 *
          (1 - smoothstep(Math.abs(body[i * 3]), 0.06, 0.12)) *
          smoothstep(y, m.hip - 0.085, m.hip - 0.03) *
          (1 - smoothstep(y, m.chest + 0.02, m.chest + 0.16));
      if (pull && body[i * 3 + 2] < spine && c.inside[i] === undefined)
        hollow.push([i, pull]);
    }
    for (let pass = 0; pass < 45; pass++)
      for (const [i, pull] of hollow) relax(i, pull);
    // From now on hollows count as filled. Their own normals converge: cloth held off along
    // them would be squeezed together and crumple.
    const taut = normals(x, quads);
    for (let i = 0; i < n; i++)
      if (c.inside[i] === undefined)
        for (let k = i * 3; k < i * 3 + 3; k++) {
          normal[k] = taut[k];
          body[k] = x[k] - taut[k] * gap[i];
        }
  }
  if (name === "trousers")
    for (let i = 0; i < n; i++) {
      // Straight from the knee down, a little wider at the hem.
      const { knee, line } = leg(i),
        p = from(x, i),
        t = p.clone().sub(knee).dot(line);
      if (t < -0.06) continue;
      const axis = knee.clone().addScaledVector(line, t),
        out = p.clone().sub(axis),
        r = out.length(),
        want = lerp(0.064, 0.083, smoothstep(t, -0.06, 0.34));
      out.multiplyScalar(
        Math.max(r, lerp(r, want, smoothstep(t, -0.06, 0.1))) / r,
      );
      axis.add(out).toArray(x, i * 3);
    }
  if (name === "boot") last(x, n, leg);
  const made = { c, body, normal, x, bone, pull, gap };
  own.sewn.set(name, made);
  return made;
}
/** Turn a foot into a boot: flat sole, a toe box and a soft point. */
function last(x, n, leg) {
  for (let i = 0; i < n; i++) {
    const { ankle, ball } = leg(i);
    let [a, y, z] = [x[i * 3], x[i * 3 + 1], x[i * 3 + 2]];
    const t = (z - ankle.z) / (ball.z - ankle.z || 1),
      fore = smoothstep(t, 0.35, 1.05),
      centre =
        lerp(ankle.x, ball.x, clamp(t, 0, 1.4)) -
        Math.sign(ankle.x) * 0.004 * fore;
    if (y < 0.012) y = lerp(y, 0.001, 0.85);
    else {
      // Enough height for toes; the instep rises smoothly to the shaft.
      const roof = lerp(0.075, 0.046, fore);
      y = Math.max(
        y,
        y * lerp(1, clamp(roof / Math.max(0.02, y), 1, 1.5), fore),
      );
    }
    const tip = smoothstep(t, 1.1, 1.75);
    a = centre + (a - centre) * (1.04 - 0.34 * tip);
    z += 0.014 * tip;
    y += 0.006 * tip * (y < 0.012 ? 1 : 0);
    x.set([a, y, z], i * 3);
  }
}

const GIVE = 0.93; // of a squared length
/** Let one piece fall over the posed body. */
function drape(
  table,
  cloth,
  body,
  normal,
  gap,
  length,
  { passes, sag, stiff, drift, lift },
) {
  const { pairs, ends } = table.threads,
    n = table.n,
    // The solver is the hottest loop on board: doubles spare it a conversion per access.
    x = Float64Array.from(cloth);
  for (let pass = 0; pass < passes; pass++) {
    const fall = pass < passes * 0.75 ? sag : 0;
    // Alternate the direction, or folds would lean the way the list runs.
    const back = pass & 1;
    for (let t = 0; t < 3; t++) {
      const kind = back ? 2 - t : t,
        pull = stiff[kind],
        push = pull * 0.4,
        from = kind ? ends[kind - 1] : 0,
        to = ends[kind],
        step = back ? -1 : 1;
      for (
        let i = back ? to - 1 : from, left = to - from;
        left > 0;
        left--, i += step
      ) {
        const a = pairs[i * 2],
          b = pairs[i * 2 + 1],
          dx = x[b] - x[a],
          dy = x[b + 1] - x[a + 1],
          dz = x[b + 2] - x[a + 2],
          // (d - l) / d without the root: exact where it matters, near the rest length.
          far = dx * dx + dy * dy + dz * dz,
          rest = length[i],
          // A knit gives by a few percent before it buckles, or every bend would corrugate.
          slack = rest * GIVE,
          k =
            far > rest
              ? (pull * (far - rest)) / (far + rest)
              : far < slack
                ? (push * (far - slack)) / (far + slack)
                : 0,
          ux = dx * k,
          uy = dy * k,
          uz = dz * k;
        x[a] += ux;
        x[a + 1] += uy;
        x[a + 2] += uz;
        x[b] -= ux;
        x[b + 1] -= uy;
        x[b + 2] -= uz;
      }
    }
    for (let v = 0, i = 0; v < n; v++, i += 3) {
      const nx = normal[i],
        ny = normal[i + 1],
        nz = normal[i + 2],
        bx = body[i],
        by = body[i + 1],
        bz = body[i + 2],
        ox = x[i] - bx,
        oy = x[i + 1] - fall - by,
        oz = x[i + 2] - bz,
        s = ox * nx + oy * ny + oz * nz,
        low = gap[v],
        high = low + lift[v],
        // Along the body the cloth clings a little; off the body it is free.
        out = (s < low ? low : s > high ? high : s) - s * drift;
      x[i] = bx + ox * drift + nx * out;
      x[i + 1] = by + oy * drift + ny * out;
      x[i + 2] = bz + oz * drift + nz * out;
    }
  }
  cloth.set(x);
}
/** Squared rest lengths of all threads. */
const lengths = (x, { pairs }, ease) => {
  const out = new Float32Array(pairs.length / 2);
  for (let i = 0; i < out.length; i++) {
    const a = pairs[i * 2],
      b = pairs[i * 2 + 1];
    out[i] =
      ((x[b] - x[a]) ** 2 +
        (x[b + 1] - x[a + 1]) ** 2 +
        (x[b + 2] - x[a + 2]) ** 2 +
        1e-12) *
      ease ** 2;
  }
  return out;
};
const behaviour = {
  tunic: { ease: 1.008, sag: 0.0002, lift: 0.024 },
  short: { ease: 1.008, sag: 0.0002, lift: 0.024 },
  rolled: { ease: 1.03, sag: 0.00026, lift: 0.036 },
  trousers: { ease: 1.016, sag: 0.0003, lift: 0.036 },
  boot: { ease: 1.012, sag: 0, lift: 0.008 },
};
/** The patterns everybody shares, one short step at a time. */
export function* patterns(own, detail = 1) {
  for (const name of ["tunic", "trousers", "boot"])
    for (let k = 0; k <= detail; k++) {
      piece(name, own).level(k);
      yield;
    }
}
/** One finished piece of clothing in the pose of its owner. Yields between two refinements. */
export function* wearOn(name, own, frame, detail = 2) {
  const s = sew(name, own),
    { c } = s,
    { ease, sag, lift } = behaviour[name],
    put = (x) => flesh(x, s.bone, s.pull, frame, own.joints, own.rig),
    m = measured(own);
  // Normals travel with the skin: at a trimmed hem the posed cells themselves are unreliable.
  s.shell ??= s.body.map((x, i) => x + s.normal[i] * 0.02);
  let rest = s.x,
    cloth = put(s.x),
    body = put(s.body),
    shell = put(s.shell),
    gap = s.gap;
  s.length ??= [];
  for (let k = 1; k <= detail; k++) {
    const table = c.level(k);
    rest = spread(table, rest);
    cloth = spread(table, cloth);
    body = spread(table, body);
    shell = spread(table, shell);
    gap = spread(table, gap, 1);
    s.length[k] ??= lengths(rest, table.threads, ease);
    const normal = new Float32Array(table.n * 3),
      room = new Float32Array(table.n);
    for (let i = 0; i < normal.length; i += 3) {
      const dx = shell[i] - body[i],
        dy = shell[i + 1] - body[i + 1],
        dz = shell[i + 2] - body[i + 2],
        l = Math.hypot(dx, dy, dz) || 1;
      normal[i] = dx / l;
      normal[i + 1] = dy / l;
      normal[i + 2] = dz / l;
    }
    for (let v = 0; v < table.n; v++) {
      const y = rest[v * 3 + 1];
      room[v] =
        name === "trousers" || name === "boot"
          ? lift
          : lift *
            (1 -
              smoothstep(
                m.collar(rest[v * 3], y, rest[v * 3 + 2]),
                -0.06,
                -0.01,
              )) *
            (name === "rolled"
              ? lerp(0.03, 1, smoothstep(y, m.belt + 0.035, m.belt + 0.075))
              : 1);
      // A breath of irregularity decides which way a fold buckles.
      if (k === 1 && name !== "boot") {
        const w = Math.sin(v * 12.9898) * 43758.5453;
        const e = (w - Math.floor(w) - 0.3) * 0.0016;
        for (let i = 0; i < 3; i++) cloth[v * 3 + i] += normal[v * 3 + i] * e;
      }
    }
    // Trousers hang free of the calf: their body is the straight leg itself.
    if (name === "trousers")
      for (let v = 0; v < table.n; v++) {
        const y = rest[v * 3 + 1],
          free =
            1 - smoothstep(y, m.legs[0].knee.y - 0.1, m.legs[0].knee.y + 0.06);
        room[v] = lerp(
          room[v] + 0.05 * free,
          0.001,
          smoothstep(y, m.hem - 0.04, m.hem),
        );
      }
    drape(table, cloth, body, normal, gap, s.length[k], {
      passes: k === 1 ? 44 : 22,
      sag: k === 1 ? sag : sag * 0.4,
      stiff: k === 1 ? [0.5, 0.24, 0.12] : [0.5, 0.24, 0.3],
      drift: name === "boot" ? 0.9 : 0.985,
      lift: room,
    });
    yield;
  }
  const { quads, n } = c.level(detail),
    normal = normals(cloth, quads);
  if (name === "rolled")
    for (let v = 0; v < n; v++) {
      // Leather lies on top of the cloth.
      const up = rest[v * 3 + 1] - m.belt;
      if (up < BELT + 0.004 && Math.abs(rest[v * 3]) < 0.25)
        for (let k = 0; k < 3; k++)
          cloth[v * 3 + k] += normal[v * 3 + k] * 0.0035;
    }
  return {
    name,
    quads,
    coarse: c.levels[0].quads,
    n,
    rest,
    cloth,
    normal,
  };
}
/** Boot soles: an outline of the foot, extruded and split into sole and heel. */
export function soles(own, frame) {
  const s = sew("boot", own),
    m = measured(own),
    { id } = store(),
    out = [];
  m.legs.forEach(({ ankle, ball }, side) => {
    const e = side ? "l" : "r",
      points = [];
    for (let i = 0; i < s.x.length; i += 3)
      if (s.x[i + 1] < 0.03 && s.x[i] > 0 === !!side)
        points.push([s.x[i], s.x[i + 2]]);
    // Convex outline, counter-clockwise.
    points.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const half = (list) => {
      const h = [];
      for (const p of list) {
        while (
          h.length > 1 &&
          (h.at(-1)[0] - h.at(-2)[0]) * (p[1] - h.at(-2)[1]) -
            (h.at(-1)[1] - h.at(-2)[1]) * (p[0] - h.at(-2)[0]) <=
            0
        )
          h.pop();
        h.push(p);
      }
      return h.slice(0, -1);
    };
    const hull = [...half(points), ...half([...points].reverse())],
      curve = new T.CatmullRomCurve3(
        hull.map(([x, z]) => V(x, 0, z)),
        true,
        "centripetal",
      )
        .getPoints(44)
        .slice(0, -1),
      mid = curve
        .reduce((a, b) => a.add(b), V())
        .multiplyScalar(1 / curve.length);
    const pos = [],
      quads = [],
      rows = [
        [1.0, 0.004],
        [1.045, 0.001],
        [1.045, -0.009],
        [1.02, -SOLE],
      ];
    const heel = ankle.z + (ball.z - ankle.z) * 0.34;
    for (const [k, y] of rows)
      for (const p of curve) {
        const x = mid.x + (p.x - mid.x) * k,
          z = mid.z + (p.z - mid.z) * (1 + (k - 1) * 0.6),
          // Behind the arch the heel is full; the front sole is thinner and curls up.
          front = smoothstep(z, heel, heel + 0.012),
          rise = smoothstep(z, ball.z + 0.02, ball.z + 0.1) * 0.008;
        pos.push(x, y < -0.01 ? lerp(y, y + rise, front) : y, z);
      }
    const c = curve.length;
    for (let r = 0; r < rows.length - 1; r++)
      for (let i = 0; i < c; i++)
        quads.push(
          r * c + i,
          r * c + ((i + 1) % c),
          (r + 1) * c + ((i + 1) % c),
          (r + 1) * c + i,
        );
    const hub = pos.length / 3;
    pos.push(mid.x, -SOLE, mid.z);
    for (let i = 0; i < c; i++)
      quads.push(
        (rows.length - 1) * c + i,
        (rows.length - 1) * c + ((i + 1) % c),
        hub,
        hub,
      );
    const rest = Float32Array.from(pos),
      bone = new Int32Array((pos.length / 3) * 4),
      pull = new Int32Array(bone.length);
    for (let i = 0; i < rest.length / 3; i++) {
      const f = Math.round(
        255 * smoothstep(rest[i * 3 + 2], ball.z - 0.03, ball.z + 0.025),
      );
      bone[i * 4] = id["foot_" + e];
      bone[i * 4 + 1] = id["ball_" + e];
      pull[i * 4] = 255 - f || 1;
      pull[i * 4 + 1] = f;
    }
    const cloth = flesh(rest, bone, pull, frame, own.joints, own.rig),
      q = Uint32Array.from(quads);
    out.push({
      name: "sole",
      quads: q,
      n: rest.length / 3,
      rest,
      cloth,
      normal: normals(cloth, q),
    });
  });
  return out;
}
