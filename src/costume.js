import * as T from "three";
import { equip } from "./surfaces.js";

// Four materials dress the whole crew. Everything personal travels in instanced attributes,
// so a figure is a handful of single-instance draws in its own space.
const crests = ["command", "science", "medic", "support", "engineer"];
export const crestOf = (dept) => Math.max(0, crests.indexOf(dept));

// Embroidered insignia: one cell per department, drawn once.
function embroidery() {
  const S = 256,
    c = document.createElement("canvas");
  c.width = S * crests.length;
  c.height = S;
  const g = c.getContext("2d");
  const arrow = (grow) => {
    const p = (x, y) => [
      S / 2 + x * S * 0.86 * grow,
      S / 2 - y * S * 0.86 * grow,
    ];
    g.beginPath();
    g.moveTo(...p(-0.42, -0.5));
    g.quadraticCurveTo(...p(-0.38, -0.06), ...p(0.04, 0.52));
    g.quadraticCurveTo(...p(0.34, 0.17), ...p(0.42, -0.3));
    g.quadraticCurveTo(...p(0.17, -0.04), ...p(-0.02, -0.1));
    g.quadraticCurveTo(...p(-0.26, -0.18), ...p(-0.42, -0.5));
    g.closePath();
  };
  crests.forEach((dept, i) => {
    g.save();
    g.translate(i * S, 0);
    g.lineJoin = "round";
    arrow(1);
    g.strokeStyle = g.fillStyle = "#14120f";
    g.lineWidth = 15;
    g.stroke();
    g.fill();
    arrow(0.97);
    g.fillStyle = "#f0dca6";
    g.fill();
    g.save();
    g.clip();
    // Satin stitch: threads lie side by side at a slant.
    for (let y = -S; y < S * 2; y += 4) {
      g.strokeStyle = y % 8 ? "#fff6d088" : "#a8894c88";
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(S, y + S * 0.55);
      g.stroke();
    }
    g.restore();
    g.fillStyle = g.strokeStyle = "#14120f";
    g.translate(S * 0.52, S * 0.5);
    if (dept === "command") {
      g.beginPath();
      for (let k = 0; k < 10; k++) {
        const a = (k * Math.PI) / 5 - Math.PI / 2 + 0.12,
          r = k % 2 ? 10 : k === 0 ? 40 : 25;
        g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      g.fill();
    } else if (dept === "science" || dept === "medic") {
      g.lineWidth = 6;
      g.beginPath();
      g.ellipse(0, 0, 25, 13, -0.5, 0, 7);
      g.stroke();
      g.beginPath();
      g.arc(0, 0, 6, 0, 7);
      g.fill();
    } else {
      g.lineWidth = 7;
      g.beginPath();
      for (let k = 0; k < 40; k++) {
        const a = k * 0.21,
          r = 5 + k * 0.52;
        g.lineTo(Math.cos(a) * r * 0.85, Math.sin(a) * r);
      }
      g.stroke();
    }
    g.restore();
  });
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

const clothVertex = {
  vertexHead: /* glsl */ `
    attribute vec3 rest; attribute vec3 mark; attribute vec2 crest;
    attribute vec3 tintA; attribute vec3 tintB; attribute vec4 badge;
    varying vec3 vRest; varying vec3 vMark; varying vec2 vCrest;
    flat varying vec3 vTintA; flat varying vec3 vTintB; flat varying vec4 vBadge;
  `,
  vertex: /* glsl */ `
    vRest = rest * 1e-4; vMark = vec3(mark.x, mark.yz * 1e-4); vCrest = crest * 1e-4;
    vTintA = tintA; vTintB = tintB; vBadge = badge;
  `,
};
const clothFragment = {
  fragmentHead: /* glsl */ `
    varying vec3 vRest; varying vec3 vMark; varying vec2 vCrest;
    flat varying vec3 vTintA; flat varying vec3 vTintB; flat varying vec4 vBadge;
    uniform sampler2D uCrest;
    // A stitched line of even width, even where d is no true distance.
    float line(float d, float w) {
      vec3 a = dFdx(vRest), b = dFdy(vRest);
      float px = 0.7 * (length(a) + length(b)) + 1e-6, slope = max(0.12, length(vec2(dFdx(d), dFdy(d))) / px);
      return (1.0 - smoothstep(w - px, w + px, abs(d) / slope)) * min(1.0, 2.2 * w / px);
    }
  `,
  fragment: /* glsl */ `
  {
    int kind = int(vMark.x + 0.5);
    vec3 r = vRest, fn = abs(cross(dFdx(r), dFdy(r)));
    vec2 st = fn.z > max(fn.x, fn.y) ? r.xy : fn.x > fn.y ? r.zy : r.xz;
    // badge: department, rank, coverall, personal shade
    bool overall = vBadge.z > 0.5;
    vec3 base = kind == 0 ? vTintA : vTintB;
    float rough = 0.94, metal = 0.0, tile = 0.042, relief_ = 0.55, layer = 2.0;
    gleam = overall ? 0.3 : kind == 0 ? 0.9 : 0.45;
    mirror = kind < 2 ? 0.3 : kind == 2 ? 0.62 : 0.3;
    if (kind == 0) {
      float high = vMark.y, cuff = vMark.z;
      // Velour changes tone with the lie of the pile.
      vec4 lie = texture(uGrain, vec3(st / 0.31 + vBadge.w, 6.0));
      base *= 0.93 + 0.14 * lie.a;
      if (!overall) {
        float band = smoothstep(-0.0006, 0.0006, high);
        float rib = 0.5 + 0.5 * sin(atan(r.x, r.z + 0.02) * 150.0);
        base = mix(base, vec3(0.013, 0.013, 0.015) * (0.7 + 0.6 * rib), band);
        base *= 1.0 - 0.35 * line(high + 0.0035, 0.0011);
        // Raglan seams run from the collar to the armpit.
        float seam = abs(r.x) - 0.06 + high * 0.6;
        if (cuff > 0.4 && high > -0.19 && high < 0.0) base *= 1.0 - 0.3 * line(seam, 0.0012);
        // Rank braid: a full stripe per grade and a broken one between two.
        float wave = 0.0011 * sin((r.x * 1.7 + r.z) * 640.0);
        float gold = 0.0;
        int grade = int(vBadge.y + 0.5);
        if (grade > 0) gold = line(cuff - 0.026 - wave, 0.0036);
        if (grade > 1) gold = max(gold, line(cuff - 0.052 - wave, 0.0036));
        if (grade > 1) gold = max(gold, line(cuff - 0.039 - wave, 0.0026) * step(0.0, sin((r.x + r.z * 1.3) * 420.0)));
        base = mix(base, vec3(0.86, 0.58, 0.19) * (0.75 + 0.5 * texture(uGrain, vec3(st / 0.012, 2.0)).r), gold);
        metal = gold * 0.75;
        rough = mix(rough, 0.42, gold);
        mirror = mix(mirror, 1.0, gold);
        base *= 1.0 - 0.3 * line(cuff - 0.007, 0.0012);
        vec2 at = vCrest / 0.066 + 0.5;
        if (all(greaterThan(at, vec2(0.0))) && all(lessThan(at, vec2(1.0)))) {
          vec4 c = texture(uCrest, vec2((at.x + vBadge.x) / 5.0, at.y));
          base = mix(base, c.rgb, c.a);
          rough = mix(rough, 0.5, c.a);
          metal = max(metal, c.a * 0.55 * smoothstep(0.2, 0.5, c.r));
          gleam *= 1.0 - c.a;
          mirror = mix(mirror, 1.0, c.a);
        }
      } else {
        // Overalls: a front zip, flat-felled seams and patch pockets.
        layer = 2.0; tile = 0.06; relief_ = 0.8;
        float front = step(0.0, r.z);
        float zip = line(r.x, 0.0045) * front;
        base = mix(base, vec3(0.05), zip * 0.85);
        float teeth = line(r.x, 0.0016) * front * step(0.0, sin(r.y * 2600.0));
        base = mix(base, vec3(0.75), teeth); metal = teeth; rough = mix(rough, 0.35, teeth);
        vec2 p = vec2(abs(r.x) - 0.078, high + 0.225);
        float rim = max(abs(p.x) - 0.046, abs(p.y) - 0.052);
        float stitch = front * step(high, -0.05);
        base *= 1.0 - 0.38 * line(rim, 0.0013) * stitch;
        base *= 1.0 - 0.38 * line(p.y - 0.026, 0.0013) * step(rim, 0.0) * stitch;
        base *= 1.0 - 0.3 * line(high + 0.004, 0.0014);
        // A leather belt with a stitched edge gathers the waist.
        float above = vCrest.y;
        if (above < 0.044 && abs(r.x) < 0.25) {
          base = vec3(0.022, 0.013, 0.008) * (1.0 + 2.2 * line(abs(above - 0.022) - 0.017, 0.0007) * step(0.0, sin((r.x + r.z) * 900.0)));
          rough = 0.42; metal = 0.0; layer = 4.0; tile = 0.12; relief_ = 0.3; gleam = 0.0; mirror = 0.7;
        } else base *= 1.0 - 0.45 * smoothstep(0.014, 0.0, above - 0.044) * step(abs(r.x), 0.25);
      }
    } else if (kind == 1) {
      // Outer seam and a faint pressed crease.
      layer = 2.0; tile = overall ? 0.06 : 0.036;
    } else {
      layer = kind == 2 ? 4.0 : 0.0;
      base = vec3(kind == 2 ? 0.006 : 0.018);
      rough = kind == 2 ? 0.34 : 0.78;
      relief_ = kind == 2 ? 0.1 : 0.2;
      tile = 0.11;
      gleam = 0.0;
      if (kind == 2) base *= 1.0 + 1.2 * line(vMark.y, 0.0016);
    }
    // Threads fade out before they can form a moire.
    float near = 1.0 - smoothstep(0.0006, 0.0021, length(dFdx(st)) + length(dFdy(st)));
    vec4 g = mix(vec4(0.5), texture(uGrain, vec3(st / tile, layer)), kind < 2 ? near : 1.0);
    vec4 dust = texture(uGrain, vec3(st / 0.47 + vBadge.w, 6.0));
    diffuseColor.rgb = base * (1.0 + (g.a - 0.5) * 0.34) * (1.0 + (dust.a - 0.5) * 0.12);
    roughnessFactor = clamp(rough + (g.b - 0.5) * 0.12 + (dust.b - 0.5) * 0.14, 0.08, 1.0);
    metalnessFactor = metal;
    normal = relief(normal, st, (g.rg - 0.5) * 2.0 * relief_);
  }
  `,
};
const skinVertex = {
  vertexHead: /* glsl */ `
    attribute float beard; attribute vec3 tintB;
    varying float vBeard; flat varying vec3 vTintB;
  `,
  vertex: "vBeard = beard; vTintB = tintB;\n",
};
const skinFragment = {
  fragmentHead: "varying float vBeard; flat varying vec3 vTintB;\n",
  fragment: /* glsl */ `
  {
    float brow = 1.0 - diffuseColor.a;
    vec3 flesh_ = diffuseColor.rgb;
    // Lips and other red places are smoother and a little moist.
    float moist = smoothstep(0.62, 0.78, 1.0 - flesh_.g / max(flesh_.r, 1e-3));
    vec2 st = vMapUv * vec2(0.36, 0.9);
    vec4 pore = texture(uGrain, vec3(st / 0.021, 4.0));
    vec4 blotch = texture(uGrain, vec3(st / 0.19, 6.0));
    flesh_ *= 0.95 + 0.1 * blotch.a;
    float stubble = vBeard * (0.72 + 0.28 * smoothstep(0.3, 0.6, texture(uGrain, vec3(st / 0.033, 3.0)).a));
    // Between the whiskers the skin lies in their shade.
    flesh_ = mix(flesh_, mix(flesh_ * 0.42, vTintB, 0.2), stubble * 0.8);
    diffuseColor.rgb = mix(flesh_, vTintB * 0.8, clamp(brow * 0.94, 0.0, 0.96));
    roughnessFactor = clamp(0.5 - moist * 0.16 + (pore.b - 0.5) * 0.22 + (blotch.b - 0.5) * 0.2 + stubble * 0.25, 0.2, 1.0);
    normal = relief(normal, st, (pore.rg - 0.5) * 0.34);
  }
  `,
};
const hairVertex = {
  vertexHead: /* glsl */ `
    attribute vec3 lash; attribute vec3 tintA; attribute vec3 flow; attribute vec3 root;
    varying vec3 vLash; flat varying vec3 vTintA; varying vec3 vFlow; varying vec3 vRoot;
  `,
  vertex:
    "vLash = lash; vTintA = tintA; vRoot = root; vFlow = mat3(modelMatrix) * mat3(instanceMatrix) * flow;\n",
};
const hairFragment = {
  fragmentHead: /* glsl */ `
    varying vec3 vLash; flat varying vec3 vTintA; varying vec3 vFlow; varying vec3 vRoot;
    vec3 strand; float bright;
    float toss(vec3 p) {
      p = fract(p * vec3(0.1031, 0.1137, 0.0973) + 0.17);
      p += dot(p, p.yzx + 19.19);
      return fract((p.x + p.y) * p.z);
    }
    // Smooth noise: slope in xyz, height in w.
    vec4 clump(vec3 x) {
      vec3 i = floor(x), f = fract(x), u = f * f * (3.0 - 2.0 * f), du = 6.0 * f * (1.0 - f);
      vec2 o = vec2(0.0, 1.0);
      float a = toss(i), b = toss(i + o.yxx), c = toss(i + o.xyx), d = toss(i + o.yyx);
      float e = toss(i + o.xxy), g = toss(i + o.yxy), h = toss(i + o.xyy), k = toss(i + o.yyy);
      vec3 l = vec3(b - a, c - a, e - a), m = vec3(a - b - c + d, a - c - e + h, a - b - e + g);
      float q = b + c + e + k - a - d - g - h;
      return vec4(
        du * (l + u.yzx * m.xyz + u.zxy * m.zxy + q * u.yzx * u.zxy),
        a + dot(l, u) + m.x * u.x * u.y + m.y * u.y * u.z + m.z * u.z * u.x + q * u.x * u.y * u.z
      );
    }
  `,
  fragment: /* glsl */ `
  {
    vec3 slope = vec3(0.0);
    // Layers of grown hair: x tells curls (2) from a beard (3), y is the height, z the density.
    if (vLash.x > 1.5) {
      bool beard = vLash.x > 2.5;
      vec4 big = clump(beard ? vRoot * vec3(1.0, 0.24, 1.0) / 0.0013 : vRoot / 0.0058);
      vec4 fine = clump(beard ? vRoot * vec3(1.0, 0.2, 1.0) / 0.00062 + 5.0 : vRoot / 0.0023 + 5.0);
      float body = big.w * 0.6 + fine.w * 0.4;
      float bar = mix(beard ? 0.3 : 0.2, beard ? 0.72 : 0.7, vLash.y) + (1.0 - vLash.z) * 0.55;
      diffuseColor.a = smoothstep(bar - 0.05, bar + 0.05, body);
      // No two strands are alike, least of all grey ones.
      diffuseColor.r = mix(beard ? 0.3 : 0.16, 0.62, vLash.y) * (beard ? 0.25 + 1.5 * fine.w * fine.w : 0.6 + 0.8 * fine.w);
      slope = big.xyz * 0.6 + fine.xyz * 0.4;
      normal = normalize(normal - slope * (beard ? 0.25 : 0.55));
    }
    float dice = fract(52.9829189 * fract(dot(gl_FragCoord.xy + uShade.z * 7.13, vec2(0.06711056, 0.00583715))));
    float limit = uStill > 0.0 ? mix(0.08, 0.92, dice) : 0.4;
    if (diffuseColor.a < limit) discard;
    float l = diffuseColor.r * 2.0;
    bright = l;
    vec3 tone = vTintA * mix(1.0, l, 0.85);
    // Roots and gaps are darker than the shell.
    diffuseColor.rgb = mix(tone * (0.55 + 0.45 * smoothstep(0.35, 1.1, l)), vec3(0.012), abs(vLash.x - 1.0) < 0.4 ? 1.0 : 0.0);
    roughnessFactor = vLash.x > 1.5 ? 0.85 : 0.6;
    if (vLash.x > 1.5) bright *= 0.45;
    vec3 n = inverseTransformDirection(normal, viewMatrix);
    strand = normalize(vFlow + slope * 0.7 - n * dot(vFlow + slope * 0.7, n) + vec3(1e-4));
  }
  `,
};
const eyeVertex = {
  vertexHead: /* glsl */ `
    attribute vec3 ball; attribute vec3 tintA;
    varying vec3 vBall; flat varying vec3 vTintA;
  `,
  vertex: "vBall = ball; vTintA = tintA;\n",
};
const eyeFragment = {
  fragmentHead: "varying vec3 vBall; flat varying vec3 vTintA;\n",
  fragment: /* glsl */ `
  {
    vec3 e = normalize(vBall);
    float a = acos(clamp(e.z, -1.0, 1.0)), turn = atan(e.y, e.x), f = fwidth(a) + 0.01;
    float iris = 1.0 - smoothstep(0.49 - f, 0.49 + f, a), pupil = 1.0 - smoothstep(0.19 - f, 0.19 + f, a);
    vec3 white = mix(vec3(0.72, 0.68, 0.64), vec3(0.62, 0.4, 0.34), smoothstep(0.62, 1.25, a));
    float ray = 0.75 + 0.5 * texture(uGrain, vec3(turn * 0.32, a * 0.4, 1.0)).a;
    vec3 colour = vTintA * ray * mix(0.5, 1.35, smoothstep(0.2, 0.42, a)) * (1.0 - 0.75 * smoothstep(0.4, 0.5, a));
    // The upper lid and its lashes keep the top of the eye in shade.
    float lid = mix(0.38, 1.0, smoothstep(0.42, -0.1, e.y));
    diffuseColor.rgb = mix(mix(white, colour, iris), vec3(0.004), pupil) * lid;
    roughnessFactor = 0.06;
  }
  `,
};

let set;
/** Materials for one page, made when the pictures have arrived. */
export function costumes(skinMap, hairMap) {
  if (set) return set;
  const plain = (more) => new T.MeshStandardMaterial(more),
    uniforms = { uCrest: { value: embroidery() } };
  const hair = plain({ map: hairMap, side: T.DoubleSide });
  set = {
    cloth: equip(
      plain({ side: T.DoubleSide }),
      { LAMPS: "", CLOTH: "" },
      { ...clothVertex, ...clothFragment, uniforms },
    ),
    skin: equip(
      plain({ map: skinMap }),
      { LAMPS: "", SKIN: "" },
      { ...skinVertex, ...skinFragment },
    ),
    hair: equip(
      hair,
      { LAMPS: "", HAIR: "" },
      { ...hairVertex, ...hairFragment },
    ),
    eyes: equip(plain(), { LAMPS: "" }, { ...eyeVertex, ...eyeFragment }),
    // What hair looks like to the light.
    fringe: new T.MeshDepthMaterial({
      map: hairMap,
      alphaTest: 0.4,
      side: T.DoubleSide,
      colorWrite: false,
    }),
  };
  return set;
}
