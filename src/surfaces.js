import * as T from "three";

// Physical finishes for everything on board. Colour stays with the part; the finish decides how
// rough, metallic or fibrous it is and which grain it carries. Columns:
// roughness, metalness, relief, metres per tile | grain layer, tint and gloss variation, smudges.
const table = {
  paint: [0.44, 0, 0.09, 0.3, "peel", 0.04, 0.16, 0.55],
  wall: [0.72, 0, 0.16, 0.34, "peel", 0.04, 0.1, 0.8],
  steel: [0.42, 0.72, 0.22, 0.3, "brush", 0.09, 0.24, 0.6],
  metal: [0.24, 1, 0.08, 0.3, "brush", 0.04, 0.14, 0.4],
  plastic: [0.33, 0, 0.05, 0.22, "peel", 0.02, 0.08, 0.35],
  cloth: [0.93, 0, 0.9, 0.085, "weave", 0.3, 0.04, 0.3],
  hide: [0.5, 0, 0.75, 0.15, "hide", 0.1, 0.2, 0.35],
  wood: [0.48, 0, 0.16, 0.62, "wood", 0.62, 0.16, 0.3],
  carpet: [1, 0, 1.1, 0.36, "pile", 0.55, 0, 0.6],
  rubber: [0.82, 0, 0.3, 0.2, "peel", 0.05, 0.1, 0.5],
  gloss: [0.09, 0, 0, 0.3, "peel", 0, 0.03, 0.3],
  ceramic: [0.17, 0, 0.02, 0.3, "peel", 0.01, 0.05, 0.2],
  leaf: [0.52, 0, 0.12, 0.1, "wood", 0.35, 0.1, 0.1],
  lit: [0.3, 0, 0, 0.3, "peel", 0, 0, 0],
};
const layers = ["peel", "brush", "weave", "pile", "hide", "wood", "smudge"];
export const finishes = Object.fromEntries(
  Object.keys(table).map((name, i) => [name, i]),
);
const columns = (from, to) =>
  Object.values(table)
    .map((row) =>
      row
        .slice(from, to)
        .map((v) => (typeof v === "string" ? layers.indexOf(v) : v)),
    )
    .map((v) => `vec4(${v.map((n) => n.toFixed(3)).join()})`)
    .join();

