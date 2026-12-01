// Loads the official Spotify iFrame API once. Resolves with IFrameAPI, or
// rejects if it doesn't arrive in time (then the plain embed is shown instead).
let apiPromise;
export function loadSpotifyApi(timeout = 6000) {
  if (!apiPromise) {
    apiPromise = new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("Spotify iFrame API timed out")), timeout);
      window.onSpotifyIframeApiReady = (api) => {
        clearTimeout(timer);
        resolve(api);
      };
      const s = document.createElement("script");
      s.src = "https://open.spotify.com/embed/iframe-api/v1";
      s.async = true;
      s.onerror = () => {
        clearTimeout(timer);
        reject(new Error("Spotify iFrame API failed to load"));
      };
      document.body.appendChild(s);
    });
    apiPromise.catch(() => {
      apiPromise = undefined; // allow a retry next time the card opens
    });
  }
  return apiPromise;
}

// Title and cover art for a track, when private/songs.js leaves them out.
const metaCache = new Map();
export function trackInfo(id) {
  if (!metaCache.has(id)) {
    const url = `https://open.spotify.com/oembed?url=${encodeURIComponent(`https://open.spotify.com/track/${id}`)}`;
    metaCache.set(
      id,
      fetch(url)
        .then((r) => r.json())
        .then((j) => ({ title: j.title, cover: j.thumbnail_url }))
        .catch(() => ({}))
    );
  }
  return metaCache.get(id);
}

export const formatTime = (ms) => {
  const s = Math.max(0, Math.floor((ms || 0) / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
