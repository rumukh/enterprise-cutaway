import * as T from "three";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";
import { CASTS, FINE, FRINGE, PLAIN, PLAIN_CASTS, shared } from "./surfaces.js";

// The page draws only on demand, so light can be gathered the slow way. While the camera moves,
// one frame uses two shadow maps and no more work than the machine can carry. Once it rests, a
// still develops: every sample moves the key light, looks at another part of the sky and nudges
// the camera by a fraction of a pixel.
const KEY = new T.Vector3(-0.42, 0.74, 0.62).normalize(),
  SKY = new T.Vector3(-0.06, 0.8, 0.6).normalize();
const far = 420,
  spread = 0.062;

// Soft boxes, a warm deck and a cool side wall: only ever seen as reflections.
function studio(renderer) {
  const set = new T.Scene(),
    box = new T.BoxGeometry();
  const lamp = (x, y, z, w, h, d, color, power) => {
    const m = new T.Mesh(
      box,
      new T.MeshBasicMaterial({
        color: new T.Color(color).multiplyScalar(power),
        side: T.DoubleSide,
      }),
    );
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    set.add(m);
  };
  lamp(0, 0, 0, 24, 14, 24, 0x59646f, 0.34);
  lamp(0, -6.6, 0, 23, 0.4, 23, 0x5b5148, 0.45);
  for (const [x, z, w, d] of [
    [-5, 1, 2.2, 13],
    [2, 0, 2.2, 13],
    [8, 2, 1.4, 11],
  ])
    lamp(x, 6.4, z, w, 0.2, d, 0xfff2dc, 7);
  lamp(-3, 2.5, 11.6, 7, 5, 0.2, 0xfff4e6, 2.6);
  lamp(11.7, 1, -2, 0.2, 4, 9, 0x9cc8ff, 1.6);
  lamp(-11.7, 0, -4, 0.2, 3, 6, 0xffb98a, 1.3);
  lamp(4, -1, -11.6, 9, 1, 0.2, 0xd8f0ff, 2);
  const maker = new T.PMREMGenerator(renderer);
  const map = maker.fromScene(set, 0.02, 0.1, 40, { size: 128 }).texture;
  maker.dispose();
  return map;
}
const pass = (uniforms, fragmentShader, more) =>
  new FullScreenQuad(
    new T.ShaderMaterial({
      uniforms: Object.fromEntries(
        Object.entries(uniforms).map(([k, value]) => [k, { value }]),
      ),
      vertexShader:
        "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
      fragmentShader: "varying vec2 vUv;\n" + fragmentShader,
      depthTest: false,
      depthWrite: false,
      blending: T.NoBlending,
      ...more,
    }),
  );

