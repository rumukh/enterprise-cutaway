import { build } from "esbuild";
import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";

const text = (path) => readFile(path, "utf8"),
  version = async (path) =>
    createHash("sha256")
      .update(await readFile(path))
      .digest("hex")
      .slice(0, 16);
// Bodies, faces and hair of the crew: fetched beside the page or carried inside the offline copy.
const crew = {
  mesh: ["crew.bin", "application/octet-stream"],
  skin: ["crew-skin.webp", "image/webp"],
  hair: ["crew-hair.webp", "image/webp"],
};
const files = async (address) =>
  JSON.stringify(
    Object.fromEntries(
      await Promise.all(
        Object.entries(crew).map(async ([key, [name, type]]) => [
          key,
          await address(name, type),
        ]),
      ),
    ),
  );
const bundle = (outfile, CREW_FILES) =>
  build({
    entryPoints: ["src/viewer.js"],
    outfile,
    bundle: true,
    minify: true,
    legalComments: "eof",
    target: "es2020",
    define: { CREW_FILES },
  });

await mkdir("dist", { recursive: true });
for (const [name] of Object.values(crew))
  await copyFile(`src/assets/${name}`, `docs/${name}`);
await bundle(
  "docs/scene.js",
  // A changed picture gets a new address, so a warm cache cannot mix two releases.
  await files(
    async (name) => `${name}?v=${await version(`src/assets/${name}`)}`,
  ),
);
await copyFile("src/style.css", "docs/style.css");
// Give each release a consistent set of assets even in a warm browser cache.
let html = await text("src/index.html");
for (const file of ["style.css", "scene.js"]) {
  if (!html.includes(`"${file}"`)) throw new Error(`Missing asset: ${file}`);
  html = html.replace(
    `"${file}"`,
    `"${file}?v=${await version(`docs/${file}`)}"`,
  );
}
await writeFile("docs/index.html", html);
await copyFile("node_modules/three/LICENSE", "docs/THREE-LICENSE.txt");
await writeFile("docs/.nojekyll", "");

// An offline copy of exactly the same viewer for opening from a chat attachment.
const inside = "node_modules/.cache/standalone.js";
await bundle(
  inside,
  await files(
    async (name, type) =>
      `data:${type};base64,${(await readFile(`src/assets/${name}`)).toString("base64")}`,
  ),
);
const [css, js, license] = await Promise.all(
  ["docs/style.css", inside, "docs/THREE-LICENSE.txt"].map(text),
);
const single = html
  .replace(
    /<link rel="stylesheet" href="style\.css\?v=\w+"\s*\/>/,
    () => `<style>${css}</style>`,
  )
  .replace(
    /<script type="module" src="scene\.js\?v=\w+"><\/script>/,
    () =>
      `<!-- Three.js\n${license}\n--><script>${js.replace(/<\/script/gi, "<\\/script")}</script>`,
  );
const size = Buffer.byteLength(single);
if (
  /\b(?:href|src)="(?:style\.css|scene\.js)/.test(single) ||
  size >= 2 * 1024 * 1024
)
  throw new Error(`Standalone HTML is incomplete or oversized: ${size} bytes`);
await writeFile("dist/Enterprise-NCC-1701.html", single);
console.log(`Standalone copy: ${Math.round(size / 1024)} KB of 2048`);
