import * as T from "three";
import { inflateSync } from "three/addons/libs/fflate.module.js";

// Bodies, skeleton and poses. Metres, soles near y = 0, figures face +Z, their left is +X.
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
  { clamp, smoothstep, lerp } = T.MathUtils;
let stock;

/** Unpack crew.bin, see tools/bake-crew.mjs for the format. */
export function stockUp(bytes) {
  const raw = inflateSync(bytes),
    size = new DataView(raw.buffer, raw.byteOffset).getUint32(0, true),
    sheet = JSON.parse(new TextDecoder().decode(raw.subarray(4, 4 + size))),
    base = 4 + size;
  function read(name) {
    const [at, n, stride, planes] = sheet.arrays[name],
      out = new Int32Array(n),
      each = n / stride;
    for (let p = 0, k = base + at; p < planes; p++)
      for (let c = 0; c < stride; c++)
        for (let i = 0; i < each; i++)
          out[i * stride + c] |= raw[k++] << (8 * p);
    for (let i = 0; i < n; i++) {
      const z = out[i];
      out[i] =
        (z & 1 ? -(z + 1) / 2 : z / 2) + (i >= stride ? out[i - stride] : 0);
    }
    return out;
  }
  const quads = (name) => {
    const first = read(name + "0"),
      rest = read(name + "1"),
      out = new Uint32Array(first.length * 4);
    first.forEach((a, i) => {
      out[i * 4] = a;
      for (let k = 0; k < 3; k++) out[i * 4 + k + 1] = a + rest[i * 3 + k];
    });
    return out;
  };
  // Decimetres to metres. The source stands with its soles at -8.18 dm.
  const shape = (mean, name) => {
    const a = read(mean),
      b = name && read(name),
      out = Float32Array.from(a, (x) => x / sheet.grid / 10);
    b?.forEach((d, i) => (out[i] += d / sheet.loose / 10));
    return out;
  };
  const uv = (name, span) => Float32Array.from(read(name), (x) => x / span);
  stock = {
    sheet,
    bones: sheet.bones,
    head: quads("head"),
    hand: quads("hand"),
    arm: quads("arm"),
    suit: quads("suit"),
    lash: quads("lash"),
    copies: read("skinCopy"),
    uv: uv("skinUV", 4095),
    skinBone: read("skinBone"),
    skinPull: read("skinPull"),
    suitBone: read("suitBone"),
    suitPull: read("suitPull"),
    lidAt: read("lidAt"),
    lid: Float32Array.from(read("lid"), (x) => x / sheet.grid / 10),
    looks: new Map(),
    wigs: new Map(),
    shape,
    quads,
    read,
    uvOf: uv,
  };
  stock.id = Object.fromEntries(sheet.bones.map(([b], i) => [b, i]));
}
export const store = () => stock;

