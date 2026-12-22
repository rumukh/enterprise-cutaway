import * as T from "three";
import { Kit, V } from "./kit.js";
import { person, poses, wardrobe, looks, hairs, skins } from "./crew.js";
import { prints } from "./displays.js";

// All positions passed to this builder are local to a set, including seats and hands.
// A distant view keeps the same silhouettes; detailed figures are made on first visit.
export class Interior extends Kit {
  views = new Map();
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
  actors = [];
  labels = [];
  shadows = [];
  distant = new Kit();
  print(name, x, y, z, width, height, turn = 0) {
    this.at(x, y, z, turn, () => {
      this.labels.push([name, this.frame.clone().scale(V(width, height, 1))]);
    });
  }
  shadow(x, y, z, w, d) {
    this.at(x, y + 0.003, z, [-Math.PI / 2, 0, 0], () => {
      this.shadows.push(["", this.frame.clone().scale(V(w, d, 1))]);
    });
  }
  put(shape, c, x, y, z, w, h, d, turn = 0, finish = "matte") {
    super.put(shape, c, x, y, z, w, h, d, turn, finish);
    // Skip switches, rails, hoses and small items at whole-ship scale.
    if (
      Math.max(w, h, d) < 0.145 ||
      shape === "panel" ||
      shape === "leaf" ||
      finish === "glass"
    )
      return;
    this.distant.frame = this.frame;
    this.distant.put(
      shape === "box" ? "slab" : shape === "ball" ? "dot" : shape,
      c,
      x,
      y,
      z,
      w,
      h,
      d,
      turn,
      finish === "metal" ? "matte" : finish,
    );
  }
  person(x, y, z, wear, turn = 0, options = {}) {
    const id = options.id ?? (this.actors.length * 7 + 3) % looks.length;
    const who = { ...looks[id % looks.length], ...options },
      pose = { ...poses[who.pose ?? "stand"], ...who };
    const { top, legs, boot } = wardrobe[wear];
    this.at(x, y, z, turn, () => {
      const matrix = this.frame.clone();
      this.actors.push({ matrix, options: { ...options, id, wear } });
      if (!options.noShadow) {
        this.shadow(0, 0, pose.seat ? 0.31 : 0, 0.95, pose.seat ? 1.33 : 1.05);
        for (const [a, b, c] of pose.feet)
          if (b < 0.02) this.shadow(a, 0, c + 0.05, 0.24, 0.43);
      }
      const k = this.distant,
        scale = who.size ?? 1,
        hip = pose.seat !== undefined ? pose.seat + 0.085 : pose.hip * scale;
      k.frame = matrix;
      k.at(0, hip, 0, [pose.lean ?? 0, pose.twist ?? 0, 0], () => {
        k.slab(0, 0.24, 0, 0.32, 0.53, 0.215, top);
        k.put("dot", skins[who.skin], 0, 0.672, 0.01, 0.098, 0.13, 0.112);
        k.put("dot", hairs[who.tone], 0, 0.736, -0.011, 0.102, 0.095, 0.12);
      });
      for (let i = 0; i < 2; i++) {
        const s = i ? 1 : -1,
          foot = pose.feet[i],
          toe = pose.toes?.[i] || 0;
        const knee = [s * 0.095, (hip + 0.09) * 0.5, foot[2] * 0.5 + 0.05];
        if (pose.seat !== undefined) {
          knee[2] = 0.408;
          knee[1] = 0.5;
        }
        if (pose.pose === "kneel") {
          knee[1] = s > 0 ? 0.08 : 0.48;
          knee[2] = s > 0 ? 0 : 0.402;
        }
        k.bar([s * 0.08, hip, 0], knee, 0.144, legs, "slab");
        k.bar(knee, [foot[0], foot[1] + 0.085, foot[2]], 0.112, legs, "slab");
        k.slab(
          foot[0],
          foot[1] + 0.055,
          foot[2] + 0.041,
          0.105,
          0.108,
          0.21,
          boot,
          [toe, 0, 0],
        );
        const [a, b, c] = pose.hands[i],
          shoulder = [s * 0.18, hip + 0.434, 0.39 * (pose.lean ?? 0)],
          elbow = [s * 0.21, hip + 0.17, c * 0.38];
        k.bar(shoulder, elbow, 0.106, top, "slab");
        k.bar(elbow, [a, b, c], 0.092, top, "slab");
      }
    });
  }
  assemble() {
    const root = new T.Group(),
      near = new T.Group(),
      far = this.distant.build();
    root.add(far, near);
    if (this.labels.length) root.add(prints(this.labels));
    if (this.shadows.length) root.add(prints(this.shadows, true));
    const cells = new Map(),
      p = V();
    function cell(m) {
      p.setFromMatrixPosition(m);
      const key = [
        Math.floor(p.x / 12),
        Math.floor((p.y + 1) / 9),
        Math.floor(p.z / 12),
      ].join();
      if (!cells.has(key))
        cells.set(key, { kit: new Kit(), actors: [], bounds: new T.Box3() });
      return cells.get(key);
    }
    for (const [key, list] of this.parts)
      for (const data of list) {
        const { kit } = cell(data[0]);
        if (!kit.parts.has(key)) kit.parts.set(key, []);
        kit.parts.get(key).push(data);
      }
    for (const a of this.actors) {
      const c = cell(a.matrix);
      c.actors.push(a);
      c.bounds.expandByPoint(p);
    }
    const waiting = [];
    for (const c of cells.values()) {
      near.add(c.kit.build());
      if (c.actors.length) {
        c.bounds.expandByScalar(2);
        waiting.push({ bounds: c.bounds, actors: c.actors });
      }
    }
    root.userData.crew = this.actors.length;
    root.userData.surfaces = this.labels.length;
    root.name = "Occupied decks";
    const frustum = new T.Frustum(),
      view = new T.Matrix4();
    return {
      root,
      update(pixels, camera) {
        const close = pixels >= 19;
        near.visible = close;
        far.visible = !close;
        if (!close || !waiting.length) return;
        camera.updateMatrixWorld();
        frustum.setFromProjectionMatrix(
          view.multiplyMatrices(
            camera.projectionMatrix,
            camera.matrixWorldInverse,
          ),
        );
        for (let i = waiting.length - 1; i >= 0; i--) {
          const c = waiting[i];
          if (!frustum.intersectsBox(c.bounds)) continue;
          const kit = new Kit();
          for (const { matrix, options } of c.actors) {
            kit.frame = matrix;
            person(kit, 0, 0, 0, 0, options);
          }
          near.add(kit.build());
          waiting.splice(i, 1);
        }
      },
    };
  }
}