export function createStage(renderer, scene, camera, controls) {
  const gl = renderer.getContext(),
    info = gl.getExtension("WEBGL_debug_renderer_info"),
    name = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : "",
    software = /swiftshader|llvmpipe|software|basic render/i.test(name),
    handheld = matchMedia("(pointer: coarse)").matches,
    asked = Number(new URLSearchParams(location.search).get("samples")),
    samples = asked
      ? T.MathUtils.clamp(Math.round(asked), 1, 512)
      : software
        ? 24
        : handheld
          ? 28
          : 56,
    float = gl.getExtension("EXT_color_buffer_float"),
    canDevelop =
      samples > 0 &&
      (!!float || !!gl.getExtension("EXT_color_buffer_half_float"));
  // What lives in the graphics context itself and is lost with it.
  function furnish() {
    // Direct3D and Metal name the first corner of a triangle for flat values, OpenGL the last.
    // Ours are the same at every corner, so spare the driver the conversion.
    const corner = gl.getExtension("WEBGL_provoking_vertex");
    corner?.provokingVertexWEBGL(corner.FIRST_VERTEX_CONVENTION_WEBGL);
    scene.environment = studio(renderer);
  }
  furnish();
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  scene.environmentIntensity = 0.62;
  shared.uFill.value.setRGB(1.06, 1.14, 1.24);
  shared.uFloor.value.setRGB(0.74, 0.67, 0.62);
  const keyColor = new T.Color(1, 0.93, 0.83).multiplyScalar(2.15),
    skyColor = new T.Color(0.93, 0.97, 1).multiplyScalar(1.9);

  // What a moving frame may cost: room lamps, resolution and whether a sketch must do.
  // `spare` is the frame time in milliseconds that leaves room for the gear above.
  const gears = [
    { lamps: 8, scale: 1 },
    { lamps: 4, scale: 1, spare: 10 },
    { scale: 1, plain: true, spare: 7 },
    { scale: 0.75, plain: true, spare: 24 },
    { scale: 0.5, plain: true, spare: 24 },
  ];
  let gear = software ? 3 : handheld ? 1 : 0;

  // Two depth maps with hardware filtering share one focus. Motion and stills keep their own
  // pair, or every still would leave the next moving frame without shadows.
  const size = Math.min(
    software ? 1024 : handheld ? 1536 : 2048,
    renderer.capabilities.maxTextureSize,
  );
  const map = () => {
    const depth = new T.DepthTexture(size, size, T.UnsignedIntType);
    depth.compareFunction = T.LessEqualCompare;
    depth.minFilter = depth.magFilter = T.LinearFilter;
    return new T.WebGLRenderTarget(size, size, {
      depthTexture: depth,
      format: T.RedFormat,
      type: T.UnsignedByteType,
      minFilter: T.NearestFilter,
      magFilter: T.NearestFilter,
    });
  };
  const lantern = () => ({
      key: map(),
      sky: map(),
      keyTo: new T.Matrix4(),
      skyTo: new T.Matrix4(),
      at: new T.Vector3(1e9, 0, 0),
      radius: 1,
    }),
    moving = lantern(),
    resting = lantern(),
    sun = new T.OrthographicCamera(-1, 1, 1, -1, 1, far * 2),
    solid = new T.MeshDepthMaterial({ side: T.DoubleSide, colorWrite: false }),
    toTile = new T.Matrix4().set(
      0.5,
      0,
      0,
      0.5,
      0,
      0.5,
      0,
      0.5,
      0,
      0,
      0.5,
      0.5 - 0.0025 / far,
      0,
      0,
      0,
      1,
    );
  let fringe = null;
  function cast(target, dir, matrix, l) {
    const { at, radius } = l;
    sun.position.copy(at).addScaledVector(dir, far);
    sun.up.set(0, 1, 0);
    sun.lookAt(at);
    sun.left = sun.bottom = -radius;
    sun.right = sun.top = radius;
    sun.updateProjectionMatrix();
    sun.updateMatrixWorld();
    matrix
      .copy(toTile)
      .multiply(sun.projectionMatrix)
      .multiply(sun.matrixWorldInverse);
    const before = scene.overrideMaterial;
    renderer.setRenderTarget(target);
    scene.overrideMaterial = solid;
    // A still casts from the fine work, motion from whatever it shows.
    const rough = l === moving && gears[gear].plain;
    sun.layers.set(rough ? PLAIN_CASTS : CASTS);
    renderer.render(scene, sun);
    if (fringe && !rough) {
      renderer.autoClear = false;
      scene.overrideMaterial = fringe;
      sun.layers.set(FRINGE);
      renderer.render(scene, sun);
      renderer.autoClear = true;
    }
    scene.overrideMaterial = before;
    renderer.setRenderTarget(null);
  }
  const half = () => {
    const w = (camera.right - camera.left) / camera.zoom / 2,
      h = (camera.top - camera.bottom) / camera.zoom / 2;
    return Math.hypot(w, h);
  };
  let stale = true;
  function lightFrom(l, key, sky) {
    cast(l.key, key, l.keyTo, l);
    cast(l.sky, sky, l.skyTo, l);
  }
  function hang(l, key, sky) {
    shared.uKeyMap.value = l.key.depthTexture;
    shared.uSkyMap.value = l.sky.depthTexture;
    shared.uKeyMatrix.value.copy(l.keyTo);
    shared.uSkyMatrix.value.copy(l.skyTo);
    shared.uKeyDir.value.copy(key);
    shared.uSkyDir.value.copy(sky);
  }
  /** Shadows for motion reach beyond the frame, so that they are drawn once in a while. */
  function follow(at, radius) {
    if (
      stale ||
      moving.at.distanceTo(at) + radius > moving.radius ||
      radius < moving.radius * 0.45
    ) {
      moving.at.copy(at);
      moving.radius = radius * 1.3;
      stale = false;
      lightFrom(moving, KEY, SKY);
    }
    hang(moving, KEY, SKY);
  }
  shared.uKeyColor.value.copy(keyColor);

  // A thumbnail of depth tells where the visible surfaces really are.
  const thumb = new T.WebGLRenderTarget(40, 26),
    pixels = new Uint8Array(40 * 26 * 4),
    depth = new T.ShaderMaterial({
      side: T.DoubleSide,
      vertexShader:
        "#include <common>\nvoid main(){\n#include <begin_vertex>\n#include <project_vertex>\n}",
      fragmentShader:
        "void main(){ float z = gl_FragCoord.z * 255.0; gl_FragColor = vec4(floor(z) / 255.0, fract(z), 1.0, 1.0); }",
    });
  async function probe() {
    const before = scene.overrideMaterial;
    scene.overrideMaterial = depth;
    renderer.setRenderTarget(thumb);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    scene.overrideMaterial = before;
    await renderer.readRenderTargetPixelsAsync(thumb, 0, 0, 40, 26, pixels);
    const found = [];
    for (let i = 0; i < pixels.length; i += 4)
      if (pixels[i + 2]) found.push((pixels[i] + pixels[i + 1] / 255) / 255);
    const view = camera.getWorldDirection(new T.Vector3()),
      range = camera.far - camera.near,
      middle = new T.Vector3()
        .copy(controls.target)
        .sub(camera.position)
        .dot(view);
    if (found.length < 8) {
      resting.at.copy(controls.target);
      resting.radius = half() + 3;
      return;
    }
    // Keep to the surfaces around the subject: a hull far behind it needs no fine shadows.
    found.sort((a, b) => a - b);
    const typical = found[found.length >> 1],
      reach = Math.max(7, half()) / range,
      close = found.filter((z) => Math.abs(z - typical) < reach),
      near = close[Math.floor(close.length * 0.03)] * range + camera.near,
      deep = close[Math.floor(close.length * 0.97)] * range + camera.near;
    resting.at
      .copy(controls.target)
      .addScaledVector(view, (near + deep) / 2 - middle);
    resting.radius = Math.min(half() * 1.04 + (deep - near) * 0.42 + 0.35, 330);
  }

  let frame, sum, glow, timer, loop, count, started, view;
  const blank = null;
  const add = pass(
    { map: blank },
    "uniform sampler2D map; void main(){ gl_FragColor = min(texture2D(map, vUv), vec4(24.0)); }",
    {
      blending: T.CustomBlending,
      blendSrc: T.OneFactor,
      blendDst: T.OneFactor,
      blendEquation: T.AddEquation,
    },
  );
  const down = pass(
    { map: blank, px: new T.Vector2(), gain: 1, knee: 0 },
    /* glsl */ `
    uniform sampler2D map; uniform vec2 px; uniform float gain, knee;
    vec3 at(float x, float y) { vec4 s = texture2D(map, vUv + px * vec2(x, y)) * gain; vec3 c = s.rgb; return knee > 0.0 ? c * smoothstep(knee, knee * 3.5, max(c.r, max(c.g, c.b))) : c; }
    void main() {
      vec3 c = at(0.0, 0.0) * 0.125 + (at(-1.0, -1.0) + at(1.0, -1.0) + at(-1.0, 1.0) + at(1.0, 1.0)) * 0.125;
      c += (at(-2.0, 0.0) + at(2.0, 0.0) + at(0.0, -2.0) + at(0.0, 2.0)) * 0.0625 + (at(-2.0, -2.0) + at(2.0, -2.0) + at(-2.0, 2.0) + at(2.0, 2.0)) * 0.03125;
      gl_FragColor = vec4(c, 1.0);
    }`,
  );
  const print = pass(
    { map: blank, a: blank, b: blank, c: blank, gain: 1 },
    /* glsl */ `
    uniform sampler2D map, a, b, c; uniform float gain;
    vec3 soft(sampler2D t) {
      vec2 px = 1.0 / vec2(textureSize(t, 0)); vec3 s = texture2D(t, vUv).rgb * 4.0;
      for (int i = 0; i < 4; i++) { float x = i < 2 ? -1.0 : 1.0, y = i % 2 == 0 ? -1.0 : 1.0; s += texture2D(t, vUv + px * vec2(x, y)).rgb + (texture2D(t, vUv + px * (i < 2 ? vec2(y, 0.0) : vec2(0.0, y))).rgb) * 2.0; }
      return s / 16.0;
    }
    vec3 finish(vec3 light) {
      gl_FragColor = vec4(light, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      return gl_FragColor.rgb;
    }
    void main() {
      vec4 s = texture2D(map, vUv) * gain;
      vec3 halo = soft(a) * 0.05 + soft(b) * 0.034 + soft(c) * 0.026;
      float cover = clamp(s.a, 0.0, 1.0);
      vec3 inside = cover > 0.001 ? finish(s.rgb / cover + halo) : vec3(0.0);
      vec3 outside = cover < 0.999 ? finish(halo) : vec3(0.0);
      gl_FragColor = vec4(inside * cover + outside * (1.0 - cover), cover);
    }`,
  );
  const target = (w, h, type, depthBuffer) =>
    new T.WebGLRenderTarget(w, h, {
      type,
      depthBuffer,
      minFilter: T.LinearFilter,
      magFilter: T.LinearFilter,
      generateMipmaps: false,
    });
  // The largest picture this machine is asked to develop, in pixels.
  const canvasSize = new T.Vector2(),
    least = 6e5;
  let most = software ? 2.4e6 : handheld ? 3.2e6 : 9e6;
  const fullRatio = () => {
    renderer.getSize(canvasSize);
    const dpr = Math.min(devicePixelRatio || 1, 2);
    return Math.min(dpr, Math.sqrt(most / (canvasSize.x * canvasSize.y)));
  };
  function resolve(ratio) {
    if (Math.abs(renderer.getPixelRatio() - ratio) > 1e-3)
      renderer.setPixelRatio(ratio);
  }
  function plates() {
    const k = fullRatio(),
      s = new T.Vector2(
        Math.floor(canvasSize.x * k),
        Math.floor(canvasSize.y * k),
      );
    if (frame && frame.width === s.x && frame.height === s.y) return;
    drop();
    frame = target(s.x, s.y, T.HalfFloatType, true);
    // Full floats need an extension for blending; half floats are ample below 100 samples.
    sum = target(
      s.x,
      s.y,
      float && gl.getExtension("EXT_float_blend") && !handheld
        ? T.FloatType
        : T.HalfFloatType,
      false,
    );
    sum.texture.minFilter = sum.texture.magFilter = T.NearestFilter;
    glow = [4, 12, 36].map((k) =>
      target(
        Math.max(2, Math.ceil(s.x / k)),
        Math.max(2, Math.ceil(s.y / k)),
        T.HalfFloatType,
        false,
      ),
    );
  }
  function drop() {
    for (const t of [frame, sum, ...(glow ?? [])]) t?.dispose();
    frame = sum = glow = undefined;
  }
  function present() {
    const share = 1 / count;
    let from = sum,
      gain = share;
    glow.forEach((to, i) => {
      const u = down.material.uniforms;
      u.map.value = from.texture;
      u.px.value.set(1 / to.width / 1.7, 1 / to.height / 1.7);
      u.gain.value = gain;
      u.knee.value = i ? 0 : 0.9;
      renderer.setRenderTarget(to);
      down.render(renderer);
      from = to;
      gain = 1;
    });
    const u = print.material.uniforms;
    u.map.value = sum.texture;
    [u.a.value, u.b.value, u.c.value] = glow.map((g) => g.texture);
    u.gain.value = share;
    renderer.setRenderTarget(null);
    resolve(fullRatio());
    print.render(renderer);
  }
  // Low-discrepancy points: any prefix of the sequence is already well spread.
  const spot = (i) => [
    (0.5 + i * 0.7548776662466927) % 1,
    (0.5 + i * 0.5698402909980532) % 1,
  ];
  const side = new T.Vector3().crossVectors(KEY, SKY).normalize(),
    rise = new T.Vector3().crossVectors(side, KEY),
    key = new T.Vector3(),
    sky = new T.Vector3();
  function expose() {
    const [a, b] = spot(count),
      [c, d] = spot(count + 211),
      turn = a * Math.PI * 2,
      r = Math.sqrt(b) * spread;
    key
      .copy(KEY)
      .addScaledVector(side, Math.cos(turn) * r)
      .addScaledVector(rise, Math.sin(turn) * r)
      .normalize();
    // A point on a unit sphere resting on the origin is a cosine-weighted direction.
    const z = 1 - 2 * c,
      flat = Math.sqrt(1 - z * z),
      phi = d * Math.PI * 2;
    sky
      .set(flat * Math.cos(phi), flat * Math.sin(phi), z)
      .addScaledVector(SKY, 1.02)
      .normalize();
    lightFrom(resting, key, sky);
    hang(resting, key, sky);
    look(true);
    shared.uStill.value = 1;
    shared.uPace.value = 8;
    shared.uSkyColor.value.copy(skyColor);
    shared.uShade.value.set((resting.radius * 2) / size, 1.5, count + 1);
    const [e, f] = spot(count + 37),
      px = view.fullWidth / frame.width;
    camera.setViewOffset(
      view.fullWidth,
      view.fullHeight,
      view.offsetX + (e - 0.5) * 1.15 * px,
      view.offsetY + (f - 0.5) * 1.15 * px,
      view.width,
      view.height,
    );
    renderer.setRenderTarget(frame);
    renderer.render(scene, camera);
    renderer.autoClear = false;
    renderer.setRenderTarget(sum);
    if (!count) renderer.clear();
    add.material.uniforms.map.value = frame.texture;
    add.render(renderer);
    renderer.setRenderTarget(null);
    renderer.autoClear = true;
    count++;
    restoreView();
  }
  function restoreView() {
    if (!view) return;
    camera.setViewOffset(
      view.fullWidth,
      view.fullHeight,
      view.offsetX,
      view.offsetY,
      view.width,
      view.height,
    );
  }
  const mark = (state) => (document.documentElement.dataset.still = state);
  /** Fine work or its plain twin. */
  function look(fine) {
    camera.layers.set(fine ? FINE : PLAIN);
  }
  // Stills need their own shader programs. They are compiled behind the scenes, once each.
  const ready = new Map();
  let brewing = null,
    brewed = -1;
  function brew(still) {
    if (gl.isContextLost()) return;
    const layer = still || !gears[gear].plain ? FINE : PLAIN,
      tag = still ? 1 : 2,
      list = [];
    scene.traverse((o) => {
      const had = ready.get(o.material) ?? 0;
      if (!o.isMesh || had & tag || !o.layers.isEnabled(layer)) return;
      ready.set(o.material, had | tag);
      list.push(o);
    });
    if (!list.length) return;
    renderer.setRenderTarget(still ? thumb : null);
    const done = renderer.compileAsync(
      { traverse: (fn) => list.forEach(fn), traverseVisible() {} },
      camera,
      scene,
    );
    renderer.setRenderTarget(null);
    const all = (brewing = Promise.all([brewing, done]).then(() => {
      if (brewing === all) brewing = null;
    }));
  }
  let turn = 0;
  async function develop() {
    brew(true);
    const mine = ++turn;
    if (brewing) await brewing;
    if (mine !== turn) return;
    look(true);
    try {
      await probe();
    } catch (error) {
      // The context went away meanwhile. A new picture starts when it is back.
      if (mine === turn && !gl.isContextLost()) throw error;
    }
    if (mine !== turn) return;
    plates();
    view = { ...camera.view };
    count = 0;
    started = performance.now();
    const step = () => {
      expose();
      const slow = !asked && performance.now() - started > 9000,
        done = count >= samples || (slow && count >= 12);
      // Early prints are grainy, but a slow machine should not keep anybody waiting.
      if (done || count % 4 === 0 || (software && count === 2)) present();
      if (done) return mark("ready");
      // One sample at a time: whatever is queued up would delay the next move of the camera.
      const mine = ++turn;
      finished((ms) => {
        if (mine !== turn) return;
        if (!asked && count === 2 && ms > 700)
          most = Math.max(least, most * 0.7);
        loop = requestAnimationFrame(step);
      });
    };
    loop = requestAnimationFrame(step);
  }
  let era = 0;
  /** Calls back with the time the machine really needed for everything drawn so far. */
  function finished(tell) {
    const from = performance.now(),
      mine = era,
      fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      // A fence from a lost context is never passed.
      if (mine !== era || gl.isContextLost()) return;
      if (gl.getSyncParameter(fence, gl.SYNC_STATUS) !== gl.SIGNALED)
        return setTimeout(poll, 3);
      gl.deleteSync(fence);
      tell(performance.now() - from);
    };
    setTimeout(poll, 1);
  }
  let timing = false,
    late = 0,
    early = 0,
    programs = 0;
  function clock() {
    const known = renderer.info.programs.length;
    if (timing || known !== programs) {
      programs = known;
      return;
    }
    timing = true;
    finished((ms) => {
      timing = false;
      late = ms > 52 ? late + (ms > 130 ? 2 : 1) : 0;
      early = ms < gears[gear].spare ? early + 1 : 0;
      if (late > 3 && gear < gears.length - 1) (gear++, (late = 0));
      if (early > 40) (gear--, (early = 0));
    });
  }
  function rest() {
    turn++;
    clearTimeout(timer);
    cancelAnimationFrame(loop);
    mark("developing");
  }
  return {
    set fringe(material) {
      fringe = material;
    },
    touch() {
      stale = true;
    },
    pause: rest,
    /** The browser took the graphics context away and has returned it, empty. */
    renew() {
      era++;
      frame = sum = glow = undefined;
      ready.clear();
      brewing = null;
      brewed = -1;
      timing = false;
      stale = true;
      furnish();
    },
    /** Something new is about to appear: compile what it needs. */
    prepare() {
      brew(false);
      brew(true);
    },
    /** One moving frame. A still follows unless somebody is on the way into the picture. */
    draw(waiting) {
      rest();
      if (gl.isContextLost()) return;
      const { lamps = 0, scale, plain } = gears[gear];
      // Start every compiler at once instead of one after another as the frame needs them.
      if (stale || gear !== brewed) brew(false);
      brewed = gear;
      look(!plain);
      follow(controls.target, half() + 3);
      shared.uStill.value = 0;
      shared.uPace.value = lamps;
      shared.uSkyColor.value.copy(skyColor).multiplyScalar(0.7);
      shared.uShade.value.set((moving.radius * 2) / size, 2.4, 0);
      resolve(fullRatio() * scale);
      renderer.setRenderTarget(null);
      renderer.render(scene, camera);
      clock();
      if (waiting) return;
      if (canDevelop) timer = setTimeout(develop, software ? 320 : 140);
      else mark("ready");
    },
  };
}