// Seven tiles of micro relief share one texture array: normal in RG, gloss in B, tint in A.
const N = 256;
function grain() {
  let seed = 1701;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
    tile = () => new Float32Array(N * N);
  // Smooth noise that repeats after `nx` by `ny` cells, added to a whole tile at once.
  function noise(out, weight, nx, ny) {
    const grid = Float32Array.from({ length: nx * ny }, rand),
      steps = (n) =>
        Array.from({ length: N }, (_, k) => {
          const p = (k * n) / N,
            i = Math.floor(p),
            f = p - i;
          return [i, (i + 1) % n, f * f * (3 - 2 * f)];
        }),
      across = steps(nx),
      down = steps(ny);
    let i = 0;
    for (const [y0, y1, g] of down)
      for (const [x0, x1, f] of across) {
        const a = grid[y0 * nx + x0],
          b = grid[y1 * nx + x0],
          top = a + (grid[y0 * nx + x1] - a) * f;
        out[i++] +=
          weight * (top + (b + (grid[y1 * nx + x1] - b) * f - top) * g);
      }
  }
  const stack = (nx, ny, n, fade = 0.5) => {
    const out = tile(),
      all = Array.from({ length: n }, (_, k) => fade ** k),
      sum = all.reduce((a, b) => a + b);
    all.forEach((w, k) => noise(out, w / sum, nx << k, ny << k));
    return out;
  };
  // Distance to the nearest of n * n scattered points gives the pebbles of a hide.
  function cells(n) {
    const px = Float32Array.from({ length: n * n }, rand),
      py = Float32Array.from({ length: n * n }, rand);
    return tile().map((_, at) => {
      const x = ((at % N) * n) / N,
        y = (Math.floor(at / N) * n) / N,
        i = Math.floor(x),
        j = Math.floor(y);
      let best = 9;
      for (let a = -1; a < 2; a++)
        for (let b = -1; b < 2; b++) {
          const k = ((j + b + n) % n) * n + ((i + a + n) % n),
            dx = i + a + px[k] - x,
            dy = j + b + py[k] - y;
          best = Math.min(best, dx * dx + dy * dy);
        }
      return Math.sqrt(best);
    });
  }
  const clouds = stack(4, 4, 5),
    fine = stack(32, 32, 3, 0.6),
    streak = stack(3, 128, 2, 0.7),
    drag = stack(2, 40, 3),
    pebble = cells(19),
    tuft = cells(46),
    lump = stack(6, 6, 4),
    fibre = stack(150, 5, 1),
    figure = stack(5, 2, 4),
    pore = stack(110, 9, 1);
  // Each recipe returns relief, gloss and tint, all centred on one half. `t` is the texel `i`
  // with rows and columns swapped.
  const recipes = {
    peel: (i, t) => [
      fine[i] * 0.7 + clouds[i] * 0.3,
      clouds[t] * 0.75 + (streak[t] > 0.83 ? 0.35 : 0.1),
      clouds[i],
    ],
    brush: (i) => [
      streak[i],
      drag[i] * 0.6 + streak[i] * 0.4,
      streak[i] * 0.6 + clouds[i] * 0.4,
    ],
    weave(i, t, u, v) {
      const n = 34,
        x = u * n,
        y = v * n,
        over = (Math.floor(x) + Math.floor(y)) % 2,
        sx = Math.sin((x % 1) * Math.PI),
        sy = Math.sin((y % 1) * Math.PI),
        h = over ? sx * (0.55 + 0.45 * sy) : sy * (0.55 + 0.45 * sx);
      return [h, 0.5, 0.28 + h * 0.36 + fine[i] * 0.2];
    },
    pile(i) {
      const h = 1 - Math.min(1, tuft[i] * 1.25);
      return [h, 0.5, h * 0.42 + fine[i] * 0.42 + lump[i] * 0.16];
    },
    hide(i) {
      const h = 1 - pebble[i] ** 2 * 1.1;
      return [h * 0.8 + fine[i] * 0.2, 0.75 - h * 0.4, 0.3 + h * 0.3];
    },
    wood(i, t, u) {
      const ring = (u * 9 + figure[i] * 4.4) % 1,
        late = ring ** 3 * (1 - ring) * 6;
      return [
        0.5 - late * 0.12 + (fibre[i] - 0.5) * 0.7,
        0.4 + late * 0.3,
        0.7 - late * 0.4 - (pore[i] > 0.8 ? 0.2 : 0) + (fibre[i] - 0.5) * 0.3,
      ];
    },
    smudge: (i, t) => [0.5, lump[i], lump[t] * 0.6 + drag[t] * 0.4],
  };
  const data = new Uint8Array(N * N * 4 * layers.length),
    relief = tile();
  layers.forEach((name, layer) => {
    const at = layer * N * N * 4,
      make = recipes[name];
    for (let y = 0, i = 0; y < N; y++)
      for (let x = 0; x < N; x++, i++) {
        const [h, gloss, tint] = make(i, x * N + y, x / N, y / N);
        relief[i] = h;
        data[at + i * 4 + 2] = T.MathUtils.clamp(gloss, 0, 1) * 255;
        data[at + i * 4 + 3] = T.MathUtils.clamp(tint, 0, 1) * 255;
      }
    for (let y = 0, i = 0; y < N; y++)
      for (let x = 0; x < N; x++, i++) {
        const row = y * N,
          dx = relief[row + ((x + 1) % N)] - relief[row + ((x + N - 1) % N)],
          dy =
            relief[((y + 1) % N) * N + x] - relief[((y + N - 1) % N) * N + x];
        data[at + i * 4] = T.MathUtils.clamp(128 - dx * 300, 0, 255);
        data[at + i * 4 + 1] = T.MathUtils.clamp(128 - dy * 300, 0, 255);
      }
  });
  const map = new T.DataArrayTexture(data, N, N, layers.length);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.magFilter = T.LinearFilter;
  map.anisotropy = 4;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  return map;
}

/** A 2D context to paint the picture of a texture with. */
export function easel(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas.getContext("2d", { willReadFrequently: true });
}
/**
 * The finished painting as a texture. The page keeps the pixels itself: browsers blank all canvases
 * when their graphics process restarts, and the texture has to be uploaded again just then.
 */
