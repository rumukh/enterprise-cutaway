// Bookmarks in the actual ship. Each set supplies its camera coordinates in its own frame.
const rows = [
  [0, "helm", "Helm & navigation", "Руль и навигация"],
  [0, "watch", "Command chair", "Кресло капитана"],
  [0, "comms", "Bridge watch", "Вахта на мостике"],
  [0, "lift", "Bridge lift", "Лифт на мостике"],
  [1, "shafts", "Central lifts", "Центральные лифты"],
  [1, "briefing", "Briefing room", "Зал совещаний"],
  [1, "sickbay", "Sickbay", "Медотсек"],
  [1, "lab", "Science lab", "Лаборатория"],
  [1, "chess", "Three-level chess", "Трёхмерные шахматы"],
  [1, "quarters", "Crew quarters", "Каюта экипажа"],
  [1, "transporter", "Transporter room", "Транспортатор"],
  [1, "grow", "Hydroponics", "Оранжерея"],
  [1, "systems", "Data processing", "Вычислительный пост"],
  [1, "support", "Life support", "Жизнеобеспечение"],
  [1, "stores", "Stores", "Склад"],
  [2, "passage", "Turbolift lobby", "У турболифта"],
  [4, "power", "Power gallery", "Силовая галерея"],
  [4, "repair", "Field repair", "Ремонт клапана"],
  [4, "console", "Power control", "Пульт энергетика"],
  [5, "galileo", "Shuttle 7 · Galileo", "Шаттл «Галилео»"],
  [5, "loading", "Loading crew", "Погрузка"],
  [5, "service", "Service deck", "Ремонтная палуба"],
];
const $ = (id) => document.getElementById(id),
  num = (n) => String(n).padStart(2, "0");
export function createTour(stops, model, focus, getSection) {
  const headings = new Map(),
    directory = $("directory"),
    list = $("directory-list");
  let current = null;
  const views = rows.map(([section, id, en, ru], index) => {
    const camera = model.views.get(id);
    if (!camera) throw Error("Missing inspection view: " + id);
    if (!headings.has(section)) {
      const h = document.createElement("h3");
      list.append(h);
      headings.set(section, h);
    }
    const b = document.createElement("button");
    b.dataset.shot = id;
    b.innerHTML = `<span>${num(index + 1)}</span><span></span>`;
    const view = {
      section,
      id,
      en,
      ru,
      index,
      b,
      camera,
      path: `${stops[section].anchor}/${id}`,
    };
    b.onclick = () => {
      directory.close();
      focus(section, view);
    };
    list.append(b);
    return view;
  });
  $("crew").onclick = () => {
    directory.showModal();
    const first =
      current || views.find((v) => v.section === getSection()) || views[0];
    first.b.focus({ preventScroll: true });
    if (first.index === 0) directory.scrollTop = 0;
    else first.b.scrollIntoView({ block: "center" });
  };
  $("leave-directory").onclick = () => directory.close();
  directory.addEventListener("click", (e) => {
    if (e.target !== directory) return;
    const r = directory.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      directory.close();
  });
  function step(delta) {
    if (!current) return;
    const n = views.length,
      v = views[(current.index + delta + n) % n];
    focus(v.section, v);
  }
  $("prev-detail").onclick = () => step(-1);
  $("next-detail").onclick = () => step(1);
  return {
    get current() {
      return current;
    },
    step,
    find: (path) => views.find((v) => v.path === path),
    select(view) {
      current = view;
      document.body.classList.toggle("inspecting", !!view);
      $("prev-detail").hidden = $("next-detail").hidden = !view;
      $("desc").hidden = !!view;
      for (const v of views)
        v.b.setAttribute("aria-pressed", String(v === view));
    },
    translate(lang) {
      for (const [i, h] of headings) h.textContent = stops[i][lang].name;
      for (const v of views) v.b.lastElementChild.textContent = v[lang];
    },
    caption(lang) {
      $("num").textContent =
        `${stops[current.section][lang].name}  ·  ${num(current.index + 1)} / ${views.length}`;
      $("title").textContent = current[lang];
      $("desc").textContent = "";
    },
    frame(w, h) {
      // Leave the subject between the actual HUD edges, even in landscape and with browser insets.
      const top =
        document.querySelector("header").getBoundingClientRect().bottom + 9;
      const bottom =
        document.querySelector("footer").getBoundingClientRect().top - 8;
      const usableHeight = Math.max(108, bottom - top),
        usableWidth = w - (w > 760 && h > 570 ? 112 : 12);
      document.body.style.setProperty("--hud-top", `${top + 32}px`);
      document.body.style.setProperty("--hud-bottom", `${h - bottom + 32}px`);
      const { xyz, dir, width } = current.camera;
      const ratio =
        current.section === 1
          ? 0.493
          : current.id === "galileo"
            ? 0.427
            : current.id === "power"
              ? 0.45
              : 0.52;
      return [
        xyz,
        dir,
        Math.max((width * w) / usableWidth, (width * ratio * w) / usableHeight),
        (h - top - bottom) / 2,
      ];
    },
  };
}