/** One person's own measurements at rest, lifted so that the soles touch y = 0. */
export function look(i) {
  if (stock.looks.has(i)) return stock.looks.get(i);
  const { sheet, shape } = stock,
    { sex, hair, eyes } = sheet.looks[i],
    skin = shape("skin:" + sex, "skin:" + i),
    suit = shape("suit:" + sex, "suit:" + i),
    lash = shape("lash:" + sex, "lash:" + i),
    joints = shape("joint:" + sex, "joint:" + i),
    tips = shape("tip:" + sex, "tip:" + i),
    // Hands and arms are shared by everybody of the same sex, with their own joints.
    common = shape("joint:" + sex),
    fingers = shape("tip:" + sex),
    wig = shape("hair:" + hair, "hair:" + i);
  const lift = (list, sole) => {
    for (let k = 1; k < list.length; k += 3) list[k] -= sole;
  };
  // MakeHuman's heroes have small heads. Life is nearer to seven and a half heads.
  const neck = from(joints, stock.id.neck_01),
    top = from(joints, stock.id.head),
    large = sex === "female" ? 1.02 : 1.055;
  const swell = (list, count = list.length / 3) => {
    for (let i = 0; i < count; i++) {
      const y = list[i * 3 + 1],
        k = 1 + (large - 1) * smoothstep(y, neck.y + 0.03, top.y + 0.02);
      list[i * 3] *= k;
      list[i * 3 + 1] = top.y + (y - top.y) * k;
      list[i * 3 + 2] = top.z + (list[i * 3 + 2] - top.z) * k;
    }
  };
  for (const [list, count] of [[skin, sheet.heads], [lash], [wig]])
    swell(list, count);
  // Soles: the lowest point of the suit; the shared joints have their own.
  let low = 9;
  for (let k = 1; k < suit.length; k += 3) low = Math.min(low, suit[k]);
  for (const list of [skin, suit, lash, joints, tips, wig, common, fingers])
    lift(list, low);
  const eye = eyes.map((e) => {
    const p = e.slice(0, 3).map((x) => x / 10);
    swell(p, 1);
    return { at: V(p[0], p[1] - low, p[2]), r: (e[3] / 10) * large };
  });
  const own = {
    sex,
    hair,
    skin,
    suit,
    lash,
    wig,
    joints,
    tips,
    common,
    fingers,
    eye,
  };
  own.rig = measure(joints, tips);
  stock.looks.set(i, own);
  return own;
}
const from = (list, i) => V(list[i * 3], list[i * 3 + 1], list[i * 3 + 2]);
const dir = (a, b) => b.clone().sub(a).normalize();
const square = (v, n) => v.clone().addScaledVector(n, -v.dot(n)).normalize();
/** The rotation that carries axis a0 onto a1 and, as well as it can, b0 onto b1. */
function carry(a0, b0, a1, b1) {
  const base = (a, b) => {
    const y = a.clone().normalize(),
      x = square(b, y);
    return new T.Matrix4().makeBasis(x, y, V().crossVectors(x, y));
  };
  return new T.Quaternion().setFromRotationMatrix(
    base(a1, b1).multiply(base(a0, b0).transpose()),
  );
}
const axis = (v, a) => new T.Quaternion().setFromAxisAngle(v, a);
const euler = (x, y, z) =>
  new T.Quaternion().setFromEuler(new T.Euler(x, y, z));

function measure(joints, tips) {
  const { id } = stock,
    at = (n) => from(joints, id[n]),
    sides = ["r", "l"].map((e) => {
      const s = e === "l" ? 1 : -1,
        shoulder = at("upperarm_" + e),
        elbow = at("lowerarm_" + e),
        wrist = at("hand_" + e),
        knuckle = at("middle_01_" + e),
        hip = at("thigh_" + e),
        knee = at("calf_" + e),
        ankle = at("foot_" + e),
        ball = at("ball_" + e);
      const along = dir(wrist, knuckle),
        // Relaxed fingers already bend towards the palm.
        palm = square(
          from(tips, id["middle_03_" + e])
            .sub(knuckle)
            .normalize(),
          along,
        );
      const upper = dir(shoulder, elbow),
        fore = dir(elbow, wrist);
      return {
        e,
        s,
        shoulder,
        elbow,
        wrist,
        upper,
        fore,
        hinge: V().crossVectors(upper, fore).normalize(),
        a: shoulder.distanceTo(elbow),
        b: elbow.distanceTo(wrist),
        along,
        palm,
        reach: wrist.distanceTo(knuckle),
        hip,
        thigh: dir(hip, knee),
        shin: dir(knee, ankle),
        c: hip.distanceTo(knee),
        d: knee.distanceTo(ankle),
        ankle,
        step: ball.z - ankle.z,
        toe: ball.y,
      };
    });
  return {
    sides,
    pelvis: at("pelvis"),
    leg: (sides[0].hip.y + sides[1].hip.y) / 2,
  };
}
// Two-bone reach: where the elbow or knee goes when the end must land on `goal`.
function solve(root, goal, a, b, pole) {
  const d = goal.clone().sub(root),
    l = clamp(d.length(), Math.abs(a - b) + 0.02, (a + b) * 0.9985);
  d.normalize();
  const along = (a * a - b * b + l * l) / (2 * l),
    lift = Math.sqrt(Math.max(0, a * a - along * along)),
    out = square(pole, d);
  return {
    joint: root.clone().addScaledVector(d, along).addScaledVector(out, lift),
    end: root.clone().addScaledVector(d, l),
    out,
  };
}
export const SOLE = 0.022;