export function painting(g, anisotropy = 8) {
  const { width, height } = g.canvas,
    map = new T.Texture(g.getImageData(0, 0, width, height));
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = anisotropy;
  map.needsUpdate = true;
  return map;
} // Every material shares these. The stage moves the lights; nothing here is per object.
export const shared = {
  uGrain: { value: null },
  uLamps: { value: null },
  uKeyMap: { value: null },
  uKeyMatrix: { value: new T.Matrix4() },
  uKeyDir: { value: new T.Vector3(0, 1, 0) },
  uKeyColor: { value: new T.Color(0) },
  uSkyMap: { value: null },
  uSkyMatrix: { value: new T.Matrix4() },
  uSkyDir: { value: new T.Vector3(0, 1, 0) },
  uSkyColor: { value: new T.Color(0) },
  uFill: { value: new T.Color(0) },
  uFloor: { value: new T.Color(0) },
  // Shadow texel in metres, filter radius in texels, noise phase.
  uShade: { value: new T.Vector3(0.01, 2, 0) },
  // How much of the sky sample is a real average: 0 in motion, 1 while a still develops.
  uStill: { value: 0 },
  // Room lamps per part. A quick frame makes do with the nearest few and skips their highlights.
  uPace: { value: 8 },
};

const vertexHead = /* glsl */ `
  varying vec3 vWorld;
  #ifdef LAMPS
    attribute vec4 lampA;
    attribute vec4 lampB;
    flat varying vec4 vLampA;
    flat varying vec4 vLampB;
  #endif
  #ifdef KIT
    attribute vec3 edge;
    attribute vec4 finish;
    flat varying vec3 vFinish;
    varying vec3 vPart;
    varying vec3 vFace;
  #endif
`;
/** Camera layers. Whatever is drawn exists twice: in full and as a sketch for slow machines. */
export const CASTS = 1, // Parts that stop light. Decks and ceilings let it in.
  FRINGE = 2, // Hair casts through its own alpha.
  FINE = 3,
  PLAIN = 4,
  PLAIN_CASTS = 5;
