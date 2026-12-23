import * as T from "three";
import { Kit, V, assemble, district } from "./kit.js";
import { dress, figure, looks, rehearse, samples } from "./crew.js";
import { prints } from "./displays.js";
import { double, shared } from "./surfaces.js";

// All positions passed to this builder are local to a set, including seats and hands.
// A distant view keeps the same silhouettes; real figures are dressed on first visit.
export class Interior extends Kit {
  views = new Map();
  actors = [];
  labels = [];
  crowd = [];
  lamps = [];
  mark(id, point, dir, width) {
    this.views.set(id, {
      xyz: V(...point)
        .applyMatrix4(this.frame)
        .toArray(),
      dir: V(...dir)
        .transformDirection(this.frame)
        .toArray(),
      width,
    });
  }
  print(name, x, y, z, width, height, turn = 0) {
    this.at(x, y, z, turn, () => {
      this.labels.push({
        name,
        m: this.frame.clone().scale(V(width, height, 1)),
        lamps: null,
      });
    });
  }
  /** A rectangle that lights its own room. `aim` is the side it shines from. */
  lamp(x, y, z, w, h, color, power, aim = [0, -1, 0]) {
    const n = V(...aim).normalize(),
      u = Math.abs(n.x) > 0.9 ? V(0, 0, 1) : V(1, 0, 0);
    u.addScaledVector(n, -u.dot(n)).normalize();
    const v = V().crossVectors(n, u),
      turn = new T.Matrix3().setFromMatrix4(this.frame);
    this.lamps.push({
      at: V(x, y, z).applyMatrix4(this.frame),
      u: u.multiplyScalar(w / 2).applyMatrix3(turn),
      v: v.multiplyScalar(h / 2).applyMatrix3(turn),
      aim: n.applyMatrix3(turn).normalize(),
      area: w * h,
      power: new T.Color(color).multiplyScalar(power),
      glare: power,
    });
  }
  /** Anything luminous and large enough also throws light: a strip, a tube, a table top. */
  glow(x, y, z, w, h, d, color, shape = "slab", turn = 0, lit = 0) {
    const thin = Math.min(w, h, d),
      area = (w * h * d) / thin,
      lamp = area > 0.045 && thin < 0.2 && shape === "slab",
      part = super.glow(
        x,
        y,
        z,
        w,
        h,
        d,
        color,
        shape,
        turn,
        lit || (lamp ? 4.4 : 1.5),
      );
    if (!lamp) return part;
    part.casts = false;
    this.at(x, y, z, turn, () => {
      const power = (lit || 4.4) * 2.2;
      if (thin === h)
        this.lamp(0, 0, 0, w, d, color, power, [0, y > 1.25 ? -1 : 1, 0]);
      else if (thin === d) this.lamp(0, 0, 0, w, h, color, power, [0, 0, 1]);
      else this.lamp(0, 0, 0, d, h, color, power, [x > 0 ? -1 : 1, 0, 0]);
    });
    return part;
  }
  /** Build one set. Its lamps light its own parts and nobody else's. */
  room(fn) {
    const from = [
      this.lamps.length,
      this.parts.length,
      this.labels.length,
      this.actors.length,
      this.crowd.length,
    ];
    fn();
    const lamps = this.lamps.slice(from[0]).map((l, i) => [from[0] + i, l]),
      at = V(),
      near = V();
    // Rank by the light that reaches the closest side of the part and skip the glimmers.
    const pick = (p, reach) => {
      const list = lamps
        .map(([id, l]) => {
          near.copy(l.at).sub(p);
          const d = Math.max(0.05, near.length() - reach),
            front = Math.max(0.1, -near.normalize().dot(l.aim));
          return [id, (l.glare * l.area * front) / (d * d + l.area)];
        })
        .sort((a, b) => b[1] - a[1]);
      return list
        .slice(0, 8)
        .filter(([, k]) => k > 0.012 && k > list[0][1] * 0.03)
        .map(([id]) => id);
    };
    for (const p of [
      ...this.parts.slice(from[1]),
      ...this.crowd.slice(from[4]),
    ])
      p.lamps = pick(at.setFromMatrixPosition(p.m), p.size * 0.4);
    for (const l of this.labels.slice(from[2]))
      l.lamps = pick(at.setFromMatrixPosition(l.m), 0.3);
    for (const a of this.actors.slice(from[3]))
      a.lamps = pick(at.set(0, 1.2, 0).applyMatrix4(a.matrix), 0.3);
  }
  person(x, y, z, wear, turn = 0, options = {}) {
    const id = options.id ?? (this.actors.length * 7 + 3) % looks.length;
    this.at(x, y, z, turn, () => {
      const who = { ...options, id, wear };
      this.actors.push({ matrix: this.frame.clone(), options: who });
      const kit = new Kit();
      kit.frame = this.frame;
      figure(kit, who);
      this.crowd.push(...kit.parts);
    });
  }
  #lampSheet() {
    const n = Math.max(1, this.lamps.length),
      data = new Float32Array(n * 16);
    this.lamps.forEach(({ at, u, v, power }, i) => {
      at.toArray(data, i * 16);
      u.toArray(data, i * 16 + 4);
      v.toArray(data, i * 16 + 8);
      power.toArray(data, i * 16 + 12);
    });
    const sheet = new T.DataTexture(data, 4, n, T.RGBAFormat, T.FloatType);
    sheet.needsUpdate = true;
    shared.uLamps.value = sheet;
  }
  assemble() {
    this.#lampSheet();
    const root = new T.Group(),
      p = V(),
      near = district(this.parts, [12, 9, 12]),
      // Skip switches, rails, hoses and small items at whole-ship scale.
      far = assemble(
        [
          ...this.parts.filter(
            (p) =>
              p.size >= 0.19 &&
              p.side === "solid" &&
              p.shape !== "panel" &&
              p.shape !== "pad",
          ),
          ...this.crowd,
        ],
        true,
      );
    root.add(far, near);
    if (this.labels.length) root.add(prints(this.labels));
    double(root);
    // Block figures stand in at middle distance until their owners are dressed.
    const doubles = assemble(this.crowd, true),
      people = new T.Group();
    near.add(doubles, people);
    const crew = this.actors.map((a) => {
      const at = V(0, 0.95, 0).applyMatrix4(a.matrix);
      return { ...a, at, ball: new T.Sphere(at, 1.15), detail: 0, body: null };
    });
    root.userData.crew = crew.length;
    root.userData.surfaces = this.labels.length;
    root.name = "Occupied decks";
    const frustum = new T.Frustum(),
      view = new T.Matrix4();
    let pictures = null,
      queue = [],
      job = null,
      rehearsal = null;
    const undress = (a) => {
      people.remove(a.body);
      a.body.traverse((o) => {
        o.geometry?.dispose();
        o.dispose?.();
      });
      a.body = null;
      a.detail = 0;
    };
    return {
      root,
      /** The wardrobe has arrived: real people can come on duty. */
      recruit(maps) {
        pictures = maps;
        rehearsal = rehearse();
        people.add(samples(maps));
      },
      get waiting() {
        return queue.length + (job ? 1 : 0);
      },
      /** Prepare for a visit while nothing else happens. False when there is nothing left to do. */
      idle() {
        return !!rehearsal && !rehearsal.next().done;
      },
      /** True when something came into view or left it and shadows must follow. */
      update(pixels, camera) {
        const close = pixels >= 19;
        let changed = near.visible !== close || far.visible === close;
        near.visible = close;
        far.visible = !close;
        queue = [];
        if (!close || !pictures) {
          job = null;
          doubles.visible = pixels < 60 || !pictures;
          return changed;
        }
        camera.updateMatrixWorld();
        frustum.setFromProjectionMatrix(
          view.multiplyMatrices(
            camera.projectionMatrix,
            camera.matrixWorldInverse,
          ),
        );
        const want = pixels > 430 ? 2 : 1,
          seen = crew.filter((a) => frustum.intersectsSphere(a.ball));
        for (const a of seen) {
          p.copy(a.at).project(camera);
          a.far = Math.hypot(p.x, p.y);
          a.want = want;
        }
        // Somebody half dressed goes first, unless nobody waits for that any more.
        if (job && !(seen.includes(job.a) && job.want === want)) job = null;
        queue = seen
          .filter((a) => a.detail < want && a !== job?.a)
          .sort((a, b) => a.far - b.far);
        const cast = pixels < 60 && this.waiting > 0;
        changed ||= doubles.visible !== cast;
        doubles.visible = cast;
        people.visible = !cast;
        // Keep a full watch on duty, not the whole ship's company.
        const spare = crew.filter((a) => a.body && !seen.includes(a));
        while (spare.length > 24) undress(spare.shift());
        return changed;
      },
      /** Dress people for a few milliseconds. True when the picture has changed. */
      work(budget) {
        const from = performance.now();
        let done = false;
        while (this.waiting && performance.now() - from < budget) {
          if (!job) {
            const a = queue.shift();
            job = {
              a,
              want: a.want,
              steps: dress(a.matrix, a.options, a.lamps, pictures, a.want),
            };
          }
          const { a, want, steps } = job,
            next = steps.next();
          if (!next.done) continue;
          job = null;
          if (a.body) undress(a);
          a.body = next.value;
          a.detail = want;
          people.add(a.body);
          done = true;
        }
        if (!this.waiting && doubles.visible) {
          doubles.visible = false;
          people.visible = done = true;
        }
        return done && people.visible;
      },
    };
  }
}