/** Turn a pose into a rotation and a position for every bone. */
export function strike(own, pose, size = 1) {
  const { id, bones } = stock,
    { rig, joints } = own,
    q = bones.map(() => new T.Quaternion()),
    p = bones.map((_, i) => from(joints, i)),
    world = (v) => V(...v).multiplyScalar(1 / size),
    seated = pose.seat !== undefined,
    [lean, twist, roll] = [pose.lean ?? 0, pose.twist ?? 0, pose.roll ?? 0];
  // Pose tables were drawn for a hip joint 91 cm above the floor.
  const hip = V(
    pose.shift ?? 0,
    seated
      ? pose.seat / size + 0.098
      : (pose.hip / 0.905) * (rig.leg + SOLE) * 0.988,
    pose.back ?? 0,
  );
  const chest = euler(lean + (seated ? 0.03 : 0), twist, roll),
    basin = seated
      ? euler(lean * 0.25 - 0.13, twist * 0.2, roll * 0.3)
      : euler(lean * 0.55 + 0.02, twist * 0.35, roll * 0.4);
  const set = (name, turn, parent) => {
    const i = id[name],
      j = id[parent];
    q[i].copy(turn);
    if (parent)
      p[i]
        .copy(from(joints, i))
        .sub(from(joints, j))
        .applyQuaternion(q[j])
        .add(p[j]);
  };
  const middle = rig.sides[0].hip
    .clone()
    .add(rig.sides[1].hip)
    .multiplyScalar(0.5);
  q[id.pelvis].copy(basin);
  p[id.pelvis].copy(rig.pelvis).sub(middle).applyQuaternion(basin).add(hip);
  q[id.Root].identity();
  const between = (k) => basin.clone().slerp(chest, k);
  set("spine_01", between(0.35), "pelvis");
  set("spine_02", between(0.7), "spine_01");
  set("spine_03", chest, "spine_02");
  const [nod, yaw, tip = 0] = pose.head ?? [0, 0],
    gaze = chest.clone().multiply(euler(nod, yaw, tip)),
    neck = chest.clone().slerp(gaze, 0.42);
  set("neck_01", neck, "spine_03");
  set("head", gaze, "neck_01");

  const twists = [],
    palms = [];
  rig.sides.forEach((r, i) => {
    const { e, s } = r,
      goal = world(pose.hands[i]),
      clavicle = "clavicle_" + e,
      upper = "upperarm_" + e;
    // The collarbone follows a high or a far hand.
    set(clavicle, chest, "spine_03");
    set(upper, chest, clavicle);
    const rest = p[id[upper]].clone(),
      want = goal.clone().sub(rest).applyQuaternion(chest.clone().invert()),
      far = want.length() / (r.a + r.b + r.reach),
      up = clamp(want.y * 0.55, -0.04, 0.32) * smoothstep(far, 0.4, 1),
      forth = clamp(want.z * 0.45, -0.12, 0.28) * smoothstep(far, 0.45, 1);
    set(
      clavicle,
      chest.clone().multiply(euler(0, -s * forth, s * up)),
      "spine_03",
    );
    set(upper, chest, clavicle);
    const root = p[id[upper]],
      bend = pose.elbow ?? [0.3, -1, -0.8],
      pole = V(s * bend[0], bend[1], bend[2]),
      palm = pose.palm?.[i] ?? "side";
    let along = dir(root, goal),
      face = V(-s, 0, 0),
      arm;
    // The hand's own direction depends on the forearm and the other way round.
    for (let k = 0; k < 4; k++) {
      arm = solve(
        root,
        goal.clone().addScaledVector(along, -r.reach * 0.86),
        r.a,
        r.b,
        pole,
      );
      const fore = dir(arm.joint, arm.end),
        level = V(fore.x, 0, fore.z);
      if (level.lengthSq() < 0.02) level.set(0, 0, 1);
      level.normalize();
      if (pose.point?.[i]) along = V(...pose.point[i]).normalize();
      else if (palm === "down")
        along = level
          .clone()
          .multiplyScalar(0.8)
          .addScaledVector(V(-s * 0.16, 0, 0.55), 0.55)
          .add(V(0, -0.1, 0))
          .normalize();
      else if (palm === "up")
        along = level
          .clone()
          .lerp(fore, 0.4)
          .add(V(0, 0.16, 0))
          .normalize();
      else
        along = fore
          .clone()
          .lerp(V(0, fore.y, fore.z), 0.18)
          .normalize();
      // A wrist bends by about sixty degrees at most.
      const angle = fore.angleTo(along);
      if (angle > 1.05)
        along = fore
          .clone()
          .lerp(along, 1.05 / angle)
          .normalize();
      face =
        palm === "down"
          ? V(s * 0.1, -1, 0)
          : palm === "up"
            ? V(-s * 0.25, 1, 0.1)
            : V(-s, 0, 0)
                .applyQuaternion(chest)
                .addScaledVector(V(0, -0.16, -0.12), 1);
      if (pose.face?.[i]) face = V(...pose.face[i]);
    }
    const U = dir(root, arm.joint),
      F = dir(arm.joint, arm.end),
      cross = V().crossVectors(U, F),
      hinge =
        cross.length() > 0.06
          ? cross.normalize()
          : V().crossVectors(arm.out, U).normalize();
    q[id[upper]].copy(carry(r.upper, r.hinge, U, hinge));
    p[id["lowerarm_" + e]].copy(arm.joint);
    q[id["lowerarm_" + e]].copy(carry(r.fore, r.hinge, F, hinge));
    const hand = carry(r.along, r.palm, along, face);
    p[id["hand_" + e]].copy(arm.end);
    q[id["hand_" + e]].copy(hand);
    // How far each half of the arm is wrung: the flesh follows gradually.
    const wring = (a, b, line) => {
      const t = b.clone().invert().multiply(a),
        w = line.x * t.x + line.y * t.y + line.z * t.z;
      let x = 2 * Math.atan2(w, t.w);
      if (x > Math.PI) x -= 2 * Math.PI;
      if (x < -Math.PI) x += 2 * Math.PI;
      return x;
    };
    twists.push({
      upper: wring(q[id[upper]], q[id[clavicle]], r.upper),
      fore: wring(hand, q[id["lowerarm_" + e]], r.fore),
    });
    curl(
      own,
      q,
      p,
      i,
      pose.curl?.[i] ?? (pose.hold?.[i] || pose.both ? 0.85 : 0.35),
      pose.grip?.[i],
    );
    palms.push(
      arm.end
        .clone()
        .addScaledVector(along, r.reach * 0.86)
        .addScaledVector(face.normalize(), 0.012),
    );
  });

  rig.sides.forEach((r, i) => {
    const { e, s } = r,
      thigh = "thigh_" + e;
    set(thigh, basin, "pelvis");
    const pitch = pose.toes?.[i] ?? 0,
      [x, y, z] = world(pose.feet[i]).toArray(),
      sole = r.ankle.y + SOLE,
      ground = y > 0.06 ? y : 0,
      out = s * (pose.turnout ?? 0.13),
      goal = V(
        x,
        ground +
          sole * Math.cos(pitch) +
          Math.sin(Math.abs(pitch)) * (pitch > 0 ? r.step : 0.055),
        z + (pitch > 0 ? r.step * (1 - Math.cos(pitch)) : 0),
      ),
      front = V(s * (pose.knees ?? 0.1), 0.12, 1),
      leg = solve(p[id[thigh]], goal, r.c, r.d, front),
      A = dir(p[id[thigh]], leg.joint),
      B = dir(leg.joint, leg.end),
      side = V().crossVectors(leg.out, A).normalize(),
      hinge = V(1, 0, 0);
    q[id[thigh]].copy(carry(r.thigh, hinge, A, side));
    p[id["calf_" + e]].copy(leg.joint);
    q[id["calf_" + e]].copy(carry(r.shin, hinge, B, side));
    p[id["foot_" + e]].copy(leg.end);
    q[id["foot_" + e]].copy(euler(0, out, 0)).multiply(euler(pitch, 0, 0));
    // Toes stay on the floor when the heel comes up.
    set(
      "ball_" + e,
      euler(0, out, 0).multiply(
        euler(Math.min(pitch, 0) + Math.max(0, pitch) * 0.12, 0, 0),
      ),
      "foot_" + e,
    );
  });
  return { q, p, twists, palms, gaze };
}
function curl(own, q, p, i, amount, grip) {
  const { id } = stock,
    { rig, joints, tips } = own,
    { e, along, palm } = rig.sides[i],
    hand = q[id["hand_" + e]],
    side = V().crossVectors(along, palm).normalize();
  const bend = (name, turn, parent) => {
    const k = id[name],
      j = id[parent];
    q[k].copy(hand).multiply(turn);
    p[k]
      .copy(from(joints, k))
      .sub(from(joints, j))
      .applyQuaternion(q[j])
      .add(p[j]);
  };
  ["index", "middle", "ring", "pinky"].forEach((f, n) => {
    // Outer fingers close more: a relaxed hand is a gentle fan.
    const own = clamp(grip?.[n] ?? amount * (0.82 + n * 0.12), -0.1, 1.05);
    let parent = "hand_" + e,
      total = 0;
    // The source hand is splayed for modelling: bring the fingers together.
    const base = id[`${f}_01_${e}`],
      open = dir(from(joints, base), from(tips, base)),
      fan = Math.atan2(open.dot(side), open.dot(along)),
      join = axis(palm, fan * (0.92 - n * 0.08) * (grip?.fan ?? 1));
    [1, 2, 3].forEach((k) => {
      const name = `${f}_0${k}_${e}`,
        a = from(joints, id[name]),
        b = from(tips, id[name]),
        d = square(dir(a, b), side),
        rest = Math.atan2(d.dot(palm), d.dot(along));
      total += own * [1.12, 1.62, 0.95][k - 1];
      bend(name, join.clone().multiply(axis(side, total - rest)), parent);
      parent = name;
    });
  });
  // The thumb swings across the palm, then folds.
  const root = from(joints, id["thumb_01_" + e]),
    d = dir(root, from(tips, id["thumb_03_" + e])),
    over = V().crossVectors(d, palm).normalize(),
    inward = V()
      .crossVectors(d, dir(root, from(joints, id["ring_01_" + e])))
      .normalize(),
    k = clamp(amount, 0, 1);
  const base = axis(over, 0.12 + k * 0.4).multiply(axis(inward, 0.2 + k * 0.2));
  let parent = "hand_" + e;
  [1, 2, 3].forEach((n) => {
    const name = `thumb_0${n}_${e}`,
      at = id[name];
    q[at]
      .copy(hand)
      .multiply(base)
      .multiply(axis(inward, [0, 0.12, 0.3][n - 1] * k * 1.6));
    p[at]
      .copy(from(joints, at))
      .sub(from(joints, id[parent]))
      .applyQuaternion(q[id[parent]])
      .add(p[id[parent]]);
    parent = name;
  });
}

