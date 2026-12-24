import * as T from "three";
import { easel, equip, painting } from "./surfaces.js";

// All the instrumentation, placards and small legends share one shipboard print sheet.
// Canvas pixels are generated here: no image files, font downloads or film frames.
const W = 512,
  H = 256,
  edge = 6,
  size = 2048;
const ice = "#87e8ea",
  paper = "#ffe7b2",
  gold = "#ffba54",
  red = "#fb6447",
  white = "#f2faf0",
  green = "#8fe886",
  blue = "#6ea5f1",
  dim = "#365966";
let sheet;
function makeSheet() {
  const c = easel(size, size),
    index = new Map();
  const rect = (x, y, w, h, color) => {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  };
  function text(str, x, y, px, color = paper, align = "left") {
    c.font = `bold ${px}px 'Courier New', monospace`;
    c.fillStyle = color;
    c.textAlign = align;
    c.textBaseline = "middle";
    c.fillText(str, x, y);
  }
  const line = (pts, color = ice, width = 2) => {
    c.beginPath();
    for (const [x, y] of pts) c.lineTo(x, y);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  };
  function ellipse(x, y, r, ry, color, weight = 2, fill = false, tilt = 0) {
    c.beginPath();
    c.ellipse(x, y, r, ry, tilt, 0, Math.PI * 2);
    if (fill) {
      c.fillStyle = color;
      c.fill();
    } else {
      c.strokeStyle = color;
      c.lineWidth = weight;
      c.stroke();
    }
  }
  const dot = (x, y, r, color = paper) => ellipse(x, y, r, r, color, 1, true);
  function poly(points, col) {
    c.beginPath();
    for (const [x, y] of points) c.lineTo(x, y);
    c.closePath();
    c.fillStyle = col;
    c.fill();
  }
  let slot = 0;
  function tile(key, draw, bg = "#081620") {
    const i = slot++;
    if (i >= 32) throw Error("No more display slots");
    const x = (i % 4) * W,
      y = Math.floor(i / 4) * H;
    index.set(key, [
      (x + edge) / size,
      1 - (y + H - edge) / size,
      (x + W - edge) / size,
      1 - (y + edge) / size,
    ]);
    c.save();
    c.translate(x, y);
    c.beginPath();
    c.rect(0, 0, W, H);
    c.clip();
    if (bg) rect(0, 0, W, H, bg);
    draw();
    c.restore();
  }
  let seed = 1701;
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function stars(n = 135) {
    for (let i = 0; i < n; i++) {
      const x = next() * W,
        y = next() * H;
      dot(x, y, 1 + next() ** 4 * 3, i % 7 ? white : gold);
      if (!(i % 14)) {
        rect(x - 0.6, y - 10, 1, 20, ice);
        rect(x - 10, y - 0.6, 20, 1, ice);
      }
    }
  }
  function grid(dx = 28) {
    for (let x = 0; x < W; x += dx) rect(x, 0, 1, H, dim);
    for (let y = 0; y < H; y += dx) rect(0, y, W, 1, dim);
  }
  const caption = (s, right) => {
    rect(0, 0, W, 42, "#10232c");
    rect(14, 12, 5, 23, red);
    text(s, 28, 24, 20);
    text(right, 492, 24, 19, ice, "right");
  };
  const telemetry = (x, y, n) => {
    for (let j = 0; j < n; j++) {
      rect(x, y + j * 16, 92, 7, "#263a46");
      rect(x, y + j * 16, 13 + next() * 74, 7, [green, gold, ice, red][j % 4]);
      rect(x - 16, y + j * 16, 7, 7, white);
    }
  };
  function planet(x, y, r) {
    c.save();
    c.translate(x, y);
    c.rotate(-0.32);
    ellipse(0, 0, r * 1.63, r * 0.25, gold, 3);
    ellipse(0, 0, r * 1.45, r * 0.195, ice, 2);
    const g = c.createRadialGradient(
      -r * 0.49,
      -r * 0.52,
      0.1 * r,
      0,
      0,
      r * 1.05,
    );
    g.addColorStop(0, "#ffe9b7");
    g.addColorStop(0.43, "#dca36a");
    g.addColorStop(0.85, "#a34e47");
    g.addColorStop(1, "#3e2735");
    dot(0, 0, r, g);
    c.save();
    c.clip();
    for (let i = 0; i < 18; i++)
      rect(
        -r,
        (i / 9 - 1) * r,
        r * 2,
        next() * 9,
        i % 3 ? "#f6d3a442" : "#78364070",
      );
    c.restore();
    c.beginPath();
    c.ellipse(0, 0, r * 1.63, r * 0.25, 0, 0, Math.PI);
    c.strokeStyle = paper;
    c.lineWidth = 4;
    c.stroke();
    c.restore();
  }
  tile(
    "saturn",
    () => {
      stars();
      planet(254, 120, 102);
      dot(444, 55, 14, ice);
      dot(99, 193, 8, white);
      text("ORBIT   •   04", 22, 28, 17, ice);
      text("1.08 AU", 482, 224, 19, white, "right");
    },
    "#0b1120",
  );
  tile("course", () => {
    grid(40);
    stars(60);
    for (let i = 1; i <= 4; i++)
      ellipse(237, 142, 47 * i, 19 * i, dim, 2, false, -0.3);
    dot(236, 140, 19, paper);
    dot(95, 138, 9, blue);
    dot(367, 151, 13, gold);
    dot(119, 199, 8, red);
    line(
      [
        [34, 201],
        [94, 164],
        [191, 167],
        [280, 102],
        [395, 76],
        [476, 91],
      ],
      ice,
      4,
    );
    for (const [x, y] of [
      [94, 164],
      [191, 167],
      [280, 102],
      [395, 76],
    ])
      ellipse(x, y, 7, 7, white, 3);
    caption("ASTROGATION", "074  •  12");
    text("P-7", 377, 183, 17, white);
  });
  tile("target", () => {
    grid(26);
    for (let i = 1; i <= 4; i++) ellipse(196, 139, i * 24, i * 24, ice);
    for (let i = 0; i < 48; i++) {
      const a = (i * Math.PI) / 24;
      line(
        [98, i % 4 ? 92 : 85].map((r) => [
          196 + r * Math.cos(a),
          139 + r * Math.sin(a),
        ]),
        white,
        2,
      );
    }
    line(
      [
        [196, 140],
        [286, 103],
        [292, 130],
        [196, 140],
      ],
      green,
      3,
    );
    for (let j = 0; j < 6; j++)
      dot(130 + next() * 130, 85 + next() * 110, 5, j % 3 ? gold : red);
    rect(191, 135, 10, 10, white);
    telemetry(375, 75, 8);
    caption("SENSORS", "RANGE  020");
    text("M  3.4", 352, 222, 19, gold);
  });
  tile("ship", () => {
    grid(32);
    caption("SYSTEMS   /   01", "NCC-1701");
    const outline = [
      [36, 107],
      [64, 102],
      [108, 91],
      [116, 85],
      [123, 85],
      [129, 76],
      [149, 76],
      [155, 85],
      [171, 87],
      [179, 93],
      [245, 104],
      [245, 118],
      [204, 122],
      [188, 130],
      [204, 154],
      [299, 157],
      [324, 106],
      [247, 101],
      [239, 89],
      [239, 71],
      [251, 61],
      [460, 62],
      [477, 73],
      [477, 94],
      [456, 105],
      [363, 106],
      [332, 160],
      [383, 175],
      [375, 188],
      [308, 197],
      [148, 210],
      [126, 195],
      [128, 162],
      [155, 154],
      [131, 136],
      [103, 136],
      [36, 118],
      [36, 107],
    ];
    poly(outline, "#153845");
    line(outline, ice, 3);
    line(
      [
        [34, 112],
        [229, 112],
        [245, 108],
      ],
      gold,
      3,
    );
    line(
      [
        [247, 82],
        [471, 82],
      ],
      red,
      3,
    );
    line(
      [
        [137, 183],
        [371, 183],
      ],
      paper,
      3,
    );
    for (let i = 0; i < 8; i++) rect(153 + i * 20, 164, 3, 28, dim);
    line(
      [
        [236, 181],
        [279, 216],
        [362, 216],
      ],
      green,
    );
    text("DRIVE", 376, 218, 19, green);
  });
  for (const [name, label, tag, f] of [
    ["signal", "SUBSPACE", "CH  4", 1],
    ["reactor", "MATTER  •  ANTIMATTER", "SYNC", 2],
    ["scan", "SPECTRUM", "B 26", 3],
  ])
    tile(name, () => {
      grid(21);
      caption(label, tag);
      for (let j = 0; j < 3; j++) {
        const y = 77 + j * 61;
        if (f === 3) {
          for (let k = 0; k < 48; k++) {
            let h = 5 + next() * Math.abs(Math.sin(k * 0.14 + j)) * 44;
            rect(20 + k * 7, y + 17 - h, 4, h, [ice, gold, green][j]);
          }
        } else
          line(
            Array.from({ length: 170 }, (_, i) => [
              21 + i * 2,
              y +
                Math.sin(i * 0.16 * (j + 1) * f) * Math.cos(i * 0.043 + f) * 25,
            ]),
            [ice, gold, green][j],
            3,
          );
        text(
          ["70.21", "14.95", "72.90"][j],
          480,
          y,
          24,
          j === 1 ? red : white,
          "right",
        );
      }
    });
  tile("bio", () => {
    caption("BIO  •  MONITOR", "BED   02");
    for (let i = 0; i < 5; i++) {
      const x = 21 + i * 98;
      rect(x, 56, 73, 130, "#132b33");
      for (let j = 0; j < 11; j++)
        rect(x + 4, 61 + j * 11, j % 5 ? 15 : 25, 2, paper);
      rect(x + 33, 60, 6, 117, dim);
      const y = [117, 80, 134, 111, 92][i];
      rect(x + 24, y, 31, 12, [red, ice, green, gold, red][i]);
      text(
        ["TEMP", "RESP", "PULSE", "B.P.", "O2"][i],
        x + 37,
        202,
        16,
        paper,
        "center",
      );
      text(
        ["36.7", "14", "72", "118", "98"][i],
        x + 37,
        229,
        21,
        ice,
        "center",
      );
    }
  });
  tile("ecg", () => {
    grid(24);
    caption("LIFE  SIGNS", "72   BPM");
    for (let j = 0; j < 2; j++)
      line(
        Array.from({ length: 230 }, (_, i) => {
          let t = (i + 12 * j) % 56;
          return [
            21 + i * 2,
            92 +
              94 * j +
              (t === 22
                ? -39
                : t === 24
                  ? 21
                  : t === 19
                    ? 7
                    : Math.sin(i * 0.13) * 2 -
                      12 * Math.exp(-(((t - 33) / 5) ** 2))),
          ];
        }),
        j ? ice : green,
        4,
      );
  });
  tile("lock", () => {
    grid(30);
    caption("TRANSPORTER", "LOCK");
    for (let y = 0; y < 2; y++)
      for (let x = 0; x < 3; x++) {
        let a = 107 + x * 147,
          b = 95 + y * 95;
        for (let j = 0; j < 3; j++)
          ellipse(a, b, 15 + j * 10, 15 + j * 10, j === 1 ? gold : ice, 2);
        text(String(x + 3 * y + 1), a, b, 24, white, "center");
      }
  });
  tile("bay", () => {
    grid(32);
    caption("FLIGHT  CONTROL", "BAY 1");
    for (let i = 0; i < 6; i++)
      line(
        [
          [160 - 28 * i, 70 + i * 30],
          [335 + 28 * i, 70 + i * 30],
        ],
        dim,
      );
    for (const x of [50, 125, 380, 455])
      line(
        [
          [x, 227],
          [247 + (x - 247) * 0.31, 73],
        ],
        paper,
        2,
      );
    [87, 130, 173, 216].forEach((y) => rect(246, y, 6, 16, gold));
    line(
      [
        [170, 145],
        [218, 145],
        [231, 130],
        [267, 130],
        [278, 145],
        [328, 145],
      ],
      ice,
      5,
    );
    text("07", 446, 86, 27, green);
  });
  tile(
    "sky",
    () => {
      stars(320);
      planet(462, 274, 130);
      text("ε  ERIDANI", 30, 220, 21, ice);
    },
    "#0c1023",
  );
  tile(
    "piano",
    () => {
      for (let row = 0; row < 3; row++)
        for (let j = 0; j < 14; j++) {
          let x = 20 + j * 34,
            y = 22 + row * 75;
          rect(
            x,
            y,
            27,
            40,
            [ice, red, gold, white, green, "#213a49"][
              (row * 9 + Math.floor(j / 2) + ((j + row) % 7 ? 0 : 3)) % 6
            ],
          );
          rect(x, y + 47, 21, 5, dim);
        }
    },
    "#10161c",
  );
  tile(
    "patch",
    () => {
      for (let i = 0; i < 7; i++)
        for (let j = 0; j < 15; j++) {
          const x = 26 + 32 * j,
            y = 26 + 34 * i;
          ellipse(x, y, 10, 10, "#687787", 2);
          dot(
            x,
            y,
            5,
            (i * 23 + j * 3) % 13 === 1
              ? red
              : next() > 0.83
                ? gold
                : "#0b1922",
          );
        }
    },
    "#192732",
  );
  tile(
    "vents",
    () => {
      for (let i = 0; i < 16; i++) {
        rect(9, 11 + i * 15, 494, 10, "#102130");
        rect(9, 11 + i * 15, 494, 2, "#9cabaf");
      }
      for (let i = 1; i < 5; i++) rect(99 * i + 2, 4, 5, 246, "#6c7e86");
    },
    "#4a5560",
  );
  tile(
    "stripes",
    () => {
      for (let j = -3; j < 7; j++)
        poly(
          [
            [j * 90, 0],
            [j * 90 + 44, 0],
            [j * 90 + 190, 256],
            [j * 90 + 146, 256],
          ],
          "#eda844",
        );
    },
    "#29292b",
  );
  tile(
    "grid",
    () => {
      for (let j = -10; j < 21; j++) {
        for (const d of [-1, 1])
          line(
            [
              [j * 52, 0],
              [j * 52 + 256 * d, 256],
            ],
            "#ffe6b1",
            4,
          );
      }
    },
    "#b4602c",
  );
  tile(
    "coils",
    () => {
      for (let i = 0; i < 34; i++) {
        const x = i * 16;
        rect(x, 0, 9, 256, "#f07745");
        rect(x + 1, 0, 3, 256, "#ffe79e");
      }
      for (let j = 1; j < 6; j++) rect(0, 44 * j, 512, 3, "#743c33");
    },
    "#551e25",
  );
  tile("chess", () => {
    for (let x = 0; x < 4; x++)
      for (let y = 0; y < 4; y++)
        rect(
          6 + x * 125,
          6 + y * 61,
          125,
          61,
          (x + y) % 2 ? "#407486" : "#d3daba",
        );
  });
  tile(
    "carpet",
    () => {
      for (let i = 0; i < 64; i++) {
        rect(0, i * 4, 512, 2, "#172c38");
      }
      for (let i = 0; i < 5000; i++)
        rect(next() * W, next() * H, 2, 2, "#ddd3ba22");
    },
    "#213641",
  );
  // Four different enamel plates fit a tile. They can be used independently.
  const signs = [
    ["BRIDGE", "TURBOLIFT", "SCIENCE", "COMMUNICATIONS"],
    ["TRANSPORTER", "SICKBAY", "BRIEFING ROOM", "CREW QUARTERS"],
    ["RECREATION", "LABORATORY", "ENVIRONMENTAL", "DATA PROCESSING"],
    ["ENGINEERING", "FLIGHT DECK", "SERVICE  07", "CARGO  02"],
    ["01  /  HELM", "02  /  NAVIGATION", "POWER CONTROL", "MEDICAL STORES"],
    ["GALILEO", "COLUMBUS", "NCC-1701 / 7", "NCC-1701 / 1"],
    ["SURVEY  04", "LIFT  A", "ACCESS  12", "AUXILIARY"],
    ["07", "01", "NCC-1701 / 2", "1701"],
    ["MATTER STREAM", "TRANSPORTER  2", "LIFE SUPPORT", "HYDROPONICS"],
    ["PORT", "STARBOARD", "MONITOR", "STANDBY"],
    ["LIFT  B", "LIFT  C", "TRANSFER", "LANDING"],
  ];
  signs.forEach((labels, i) =>
    tile("plate" + i, () =>
      labels.forEach((s, j) => {
        const y = 64 * j;
        rect(0, y, W, 64, i === 7 ? "#d3cec0" : "#101b24");
        if (i !== 7) {
          rect(18, y + 14, 7, 36, i % 2 ? red : gold);
          rect(487, y + 14, 7, 36, i % 2 ? red : gold);
        }
        text(
          s,
          256,
          y + 34,
          i === 7 && s.length < 5 ? 52 : 39,
          i === 7 ? "#142231" : white,
          "center",
        );
        const [u, , v, t] = index.get("plate" + i);
        index.set(s, [
          u,
          t - (y + 54 - edge) / size,
          v,
          t - (y + 10 - edge) / size,
        ]);
      }),
    ),
  );
  // Deck numbers, counted from the bridge down: "deck 1" to "deck 10".
  tile(
    "numbers",
    () => {
      const [u, , , t] = index.get("numbers");
      for (let i = 0; i < 10; i++) {
        const x = (i % 5) * 102,
          y = Math.floor(i / 5) * 128;
        c.font = "bold 92px Arial, sans-serif";
        c.fillStyle = white;
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(String(i + 1), x + 51, y + 62, 88);
        rect(x + 16, y + 113, 70, 5, i % 2 ? red : gold);
        index.set("deck " + (i + 1), [
          u + (x + 3 - edge) / size,
          t - (y + 125 - edge) / size,
          u + (x + 99 - edge) / size,
          t - (y + 3 - edge) / size,
        ]);
      }
    },
    "#142430",
  );
  // One material prints paint and light: `glow` says how much of a tile is a lit screen.
  const mat = equip(
    new T.MeshStandardMaterial({ map: painting(c) }),
    { LAMPS: "" },
    {
      vertexHead: "attribute float glow; varying float vGlow;\n",
      vertex: "vGlow = glow;\n",
      fragmentHead: "varying float vGlow;\n",
      fragment: /* glsl */ `
        totalEmissiveRadiance += diffuseColor.rgb * vGlow;
        diffuseColor.rgb *= 1.0 - 0.9 * min(vGlow, 1.0);
        roughnessFactor = vGlow > 0.0 ? 0.14 : 0.62;
      `,
    },
  );
  return { index, mat };
}
const luminous = {
  piano: 1.2,
  patch: 0.75,
  coils: 0.8,
  ...Object.fromEntries(
    ["saturn", "course", "target", "ship", "signal", "reactor", "scan"]
      .concat(["bio", "ecg", "lock", "bay", "sky"])
      .map((name) => [name, 1.1]),
  ),
};
// One merged draw for every screen, label and floor marking on the ship.
export function prints(items) {
  sheet ??= makeSheet();
  const n = items.length * 4,
    xyz = new Float32Array(n * 3),
    normal = new Float32Array(n * 3),
    uv = new Float32Array(n * 2),
    glow = new Float32Array(n),
    a = new Float32Array(n * 4),
    b = new Float32Array(n * 4),
    ix = [],
    p = new T.Vector3(),
    face = new T.Vector3();
  items.forEach(({ name, m, lamps }, k) => {
    const tile = sheet.index.get(name);
    if (!tile) throw Error("Unknown instrument: " + name);
    const [u, v, r, t] = tile;
    face.setFromMatrixColumn(m, 2).normalize();
    [
      [-0.5, -0.5, u, v],
      [0.5, -0.5, r, v],
      [0.5, 0.5, r, t],
      [-0.5, 0.5, u, t],
    ].forEach(([x, y, s, q], j) => {
      const i = k * 4 + j;
      p.set(x, y, 0)
        .applyMatrix4(m)
        .toArray(xyz, i * 3);
      face.toArray(normal, i * 3);
      uv.set([s, q], i * 2);
      glow[i] = luminous[name] ?? 0;
      for (let c = 0; c < 4; c++) {
        a[i * 4 + c] = lamps?.[c] ?? -1;
        b[i * 4 + c] = lamps?.[c + 4] ?? -1;
      }
    });
    const o = k * 4;
    ix.push(o, o + 1, o + 2, o, o + 2, o + 3);
  });
  const g = new T.BufferGeometry();
  for (const [name, data, size] of [
    ["position", xyz, 3],
    ["normal", normal, 3],
    ["uv", uv, 2],
    ["glow", glow, 1],
    ["lampA", a, 4],
    ["lampB", b, 4],
  ])
    g.setAttribute(name, new T.BufferAttribute(data, size));
  g.setIndex(ix);
  return new T.Mesh(g, sheet.mat);
}