// Chamfers are cut in metres after scaling, so a door and a switch get the same crisp edge.
const vertexCut = /* glsl */ `
  #include <begin_vertex>
  #ifdef KIT
    vec3 span = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
    float cut = min(finish.z, min(span.x, min(span.y, span.z)) * 0.42);
    transformed -= edge * cut / span;
    vPart = transformed * span;
    vFace = normal;
    vFinish = finish.xyw;
  #endif
`;
const vertexTail = /* glsl */ `
  #include <worldpos_vertex>
  #ifdef USE_INSTANCING
    vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
  #else
    vWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
  #endif
  #ifdef LAMPS
    vLampA = lampA;
    vLampB = lampB;
  #endif
`;
const fragmentHead = /* glsl */ `
  varying vec3 vWorld;
  uniform highp sampler2DArray uGrain;
  uniform highp sampler2D uLamps;
  uniform highp sampler2DShadow uKeyMap, uSkyMap;
  uniform mat4 uKeyMatrix, uSkyMatrix;
  uniform vec3 uKeyDir, uKeyColor, uSkyDir, uSkyColor, uFill, uFloor;
  uniform vec3 uShade;
  uniform float uStill;
  uniform int uPace;
  #ifdef LAMPS
    flat varying vec4 vLampA;
    flat varying vec4 vLampB;
  #endif
  #ifdef KIT
    flat varying vec3 vFinish;
    varying vec3 vPart;
    varying vec3 vFace;
  #endif
  const vec4 COAT[${Object.keys(table).length}] = vec4[](${columns(0, 4)});
  const vec4 GRAIN[${Object.keys(table).length}] = vec4[](${columns(4, 8)});
  // A frame that goes straight to the screen must be smooth by itself; a still averages many.
  #ifdef TONE_MAPPING
    const float TAPS = 8.0;
  #else
    const float TAPS = 3.0;
  #endif
  // Hull paint is a duller white than the walls: its panel lines must survive full sunlight.
  vec3 dull(vec3 c) { return pow(c, vec3(1.3)) * 0.74; }
  // Fuzz at grazing angles; how much of the room a surface mirrors.
  float gleam = 0.0, mirror = 1.0;

  float shade(highp sampler2DShadow map, mat4 to, vec3 p, vec3 n, float wide) {
    vec3 q = (to * vec4(p + n * uShade.x * 1.7, 1.0)).xyz;
    if (any(lessThan(q, vec3(0.0))) || any(greaterThan(q, vec3(1.0)))) return 1.0;
    float turn = uShade.z > 0.0 ? fract(52.9829189 * fract(dot(gl_FragCoord.xy + uShade.z * 5.588238, vec2(0.06711056, 0.00583715)))) * 6.2831853 : 0.0;
    float reach = wide * uShade.y / float(textureSize(map, 0).x) / sqrt(TAPS), sum = 0.0;
    // Written out: Direct3D compilers complain about lookups in loops.
    #define TAP(i) sum += texture(map, vec3(q.xy + reach * sqrt(i + 0.5) * vec2(cos(i * 2.3999632 + turn), sin(i * 2.3999632 + turn)), q.z));
    TAP(0.0) TAP(1.0) TAP(2.0)
    #ifdef TONE_MAPPING
      TAP(3.0) TAP(4.0) TAP(5.0) TAP(6.0) TAP(7.0)
    #endif
    return sum / TAPS;
  }
  // Relief from a height or normal tile without precomputed tangents.
  vec3 relief(vec3 n, vec2 st, vec2 slope) {
    vec3 a = dFdx(-vViewPosition), b = dFdy(-vViewPosition);
    vec2 u = dFdx(st), v = dFdy(st);
    vec3 bp = cross(b, n), ap = cross(n, a);
    vec3 t = bp * u.x + ap * v.x, s = bp * u.y + ap * v.y;
    float k = max(dot(t, t), dot(s, s));
    return k <= 0.0 ? n : normalize(n + (t * slope.x + s * slope.y) * inversesqrt(k));
  }
  vec3 rim(vec3 a, vec3 b) {
    float x = dot(a, b), y = abs(x);
    float v = (0.8543985 + (0.4965155 + 0.0145206 * y) * y) / (3.4175940 + (4.1616724 + y) * y);
    return cross(a, b) * (x > 0.0 ? v : 0.5 * inversesqrt(max(1.0 - x * x, 1e-7)) - v);
  }
`;
// Dominant-axis mapping in the part's own metres: the grain follows the part, not the world.
const fragmentSurface = /* glsl */ `
  #include <emissivemap_fragment>
  #if defined(KIT) || defined(FINISH)
  {
    #ifdef KIT
      int kind = int(vFinish.x + 0.5);
      vec3 p = vPart, f = vFace;
      float roll = fract(vFinish.z);
      bool barrel = vFinish.z >= 1.0;
      float lit = vFinish.y;
    #else
      int kind = FINISH;
      #ifdef HULL
        diffuseColor.rgb = dull(diffuseColor.rgb);
      #endif
      vec3 p = vWorld, f = inverseTransformDirection(normal, viewMatrix);
      float roll = 0.0, lit = 0.0;
      bool barrel = false;
    #endif
    vec4 coat = COAT[kind], grit = GRAIN[kind];
    vec3 q = abs(f);
    vec2 st = q.y > max(q.x, q.z) ? p.xz : barrel ? vec2(atan(p.x, p.z) * length(p.xz), p.y) : q.x > q.z ? p.zy : p.xy;
    vec4 g = texture(uGrain, vec3(st / coat.w + roll * vec2(7.31, 3.17), grit.x));
    vec4 w = texture(uGrain, vec3((vWorld.xy + vWorld.zx * vec2(0.83, 0.61)) / 2.3 + roll, ${layers.indexOf("smudge")}.0));
    diffuseColor.rgb *= 1.0 + (g.a - 0.5) * grit.y * 2.0;
    diffuseColor.rgb *= 1.0 + (w.a - 0.5) * 0.1 * grit.w;
    roughnessFactor = clamp(coat.x + (g.b - 0.5) * grit.z + (w.b - 0.5) * 0.2 * grit.w, 0.05, 1.0);
    metalnessFactor = coat.y;
    normal = relief(normal, st, (g.rg - 0.5) * 2.0 * coat.z);
    // Paint thins along handled edges.
    float worn = smoothstep(0.02, 0.34, 1.0 - max(q.x, max(q.y, q.z)));
    if (!barrel) diffuseColor.rgb *= 1.0 + worn * 0.16 * step(coat.x, 0.75);
    if (lit > 0.0) {
      totalEmissiveRadiance += diffuseColor.rgb * lit;
      diffuseColor.rgb *= 0.3;
    }
    if (coat.x > 0.88) gleam = 0.42;
  }
  #endif
`;
const fragmentLights = /* glsl */ `
  vec3 geometryPosition = -vViewPosition;
  vec3 geometryNormal = normal;
  vec3 geometryViewDir = isOrthographic ? vec3(0.0, 0.0, 1.0) : normalize(vViewPosition);
  vec3 geometryClearcoatNormal = vec3(0.0);
  #ifdef USE_CLEARCOAT
    geometryClearcoatNormal = clearcoatNormal;
  #endif
  vec3 N = inverseTransformDirection(normal, viewMatrix);
  vec3 G = inverseTransformDirection(nonPerturbedNormal, viewMatrix);
  vec3 eye = inverseTransformDirection(geometryViewDir, viewMatrix);
  IncidentLight directLight;
  directLight.visible = true;
  directLight.direction = normalize((viewMatrix * vec4(uKeyDir, 0.0)).xyz);
  directLight.color = uKeyColor * shade(uKeyMap, uKeyMatrix, vWorld, G, 1.0);
  #ifdef SKIN
    // Light bleeds a little past the terminator and comes back red.
    {
      float d = dot(N, uKeyDir);
      vec3 soft = saturate((vec3(d) + vec3(0.34, 0.13, 0.09)) / (1.0 + vec3(0.34, 0.13, 0.09)));
      reflectedLight.directDiffuse += (soft - saturate(d)) * uKeyColor * (uPace < 5 ? 0.6 : mix(0.35, 1.0, shade(uKeyMap, uKeyMatrix, vWorld + uKeyDir * 0.012, G, 2.5))) * BRDF_Lambert(material.diffuseColor);
    }
  #endif
  RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
  #ifdef HAIR
    // Two highlights across the strands: a pale one on the cuticle, a tinted one from inside.
    {
      vec3 h = normalize(uKeyDir + eye);
      float a = dot(normalize(strand + N * 0.09), h), b = dot(normalize(strand - N * 0.14), h);
      float glint = pow(sqrt(max(0.0, 1.0 - a * a)), 110.0) * 0.055 * bright;
      vec3 glow = pow(sqrt(max(0.0, 1.0 - b * b)), 26.0) * 0.3 * material.diffuseColor * bright;
      reflectedLight.directSpecular += directLight.color * saturate(dot(N, uKeyDir) * 0.8 + 0.25) * (glint + glow);
    }
  #endif

  // One direction of the sky at a time. Averaged over a still it becomes true ambient occlusion.
  float facing = dot(N, uSkyDir);
  float open = shade(uSkyMap, uSkyMatrix, vWorld, G, mix(3.0, 1.0, uStill));
  float wrap = 0.36 * (1.0 - uStill);
  reflectedLight.directDiffuse += saturate((facing + wrap) / (1.0 + wrap)) * open * uSkyColor * BRDF_Lambert(material.diffuseColor);
  float seen = mix(0.55, open, smoothstep(0.0, 0.3, facing));

  #ifdef LAMPS
    for (int i = 0; i < 8; i++) {
      float id = i < 4 ? vLampA[i] : vLampB[i - 4];
      if (id < 0.0 || i >= uPace) break;
      ivec2 at = ivec2(0, int(id));
      vec4 centre = texelFetch(uLamps, at, 0);
      vec3 u = texelFetch(uLamps, at + ivec2(1, 0), 0).xyz;
      vec3 v = texelFetch(uLamps, at + ivec2(2, 0), 0).xyz;
      vec3 power = texelFetch(uLamps, at + ivec2(3, 0), 0).rgb;
      vec3 d = centre.xyz - vWorld, axis = cross(u, v);
      float side = -dot(d, axis);
      if (side <= 0.0) {
        if (centre.w < 0.5) continue;
        v = -v;
        axis = -axis;
      }
      vec3 a = normalize(d - u - v), b = normalize(d + u - v), c = normalize(d + u + v), e = normalize(d - u + v);
      vec3 flux = -(rim(a, b) + rim(b, c) + rim(c, e) + rim(e, a));
      float l = length(flux), form = max((l * l + dot(flux, N)) / (l + 1.0), 0.0);
      #ifdef SKIN
        form = mix(form, max((l * l + dot(flux, N) * 0.72 + l * 0.28) / (l + 1.0), 0.0), 0.6);
      #endif
      reflectedLight.directDiffuse += power * form * seen * material.diffuseColor;
      if (uPace < 5) continue;
      // Highlight: aim at the point of the lamp nearest to the mirror direction.
      vec3 r = reflect(-eye, N);
      float t = dot(d, axis) / min(dot(r, axis), -1e-4);
      vec3 hit = r * max(t, 0.0) - d;
      vec3 aim = d + u * clamp(dot(hit, u) / dot(u, u), -1.0, 1.0) + v * clamp(dot(hit, v) / dot(v, v), -1.0, 1.0);
      vec3 L = normalize(aim);
      float nl = saturate(dot(N, L));
      if (nl > 0.0) {
        float alpha = pow2(material.roughness), spread = min(1.0, alpha + 0.35 * sqrt(l));
        reflectedLight.directSpecular += power * BRDF_GGX(L, eye, N, material) * nl * min(l * PI, 1.6) * pow2(alpha / spread) * seen;
      }
    }
  #endif
  #ifdef HULL
    // Bounce from the far side keeps the clad hull readable.
    reflectedLight.directDiffuse += (saturate(dot(N, vec3(0.667, 0.333, -0.667))) * vec3(0.55, 0.92, 1.1) + saturate(dot(N, vec3(0.514, -0.686, 0.514))) * vec3(0.5, 0.4, 0.32)) * BRDF_Lambert(material.diffuseColor);
  #endif
  vec3 iblIrradiance = vec3(0.0);
  vec3 irradiance = mix(uFloor, uFill, N.y * 0.5 + 0.5) * mix(0.42, 1.0, seen);
  irradiance *= 1.0 + gleam * pow2(1.0 - saturate(dot(N, eye)));
  #ifdef HULL
    // No warm decks below the ship, only space.
    irradiance *= vec3(0.84, 0.95, 1.08);
  #endif
  vec3 radiance = vec3(0.0);
  vec3 clearcoatRadiance = vec3(0.0);
`;
const fragmentMaps = /* glsl */ `
  #include <lights_fragment_maps>
  iblIrradiance = vec3(0.0);
  radiance *= mirror * mix(0.3, 1.0, seen);
  clearcoatRadiance *= mix(0.3, 1.0, seen);
`;
// The sketch: one shadow tap per light, two lamps, a painted sky instead of reflections.
const sketchVertexHead = /* glsl */ `
  varying vec3 vWorld;
  varying vec3 vFacing;
  #ifdef LAMPS
    attribute vec4 lampA;
    flat varying vec2 vLampA;
  #endif
  #ifdef KIT
    attribute vec3 edge;
    attribute vec4 finish;
    flat varying vec2 vFinish;
  #endif
`;
const sketchVertexCut = /* glsl */ `
  #include <begin_vertex>
  #ifdef KIT
    vec3 span = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
    transformed -= edge * min(finish.z, min(span.x, min(span.y, span.z)) * 0.42) / span;
    vFinish = finish.xy;
  #endif
  #ifdef LAMPS
    vLampA = lampA.xy;
  #endif
  vFacing = normal;
  #ifdef USE_INSTANCING
    mat3 turn_ = mat3(instanceMatrix);
    vFacing = turn_ * (vFacing / vec3(dot(turn_[0], turn_[0]), dot(turn_[1], turn_[1]), dot(turn_[2], turn_[2])));
    vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
  #else
    vWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
  #endif
  vFacing = mat3(modelMatrix) * vFacing;
`;
const sketchFragmentHead = /* glsl */ `
  varying vec3 vWorld;
  varying vec3 vFacing;
  uniform highp sampler2DArray uGrain;
  uniform highp sampler2D uLamps;
  uniform highp sampler2DShadow uKeyMap, uSkyMap;
  uniform mat4 uKeyMatrix, uSkyMatrix;
  uniform vec3 uKeyDir, uKeyColor, uSkyDir, uSkyColor, uFill, uFloor;
  uniform vec3 uShade;
  uniform float uStill;
  #ifdef LAMPS
    flat varying vec2 vLampA;
  #endif
  #ifdef KIT
    flat varying vec2 vFinish;
  #endif
  const vec4 COAT[${Object.keys(table).length}] = vec4[](${columns(0, 4)});
  float gleam = 0.0, mirror = 1.0;
  vec3 dull(vec3 c) { return pow(c, vec3(1.3)) * 0.74; }
  float shade(highp sampler2DShadow map, mat4 to, vec3 p, vec3 n) {
    vec3 q = (to * vec4(p + n * uShade.x * 1.7, 1.0)).xyz;
    return any(lessThan(q, vec3(0.0))) || any(greaterThan(q, vec3(1.0))) ? 1.0 : texture(map, q);
  }
  vec3 relief(vec3 n, vec2 st, vec2 slope) { return n; }
`;
const sketchLights = /* glsl */ `
  vec3 normal = normalize(gl_FrontFacing ? vFacing : -vFacing), totalEmissiveRadiance = vec3(0.0);
  float roughnessFactor = 0.5, metalnessFactor = 0.0, lit = 0.0;
  #ifdef KIT
    vec4 coat = COAT[int(vFinish.x + 0.5)];
    roughnessFactor = coat.x;
    metalnessFactor = coat.y;
    lit = vFinish.y;
  #elif defined(FINISH)
    roughnessFactor = COAT[FINISH].x;
    metalnessFactor = COAT[FINISH].y;
    #ifdef HULL
      diffuseColor.rgb = dull(diffuseColor.rgb);
    #endif
  #endif
  //SURFACE
  vec3 eye = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]), N = normal;
  // One tap cannot be soft: let some of the sky into every shadow.
  float open = 0.34 + 0.66 * shade(uSkyMap, uSkyMatrix, vWorld, N), sun = saturate(dot(N, uKeyDir));
  if (sun > 0.0) sun *= shade(uKeyMap, uKeyMatrix, vWorld, N);
  float facing = dot(N, uSkyDir), seen = mix(0.55, open, smoothstep(0.0, 0.3, facing));
  vec3 light = uKeyColor * sun + uSkyColor * saturate((facing + 0.36) / 1.36) * open;
  light += mix(uFloor, uFill, N.y * 0.5 + 0.5) * mix(0.42, 1.0, seen)
  #ifdef HULL
    * vec3(0.84, 0.95, 1.08)
  #endif
  ;
  #ifdef HULL
    light += saturate(dot(N, vec3(0.667, 0.333, -0.667))) * vec3(0.55, 0.92, 1.1) + saturate(dot(N, vec3(0.514, -0.686, 0.514))) * vec3(0.5, 0.4, 0.32);
  #endif
  light *= RECIPROCAL_PI;
  #ifdef LAMPS
    for (int i = 0; i < 2; i++) {
      float id = vLampA[i];
      if (id < 0.0) break;
      ivec2 at = ivec2(0, int(id));
      vec3 u = texelFetch(uLamps, at + ivec2(1, 0), 0).xyz, v = texelFetch(uLamps, at + ivec2(2, 0), 0).xyz;
      vec4 centre = texelFetch(uLamps, at, 0);
      vec3 d = centre.xyz - vWorld, axis = cross(u, v);
      float area = 4.0 * length(axis), near = dot(d, d);
      vec3 to = d * inversesqrt(near);
      float side = dot(-to, axis) * 4.0 / area;
      if (centre.w > 0.5) side = abs(side);
      // A tube is longer than it is far: soften the inverse square by its own size.
      light += texelFetch(uLamps, at + ivec2(3, 0), 0).rgb * seen * area * saturate(side) * saturate(dot(N, to) * 0.8 + 0.2) / (PI * near + area);
    }
  #endif
  vec3 bounce = reflect(-eye, N), tone = mix(vec3(0.04), diffuseColor.rgb, metalnessFactor);
  float smoothness = 1.0 - roughnessFactor;
  vec3 sheen = mix(vec3(0.07, 0.065, 0.06), vec3(0.62, 0.64, 0.66), smoothstep(-0.25, 0.85, bounce.y)) * mirror * seen * (0.35 + 0.65 * smoothness);
  sheen += uKeyColor * sun * pow(saturate(dot(bounce, uKeyDir)), 4.0 + 90.0 * smoothness * smoothness) * smoothness;
  vec3 outgoingLight = diffuseColor.rgb * (1.0 - metalnessFactor) * light * (lit > 0.0 ? 0.3 : 1.0) + tone * sheen + totalEmissiveRadiance + diffuseColor.rgb * lit;
`;
const swap = (code, pairs) =>
  pairs.reduce((s, [from, to]) => {
    if (!s.includes(from)) throw Error("Shader chunk moved: " + from);
    return s.replace(from, () => to);
  }, code);
