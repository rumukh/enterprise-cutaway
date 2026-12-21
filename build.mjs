import { build } from "esbuild";
import { copyFile, writeFile } from "node:fs/promises";
await build({
  entryPoints: ["src/viewer.js"],
  outfile: "docs/scene.js",
  bundle: true,
  minify: true,
  legalComments: "eof",
  target: "es2020",
});
for (const file of ["index.html", "style.css"])
  await copyFile(`src/${file}`, `docs/${file}`);
await copyFile("node_modules/three/LICENSE", "docs/THREE-LICENSE.txt");
await writeFile("docs/.nojekyll", "");
