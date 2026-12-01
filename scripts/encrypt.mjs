// Encrypts the private/ folder (poems, letter, photos, songs) into public/vault/
// with a key derived from the PIN in private/pin.txt.
//
//   npm run encrypt
//
// Only the encrypted files in public/vault/ are published. private/ stays on
// your computer (it's in .gitignore). Without the PIN the vault is unreadable.
import { readFile, writeFile, mkdir, rm, access } from "node:fs/promises";
import { webcrypto as crypto, createHash, randomBytes } from "node:crypto";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const priv = path.join(root, "private");
const out = path.join(root, "public", "vault");
const ITERATIONS = 310000;

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

if (!(await exists(path.join(priv, "pin.txt")))) {
  if (await exists(path.join(out, "meta.json"))) {
    console.log("encrypt: no private/ folder here, using the existing public/vault.");
    process.exit(0);
  }
  console.error("encrypt: private/pin.txt is missing, and there is no existing vault.");
  process.exit(1);
}

const pin = (await readFile(path.join(priv, "pin.txt"), "utf8")).trim();
const load = async (f) => import(pathToFileURL(path.join(priv, f)).href + `?t=${Date.now()}`);
const { poems } = await load("poems.js");
const { letter } = await load("letter.js");
const { photos } = await load("photos.js");
const { songs } = await load("songs.js");

const salt = crypto.getRandomValues(new Uint8Array(16));
const baseKey = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveKey"]);
const key = await crypto.subtle.deriveKey(
  { name: "PBKDF2", salt, iterations: ITERATIONS, hash: "SHA-256" },
  baseKey,
  { name: "AES-GCM", length: 256 },
  false,
  ["encrypt"]
);

async function seal(bytes) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, bytes));
  const buf = new Uint8Array(iv.length + ct.length);
  buf.set(iv);
  buf.set(ct, iv.length);
  return buf;
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

// Photos: each image becomes an opaque numbered .bin file
let n = 0;
const sealedPhotos = [];
for (const month of photos) {
  const items = [];
  for (const item of month.items) {
    if (!item.src) {
      items.push({ img: null, caption: item.caption });
      continue;
    }
    const id = String(++n).padStart(3, "0");
    const bytes = await readFile(path.join(priv, item.src));
    await writeFile(path.join(out, `${id}.bin`), await seal(bytes));
    items.push({ img: id, caption: item.caption });
  }
  sealedPhotos.push({ ...month, items });
}

// The real ring, shown when the claw game is won (optional: private/media/ring-box.jpg)
let ring = null;
if (await exists(path.join(priv, "media", "ring-box.jpg"))) {
  ring = "ring";
  await writeFile(path.join(out, "ring.bin"), await seal(await readFile(path.join(priv, "media", "ring-box.jpg"))));
}

const data = { poems, letter, photos: sealedPhotos, songs, ring };
await writeFile(path.join(out, "data.bin"), await seal(new TextEncoder().encode(JSON.stringify(data))));
await writeFile(
  path.join(out, "meta.json"),
  JSON.stringify({ v: 1, iterations: ITERATIONS, salt: Buffer.from(salt).toString("base64") }) + "\n"
);
// Countdown bypass for testing: only a salted SHA-256 of private/gate.txt is
// published, never the password itself. No gate.txt = the bypass can't unlock.
let gate = {};
if (await exists(path.join(priv, "gate.txt"))) {
  const secret = (await readFile(path.join(priv, "gate.txt"), "utf8")).trim();
  const gateSalt = randomBytes(16).toString("hex");
  gate = { salt: gateSalt, hash: createHash("sha256").update(gateSalt + secret).digest("hex") };
}
await writeFile(path.join(out, "gate.json"), JSON.stringify(gate) + "\n");

console.log(`encrypt: sealed ${poems.length} poems, ${songs.length} songs, the letter and ${n} photos${ring ? " + the ring photo" : ""} into public/vault/`);