function sketch(full, flags, extra) {
  const {
      map,
      side,
      transparent,
      opacity,
      depthWrite,
      vertexColors,
      alphaTest,
    } = full,
    material = new T.MeshBasicMaterial({
      map,
      side,
      transparent,
      opacity,
      depthWrite,
      vertexColors,
      alphaTest,
    });
  material.defines = { ...flags };
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared, extra.uniforms);
    shader.vertexShader = swap(shader.vertexShader, [
      [
        "#include <common>",
        "#include <common>\n" + sketchVertexHead + (extra.vertexHead ?? ""),
      ],
      ["#include <begin_vertex>", sketchVertexCut + (extra.vertex ?? "")],
    ]);
    shader.fragmentShader = swap(shader.fragmentShader, [
      [
        "#include <clipping_planes_pars_fragment>",
        "#include <clipping_planes_pars_fragment>\n" +
          sketchFragmentHead +
          (extra.fragmentHead ?? ""),
      ],
      [
        "vec3 outgoingLight = reflectedLight.indirectDiffuse;",
        sketchLights.replace("//SURFACE", () => extra.fragment ?? ""),
      ],
    ]);
  };
  const key = "sketch" + JSON.stringify([flags, extra.vertex, extra.fragment]);
  material.customProgramCacheKey = () => key;
  return material;
}
const sketches = new Map();
/**
 * The same object as a sketch: simple light and, if there is one, a simpler shape.
 * Everything that belongs to the instances is shared.
 */
