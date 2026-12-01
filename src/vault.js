// Decrypts public/vault/ in the browser with a key derived from the PIN.
// The PIN is never stored. After a correct entry the derived key is kept on
// this device so a refresh keeps her place; going back to the PIN forgets it.
const KEY_STORE = "anniversary-vault-key-v1";
const base = import.meta.env.BASE_URL + "vault/";

let metaPromise;
const meta = () => (metaPromise ||= fetch(base + "meta.json").then((r) => r.json()));

const b64 = {
  to: (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))),
  from: (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)),
};

async function open(key, buf) {
  const bytes = new Uint8Array(buf);
  return crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes.slice(0, 12) }, key, bytes.slice(12));
}

async function readData(key) {
  const buf = await (await fetch(base + "data.bin")).arrayBuffer();
  return JSON.parse(new TextDecoder().decode(await open(key, buf)));
}

// Throws if the PIN is wrong (AES-GCM refuses to decrypt).
export async function unlock(pin) {
  const { salt, iterations } = await meta();
  const baseKey = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: b64.from(salt), iterations, hash: "SHA-256" },
    baseKey,
    { name: "AES-GCM", length: 256 },
    true,
    ["decrypt"]
  );
  const data = await readData(key);
  try {
    localStorage.setItem(KEY_STORE, b64.to(await crypto.subtle.exportKey("raw", key)));
  } catch {
    /* private mode: a refresh will just ask for the PIN again */
  }
  return { key, data };
}

// Re-open with the key saved on this device, or null.
export async function restore() {
  try {
    const raw = localStorage.getItem(KEY_STORE);
    if (!raw) return null;
    const key = await crypto.subtle.importKey("raw", b64.from(raw), "AES-GCM", false, ["decrypt"]);
    return { key, data: await readData(key) };
  } catch {
    forget();
    return null;
  }
}

// Drop the saved key (going back to the PIN).
export function forget() {
  try {
    localStorage.removeItem(KEY_STORE);
  } catch {
    /* ignore */
  }
}

const imageCache = new Map();
export function image(key, id) {
  if (!imageCache.has(id)) {
    imageCache.set(
      id,
      fetch(base + `${id}.bin`)
        .then((r) => r.arrayBuffer())
        .then((buf) => open(key, buf))
        .then((plain) => URL.createObjectURL(new Blob([plain], { type: "image/jpeg" })))
    );
  }
  return imageCache.get(id);
}
