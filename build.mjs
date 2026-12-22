import { build } from "esbuild";
import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
await build({
  entryPoints: ["src/viewer.js"],
  outfile: "docs/scene.js",
  bundle: true,
  minify: true,
  legalComments: "eof",
  target: "es2020",
});
await copyFile("src/style.css", "docs/style.css");
// Give each release a consistent set of assets even in a warm browser cache.
let html = await readFile("src/index.html", "utf8");
for (const file of ["style.css", "scene.js"]) {
  const version = createHash("sha256")
    .update(await readFile(`docs/${file}`))
    .digest("hex")
    .slice(0, 16);
  if (!html.includes(`"${file}"`)) throw new Error(`Missing asset: ${file}`);
  html = html.replace(`"${file}"`, `"${file}?v=${version}"`);
}
await writeFile("docs/index.html", html);
await copyFile("node_modules/three/LICENSE", "docs/THREE-LICENSE.txt");
await writeFile("docs/.nojekyll", "");

// An offline copy of exactly the same viewer for opening from a chat attachment.
const [css, js, license] = await Promise.all(
  ["style.css", "scene.js", "THREE-LICENSE.txt"].map((name) =>
    readFile(`docs/${name}`, "utf8"),
  ),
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
if (
  /\b(?:href|src)="(?:style\.css|scene\.js)/.test(single) ||
  Buffer.byteLength(single) >= 2 * 1024 * 1024
)
  throw new Error("Standalone HTML is incomplete or oversized");
await mkdir("dist", { recursive: true });
await writeFile("dist/Enterprise-NCC-1701.html", single);
