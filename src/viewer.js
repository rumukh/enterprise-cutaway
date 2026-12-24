import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { buildShip } from "./ship.js";
import { createStage } from "./stage.js";
import { createTour } from "./tour.js";
import { enlist } from "./assets.js";
const $ = (id) => document.getElementById(id),
  V = (...a) => new T.Vector3(...a);
const stops = [
  {
    anchor: "bridge",
    xyz: [-81.7, 30.68, -0.22],
    width: 12.75,
    dir: [-0.275, 0.205, 1],
    pin: "rev",
    en: {
      name: "Bridge",
      desc: "The captain’s chair sits at the center, with the helm and navigation consoles ahead and a curved bank of workstations along the outer wall. A lift opens behind the chair.",
    },
    ru: {
      name: "Мостик",
      desc: "Кресло капитана в центре, две консоли рулевых впереди и дуга рабочих станций у внешней стены. За креслом открываются двери лифта.",
    },
  },
  {
    anchor: "decks",
    xyz: [-78, 14, 0],
    width: 123,
    dir: [-0.18, 0.19, 1],
    pin: null,
    en: {
      name: "Saucer decks",
      desc: "Two lifts climb through the middle, with crew on the move between decks. Just two decks fit at the rim of the saucer, but there’s room for more toward the center.",
    },
    ru: {
      name: "Палубы",
      desc: "Через середину диска поднимаются два лифта, экипаж в пути между палубами. У обода остаётся всего пара уровней, ближе к центру их становится больше.",
    },
  },
  {
    anchor: "neck",
    xyz: [-31, -3, 2],
    width: 52,
    dir: [-0.29, 0.12, 1],
    pin: null,
    en: {
      name: "Neck",
      desc: "The sloping neck connects the saucer to the engineering hull. Passageways run behind the red support beams.",
    },
    ru: {
      name: "Переход",
      desc: "Наклонная шея соединяет жилую часть с инженерным корпусом. За красными рамами видны проходы между секциями.",
    },
  },
  {
    anchor: "deflector",
    xyz: [-59, -31, 0],
    width: 48,
    dir: [-0.76, 0.19, 1],
    pin: "down rev",
    en: {
      name: "Deflector",
      desc: "The copper dish faces forward on the engineering hull. Behind the antenna, concentric rings surround the main conduit.",
    },
    ru: {
      name: "Дефлектор",
      desc: "Медная чаша на носу инженерного корпуса. За антенной видны вложенные кольца и начало продольной магистрали.",
    },
  },
  {
    anchor: "engineering",
    xyz: [-12, -25.2, 0],
    width: 32.6,
    dir: [-0.11, 0.16, 1],
    pin: null,
    en: {
      name: "Main engineering",
      desc: "A two-level gallery overlooks rows of power units above the pipes that run the length of the engineering hull.",
    },
    ru: {
      name: "Машинное отделение",
      desc: "Над продольными трубопроводами расположена двухъярусная галерея с рядами силовых установок.",
    },
  },
  {
    anchor: "hangar",
    xyz: [41, -29, 0],
    width: 44,
    dir: [0.18, 0.24, 1],
    pin: "down",
    en: {
      name: "Shuttle bay",
      desc: "Shuttlecraft 7 rests on a circular platform. A lift beneath it leads down to the maintenance deck.",
    },
    ru: {
      name: "Ангар",
      desc: "Шаттл № 7 стоит на круглой платформе. Под ней — подъёмник и нижняя площадка обслуживания.",
    },
  },
  {
    anchor: "warp",
    xyz: [67, 31, 46],
    width: 161,
    dir: [-0.12, 0.18, 1],
    pin: "",
    en: {
      name: "Warp nacelle",
      desc: "A Bussard collector sits at the front of the nacelle. Equipment modules and a series of ring-shaped warp coils extend aft.",
    },
    ru: {
      name: "Варп-гондола",
      desc: "В носовой части — коллектор Бассарда. Дальше по оси идут блоки оборудования и ряд кольцевых катушек.",
    },
  },
  {
    anchor: "collector",
    xyz: [5, 31, 46],
    width: 36,
    dir: [-0.42, 0.16, 1],
    pin: null,
    en: {
      name: "Bussard collector",
      desc: "Beneath the red dome, ribs fan out around the Bussard collector where it connects to the nacelle.",
    },
    ru: {
      name: "Коллектор",
      desc: "Под красным колпаком виден веер рёбер вокруг коллектора Бассарда и узел перехода к гондоле.",
    },
  },
];
const anchors = stops.map((stop) => stop.anchor);
const preference = "enterprise-cutaway:language";
const choices = document.querySelectorAll("#languages button");
const labels = Array.from(document.querySelectorAll("[data-ru]"), (el) => {
  const attr = el.hasAttribute("aria-label")
    ? "aria-label"
    : el.tagName === "META"
      ? "content"
      : null;
  const en = attr ? el.getAttribute(attr) : el.textContent;
  return (lang) => {
    const value = lang === "ru" ? el.dataset.ru : en;
    if (attr) el.setAttribute(attr, value);
    else el.textContent = value;
    if (el.hasAttribute("title")) el.title = value;
  };
});
// In a chat preview (sandboxed srcdoc) the camera still works, but the
// document may have an opaque origin and no writable URL or local storage.
function saveLink(url) {
  if (location.protocol === "about:") return;
  try {
    history.replaceState(null, "", url);
  } catch (error) {
    if (error.name !== "SecurityError") throw error;
  }
}
function initialLanguage() {
  const requested = new URLSearchParams(location.search).get("lang");
  if (requested === "ru" || requested === "en") return requested;
  try {
    return localStorage.getItem(preference) === "ru" ? "ru" : "en";
  } catch {
    return "en";
  }
}
let lang = initialLanguage();
let updateSceneText = () => {};
function translate() {
  document.documentElement.lang = lang;
  labels.forEach((set) => set(lang));
  choices.forEach((b) =>
    b.setAttribute("aria-pressed", String(b.lang === lang)),
  );
  updateSceneText();
}
for (const choice of choices)
  choice.onclick = () => {
    lang = choice.lang;
    try {
      localStorage.setItem(preference, lang);
    } catch {
      /* Storage may be disabled. */
    }
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", lang);
      saveLink(url);
    }
    translate();
  };