/** Dual-quaternion skinning keeps the volume of elbows, wrists and shoulders. */
export function flesh(
  rest,
  bone,
  pull,
  frame,
  joints,
  rig,
  out = new Float32Array(rest.length),
) {
  const { id, bones } = stock,
    { q, p, twists } = frame,
    n = bones.length,
    real = new Float32Array(n * 4),
    dual = new Float32Array(n * 4),
    put = (k, turn, joint, place) => {
      const t = joint.clone().applyQuaternion(turn).negate().add(place),
        { x, y, z, w } = turn;
      real.set([x, y, z, w], k * 4);
      dual.set(
        [
          0.5 * (t.x * w + t.y * z - t.z * y),
          0.5 * (t.y * w + t.z * x - t.x * z),
          0.5 * (t.z * w + t.x * y - t.y * x),
          -0.5 * (t.x * x + t.y * y + t.z * z),
        ],
        k * 4,
      );
    };
  bones.forEach((_, k) => put(k, q[k], from(joints, k), p[k]));
  // Limbs that are wrung get eight in-between bones each.
  const steps = 8,
    limbs = rig.sides.flatMap(({ e, upper, fore, a, b }, i) => [
      [id["upperarm_" + e], upper, a, twists[i].upper, true],
      [id["lowerarm_" + e], fore, b, twists[i].fore, false],
    ]),
    bank = new Map();
  for (const [k, line, length, angle, root] of limbs) {
    const joint = from(joints, k),
      r = new Float32Array((steps + 1) * 4),
      d = new Float32Array((steps + 1) * 4);
    for (let i = 0; i <= steps; i++) {
      const t = i / steps,
        turn = q[k]
          .clone()
          .multiply(
            axis(
              line,
              angle *
                (root ? smoothstep(t, 0, 0.75) - 1 : smoothstep(t, 0.2, 1)),
            ),
          );
      put(k, turn, joint, p[k]);
      r.set(real.subarray(k * 4, k * 4 + 4), i * 4);
      d.set(dual.subarray(k * 4, k * 4 + 4), i * 4);
    }
    bank.set(k, { r, d, joint, line, length });
  }
  for (let v = 0, count = rest.length / 3; v < count; v++) {
    const x = rest[v * 3],
      y = rest[v * 3 + 1],
      z = rest[v * 3 + 2];
    let a = 0,
      b = 0,
      c = 0,
      w = 0,
      e = 0,
      f = 0,
      g = 0,
      h = 0,
      px,
      py,
      pz,
      pw;
    for (let k = 0; k < 4; k++) {
      let m = pull[v * 4 + k];
      if (!m) break;
      m /= 255;
      const i = bone[v * 4 + k];
      let R = real,
        D = dual,
        o = i * 4;
      const limb = bank.get(i);
      if (limb) {
        const { joint: j, line: l } = limb,
          t =
            ((x - j.x) * l.x + (y - j.y) * l.y + (z - j.z) * l.z) / limb.length;
        R = limb.r;
        D = limb.d;
        o = Math.round(clamp(t, 0, 1) * steps) * 4;
      }
      if (k === 0) {
        px = R[o];
        py = R[o + 1];
        pz = R[o + 2];
        pw = R[o + 3];
      } else if (px * R[o] + py * R[o + 1] + pz * R[o + 2] + pw * R[o + 3] < 0)
        m = -m;
      a += R[o] * m;
      b += R[o + 1] * m;
      c += R[o + 2] * m;
      w += R[o + 3] * m;
      e += D[o] * m;
      f += D[o + 1] * m;
      g += D[o + 2] * m;
      h += D[o + 3] * m;
    }
    const s = 1 / Math.hypot(a, b, c, w);
    a *= s;
    b *= s;
    c *= s;
    w *= s;
    e *= s;
    f *= s;
    g *= s;
    h *= s;
    // v' = v + 2 r x (r x v + w v) + 2 (w d - h r + r x d)
    const tx = b * z - c * y + w * x,
      ty = c * x - a * z + w * y,
      tz = a * y - b * x + w * z;
    out[v * 3] =
      x + 2 * (b * tz - c * ty) + 2 * (w * e - h * a + b * g - c * f);
    out[v * 3 + 1] =
      y + 2 * (c * tx - a * tz) + 2 * (w * f - h * b + c * e - a * g);
    out[v * 3 + 2] =
      z + 2 * (a * ty - b * tx) + 2 * (w * g - h * c + a * f - b * e);
  }
  return out;
}
/** Smooth normals of a quad mesh. */
export function normals(points, quads, out = new Float32Array(points.length)) {
  out.fill(0);
  for (let i = 0; i < quads.length; i += 4) {
    const a = quads[i] * 3,
      b = quads[i + 1] * 3,
      c = quads[i + 2] * 3,
      d = quads[i + 3] * 3,
      // The cross product of the diagonals weighs by area and does not favour a split.
      ux = points[c] - points[a],
      uy = points[c + 1] - points[a + 1],
      uz = points[c + 2] - points[a + 2],
      vx = points[d] - points[b],
      vy = points[d + 1] - points[b + 1],
      vz = points[d + 2] - points[b + 2],
      nx = uy * vz - uz * vy,
      ny = uz * vx - ux * vz,
      nz = ux * vy - uy * vx;
    for (const k of c === d ? [a, b, c] : [a, b, c, d]) {
      out[k] += nx;
      out[k + 1] += ny;
      out[k + 2] += nz;
    }
  }
  for (let i = 0; i < out.length; i += 3) {
    const l = Math.hypot(out[i], out[i + 1], out[i + 2]) || 1;
    out[i] /= l;
    out[i + 1] /= l;
    out[i + 2] /= l;
  }
  return out;
}
export { from, dir };