export function twin(mesh, shape = mesh.userData.rough) {
  const { material, instanceMatrix, instanceColor, count } = mesh;
  let { geometry } = mesh;
  if (shape && shape !== geometry) {
    const full = geometry;
    geometry = new full.constructor();
    for (const [k, v] of Object.entries({
      ...full.attributes,
      ...shape.attributes,
    }))
      geometry.setAttribute(k, v);
    geometry.setIndex(shape.index);
  }
  if (!sketches.has(material))
    sketches.set(material, material.userData.sketch?.() ?? material);
  const simple = sketches.get(material),
    copy = instanceMatrix
      ? new T.InstancedMesh(geometry, simple, 0)
      : new T.Mesh(geometry, simple);
  if (instanceMatrix)
    Object.assign(copy, { instanceMatrix, instanceColor, count });
  copy.position.copy(mesh.position);
  copy.quaternion.copy(mesh.quaternion);
  copy.scale.copy(mesh.scale);
  copy.renderOrder = mesh.renderOrder;
  copy.name = mesh.name;
  copy.layers.set(PLAIN);
  if (mesh.layers.isEnabled(CASTS)) copy.layers.enable(PLAIN_CASTS);
  return copy;
}
/** Give everything below `root` its sketch. */
export function double(root) {
  const list = [];
  root.traverse((o) => o.isMesh && o.layers.isEnabled(0) && list.push(o));
  for (const o of list) {
    o.layers.disable(0);
    o.layers.enable(FINE);
    o.parent.add(twin(o));
  }
  return root;
}

