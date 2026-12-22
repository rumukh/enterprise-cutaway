import { build } from "esbuild";
import { createHash } from "node:crypto";
import { copyFile, readFile, writeFile } from "node:fs/promises";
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