translate();
function sky(w, h) {
  const cv = $("sky"),
    g = cv.getContext("2d");
  cv.width = w;
  cv.height = h;
  const grd = g.createRadialGradient(
    w * 0.47,
    h * 0.45,
    0,
    w * 0.47,
    h * 0.45,
    Math.max(w, h) * 0.67,
  );
  grd.addColorStop(0, "#162d42");
  grd.addColorStop(0.57, "#0b1726");
  grd.addColorStop(1, "#050b13");
  g.fillStyle = grd;
  g.fillRect(0, 0, w, h);
  let seed = 1701;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < (w * h) / 890; i++) {
    const x = rand() * w,
      y = rand() * h;
    g.fillStyle = `rgba(213,231,255,${0.12 + rand() * 0.7})`;
    g.beginPath();
    g.arc(x, y, 0.22 + rand() ** 5 * 0.87, 0, Math.PI * 2);
    g.fill();
  }
}
function start() {
  const canvas = $("scene"),
    renderer = new T.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: false,
    });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 1800),
    controls = new OrbitControls(camera, canvas);
  controls.zoomToCursor = true;
  controls.minZoom = 0.48;
  controls.enableDamping = false;
  controls.rotateSpeed = 0.66;
  const model = buildShip();
  scene.add(model.ship);
  const stage = createStage(renderer, scene, camera, controls);
  let mode = "cut",
    selected = -1,
    profile = false,
    w,
    h,
    span,
    showPins = true,
    ready = false;
  const pins = [],
    buttons = [],
    panel = document.querySelector("aside");
  function mark(button, val) {
    button.setAttribute("aria-pressed", String(val));
  }
  stops.forEach(({ xyz, pin: cls }, i) => {
    const num = String(i + 1).padStart(2, "0");
    const b = document.createElement("button");
    b.innerHTML = `<span>${num}</span><span class="section-name"></span>`;
    b.onclick = () => focus(i);
    document.querySelector("nav").append(b);
    buttons.push(b);
    if (cls === null) return;
    const e = document.createElement("button");
    e.className = "pin " + cls + (i === 6 ? " warp" : "");
    e.innerHTML = `<svg viewBox="0 0 53 43" preserveAspectRatio="none"><path fill="none" d="M0 43L29 0H53"/></svg><b></b>`;
    e.onclick = b.onclick;
    $("pins").append(e);
    pins.push([e, V(...xyz), i]);
  });
  const tour = createTour(stops, model, focus, () => selected);
  function updatePanel(i) {
    if (tour.current) return tour.caption(lang);
    const { name, desc } = stops[i][lang];
    $("num").textContent =
      (lang === "ru" ? "ОТСЕК" : "SECTION") +
      " / " +
      String(i + 1).padStart(2, "0");
    $("title").textContent = name;
    $("desc").textContent = desc;
  }
  updateSceneText = () => {
    tour.translate(lang);
    buttons.forEach(
      (b, i) => (b.lastElementChild.textContent = stops[i][lang].name),
    );
    for (const [e, , i] of pins)
      e.querySelector("b").textContent = stops[i][lang].name.toUpperCase();
    if (selected >= 0) {
      updatePanel(selected);
      buttons[selected].scrollIntoView({ block: "nearest", inline: "nearest" });
    } else {
      $("num").textContent =
        $("title").textContent =
        $("desc").textContent =
          "";
    }
    render();
  };
  updateSceneText();
  function render() {
    if (!ready) return;
    document.body.classList.toggle("detail", camera.zoom > 1.22);
    if (model.detail((w * camera.zoom) / span, camera)) stage.touch();
    stage.draw(model.crew.waiting);
    muster();
    $("pins").hidden = !showPins || selected !== -1 || camera.zoom > 1.45;
    if (!$("pins").hidden) {
      const taken = [
        $("tools"),
        $("crew"),
        $("side"),
        $("modes"),
        document.querySelector("header"),
      ].map((el) => el.getBoundingClientRect());
      for (const [e, v, i] of pins) {
        const p = v.clone().project(camera);
        e.style.setProperty(
          "--reach",
          Math.max(42, Math.min(w * 0.071, 116)) * camera.zoom + "px",
        );
        e.style.left = ((p.x + 1) * w) / 2 + "px";
        e.style.top = ((1 - p.y) * h) / 2 + "px";
        e.hidden = false;
        const r = e.querySelector("b").getBoundingClientRect();
        e.hidden =
          r.left < 6 ||
          r.right > w - 8 ||
          r.top < (h < 570 ? 48 : 86) ||
          r.bottom > h - (h < 570 ? 79 : 133) ||
          taken.some(
            (t) =>
              t.right + 12 > r.left &&
              t.left - 12 < r.right &&
              t.bottom + 8 > r.top &&
              t.top - 8 < r.bottom,
          );
        if (!e.hidden) taken.push(r);
      }
    }
  }
  // People are dressed between frames, those in the middle of the view first.
  let mustering = 0,
    news = false,
    shown = 0;
  function muster() {
    cancelAnimationFrame(mustering);
    if (!model.crew.waiting) return;
    mustering = requestAnimationFrame(() => {
      news = model.crew.work(16) || news;
      const { waiting } = model.crew;
      if (!waiting || (news && performance.now() - shown > 160)) {
        if (news) stage.touch();
        stage.draw(waiting);
        news = false;
        shown = performance.now();
      }
      muster();
    });
  }
  function pose(center, dir, width, screenY = h < 570 ? 15 : 26) {
    const aim = V(...center),
      offset = V(...dir)
        .normalize()
        .multiplyScalar(700);
    camera.setViewOffset(w, h, 0, screenY, w, h);
    camera.zoom = span / width;
    camera.position.copy(aim).add(offset);
    controls.target.copy(aim);
    camera.lookAt(aim);
    camera.updateProjectionMatrix();
    // A programmatic pose may also emit a synchronous `change`. Draw it only once.
    controls.removeEventListener("change", render);
    controls.update();
    controls.addEventListener("change", render);
    render();
  }
  function overview(side = false) {
    if (selected >= 0) saveLink(location.pathname + location.search);
    selected = -1;
    tour.select(null);
    panel.hidden = true;
    profile = side;
    buttons.forEach((b) => mark(b, false));
    pose([0, 0, 0], side ? [0, 0, 1] : [-0.4, 0.235, 1], span);
  }
  function switchMode(m) {
    mode = m;
    model.show(m);
    stage.touch();
    for (const b of document.querySelectorAll("[data-mode]"))
      mark(b, b.dataset.mode === m);
    if (m === "hull" && selected !== -1) overview();
    else render();
  }
  function focus(i, view = null) {
    if (mode === "hull") switchMode("cut");
    selected = i;
    tour.select(view);
    saveLink("#" + (view?.path ?? anchors[i]));
    const { xyz, width, dir } = stops[i];
    updatePanel(i);
    panel.hidden = false;
    buttons.forEach((b, j) => mark(b, j === i));
    buttons[i].scrollIntoView({ block: "nearest", inline: "nearest" });
    if (view) return pose(...tour.frame(w, h));
    pose(
      xyz,
      dir,
      Math.max(
        width,
        ((width * w) / h) *
          (i === 6 ? 0.29 : i === 1 ? 0.48 : i === 0 ? 0.58 : 0.71),
      ),
    );
  }
  function resize() {
    w = innerWidth;
    h = innerHeight;
    sky(w, h);
    renderer.setSize(w, h, false);
    const safe = h < 570 ? 120 : 245;
    span = Math.max(w < 760 ? 330 : 346, (118 * w) / Math.max(h - safe, 140));
    const height = (span * h) / w;
    controls.maxZoom = span / 0.92;
    Object.assign(camera, {
      left: -span / 2,
      right: span / 2,
      top: height / 2,
      bottom: -height / 2,
    });
    ready = true;
    if (selected >= 0) focus(selected, tour.current);
    else overview(profile);
  }
  controls.addEventListener("change", render);
  window.addEventListener("resize", resize);
  // A driver restarts, a laptop sleeps, a phone runs short of memory: the browser takes the
  // graphics context away and returns it later. Nobody should have to nudge the camera then.
  canvas.addEventListener("webglcontextlost", stage.pause);
  canvas.addEventListener("webglcontextrestored", () => {
    stage.renew();
    render();
  });
  $("sky").addEventListener("contextrestored", () => sky(w, h));
  function zoom(k) {
    camera.zoom = T.MathUtils.clamp(
      camera.zoom * k,
      controls.minZoom,
      controls.maxZoom,
    );
    camera.updateProjectionMatrix();
    render();
  }
  $("plus").onclick = () => zoom(1.4);
  $("minus").onclick = () => zoom(1 / 1.4);
  $("home").onclick = $("close").onclick = () => overview();
  $("side").onclick = () => overview(true);
  $("labels").onclick = () => {
    showPins = !showPins;
    mark($("labels"), showPins);
    render();
  };
  $("full").hidden = !document.fullscreenEnabled;
  $("full").onclick = () =>
    document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen();
  $("info").onclick = () => $("about").showModal();
  $("dismiss").onclick = () => $("dismiss").parentElement.close();
  document
    .querySelectorAll("[data-mode]")
    .forEach((b) => (b.onclick = () => switchMode(b.dataset.mode)));
  canvas.addEventListener("dblclick", (e) => {
    const ray = new T.Raycaster();
    ray.layers.enableAll();
    ray.setFromCamera(
      { x: (e.clientX * 2) / w - 1, y: 1 - (e.clientY * 2) / h },
      camera,
    );
    const meshes = [];
    scene.traverseVisible((o) => {
      if (o.isMesh) meshes.push(o);
    });
    const hit = ray.intersectObjects(meshes, false)[0];
    if (!hit) return;
    const delta = hit.point.clone().sub(controls.target);
    controls.target.add(delta);
    camera.position.add(delta);
    controls.update();
    zoom(2);
  });
  window.addEventListener("keydown", (e) => {
    if (document.querySelector("dialog[open]")) return;
    if (tour.current && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      e.preventDefault();
      tour.step(e.key === "ArrowLeft" ? -1 : 1);
      return;
    }
    if (e.key === "Escape" || e.key === "Home") overview();
    if (e.key === "+" || e.key === "=") zoom(1.4);
    if (e.key === "-") zoom(1 / 1.4);
    if (/^[1-8]$/.test(e.key)) focus(+e.key - 1);
  });
  switchMode(mode);
  resize();
  function followSectionLink() {
    const path = location.hash.slice(1),
      view = tour.find(path),
      linked = anchors.indexOf(path);
    if (view) focus(view.section, view);
    else if (linked !== -1) focus(linked);
    else if (selected !== -1) overview();
  }
  window.addEventListener("hashchange", followSectionLink);
  followSectionLink();
  $("loading").hidden = true;
  const report = (state) => (document.documentElement.dataset.crew = state);
  enlist()
    .then((wardrobe) => {
      stage.fringe = wardrobe.fringe;
      model.crew.recruit(wardrobe);
      stage.prepare();
      report("aboard");
      render();
      const later =
        globalThis.requestIdleCallback ?? ((fn) => setTimeout(fn, 60));
      later(function prepare() {
        if (model.crew.idle()) later(prepare);
      });
    })
    // Without the files the plain figures stay on duty.
    .catch((error) => {
      report("ashore");
      console.warn("Crew stayed ashore:", error);
    });
}
try {
  start();
} catch (err) {
  updateSceneText = () => {
    $("loading").hidden = false;
    $("loading").textContent =
      lang === "ru"
        ? "Не удалось открыть 3D. Проверь, включён ли WebGL 2 в браузере."
        : "Could not load the 3D model. Make sure WebGL 2 is enabled in your browser.";
  };
  updateSceneText();
  console.error(err);
}