/** Light a standard or physical material with the ship's own key, sky and room lamps. */
export function equip(material, flags = {}, extra = {}) {
  shared.uGrain.value ??= grain();
  material.defines = { ...material.defines, ...flags };
  material.userData.sketch = () => sketch(material, flags, extra);
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared, extra.uniforms);
    shader.vertexShader = swap(shader.vertexShader, [
      [
        "#include <common>",
        "#include <common>\n" + vertexHead + (extra.vertexHead ?? ""),
      ],
      ["#include <begin_vertex>", vertexCut + (extra.vertex ?? "")],
      ["#include <worldpos_vertex>", vertexTail],
    ]);
    shader.fragmentShader = swap(shader.fragmentShader, [
      [
        "#include <clipping_planes_pars_fragment>",
        "#include <clipping_planes_pars_fragment>\n" +
          fragmentHead +
          (extra.fragmentHead ?? ""),
      ],
      [
        "#include <emissivemap_fragment>",
        fragmentSurface + (extra.fragment ?? ""),
      ],
      ["#include <lights_fragment_begin>", fragmentLights],
      ["#include <lights_fragment_maps>", fragmentMaps],
    ]);
  };
  const key = JSON.stringify([flags, extra.vertex, extra.fragment]);
  material.customProgramCacheKey = () => key;
  return material;
}
