import * as T from "three";
import { stockUp } from "./human.js";
import { costumes } from "./costume.js";

// build.mjs fills in the addresses: files beside the page, or the data itself in the offline copy.
/* global CREW_FILES */
const files = CREW_FILES;
async function download(url) {
  // The offline copy carries its files inside. Decoding them here needs no permission to connect.
  if (url.startsWith("data:"))
    return Uint8Array.from(atob(url.slice(url.indexOf(",") + 1)), (c) =>
      c.charCodeAt(0),
    );
  const reply = await fetch(url);
  if (!reply.ok) throw Error(`${reply.status} ${url}`);
  return new Uint8Array(await reply.arrayBuffer());
}
async function picture(url) {
  const image = new Image(),
    loaded = new Promise((ok, fail) => {
      image.onload = ok;
      image.onerror = () => fail(Error("Cannot load " + url.slice(0, 80)));
    });
  image.src = url;
  await loaded;
  // Decoding ahead spares the first frame a pause. It happens in the graphics process, which may
  // be restarted at any moment and forget about it: do not insist.
  await Promise.race([
    image.decode().catch(() => {}),
    new Promise((ok) => setTimeout(ok, 1500)),
  ]);
  const map = new T.Texture(image);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  map.needsUpdate = true;
  return map;
}
/** Fetch the crew's bodies, faces and hair. The ship can be explored meanwhile. */
export async function enlist() {
  const [mesh, skin, hair] = await Promise.all([
    download(files.mesh),
    picture(files.skin),
    picture(files.hair),
  ]);
  stockUp(mesh);
  return { skin, hair, fringe: costumes(skin, hair).fringe };
}
