import { useEffect, useRef, useState } from "react";
import { formatTime, loadSpotifyApi, trackInfo } from "../spotify.js";

// A themed vinyl player for one Spotify track. The real Spotify embed stays
// in the page but hidden; these controls drive it through the iFrame API.
// If the API can't load, the normal Spotify embed is shown instead.
export default function SongPlayer({ song, index, active, onPlay }) {
  const host = useRef(null);
  const controller = useRef(null);
  const [mode, setMode] = useState("loading"); // loading | ready | fallback
  const [info, setInfo] = useState({ title: song.title, cover: song.cover });
  const [state, setState] = useState({ paused: true, position: 0, duration: 0 });
  const uri = `spotify:track:${song.spotify}`;
  const link = `https://open.spotify.com/track/${song.spotify}`;

  // Fill a missing title or cover from Spotify
  useEffect(() => {
    if (song.title && song.cover) return;
    trackInfo(song.spotify).then((m) => setInfo((i) => ({ title: i.title || m.title, cover: i.cover || m.cover })));
  }, [song.spotify, song.title, song.cover]);

  // Create the hidden Spotify controller
  useEffect(() => {
    let alive = true;
    const el = document.createElement("div"); // replaced by Spotify's iframe; not managed by React
    host.current.appendChild(el);
    loadSpotifyApi()
      .then((api) => {
        if (!alive) return;
        api.createController(el, { uri, width: 300, height: 80 }, (c) => {
          if (!alive) return c.destroy();
          controller.current = c;
          c.addListener("ready", () => alive && setMode("ready"));
          c.addListener("playback_update", (e) => {
            if (!alive) return;
            const { isPaused, position, duration } = e.data;
            setState({ paused: isPaused, position, duration });
            if (!isPaused) onPlay(index);
          });
        });
      })
      .catch(() => alive && setMode("fallback"));
    return () => {
      alive = false;
      controller.current?.destroy();
      controller.current = null;
      el.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uri]);

  // Only one song at a time: pause this one when another starts
  useEffect(() => {
    if (!active && !state.paused) controller.current?.pause();
  }, [active, state.paused]);

  const toggle = () => {
    if (!controller.current) return;
    if (state.paused) onPlay(index);
    controller.current.togglePlay();
  };

  const seek = (e) => {
    if (!controller.current || !state.duration) return;
    const r = e.currentTarget.getBoundingClientRect();
    const frac = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    controller.current.seek((frac * state.duration) / 1000);
  };

  const playing = !state.paused;
  const pct = state.duration ? (state.position / state.duration) * 100 : 0;

  return (
    <div className="song-wrap" style={{ "--i": index }}>
      <article className={`song-player card glass ${playing ? "playing" : ""}`}>
        <div className={`vinyl ${playing ? "spin" : ""}`} aria-hidden="true">
          <div className="vinyl-label" style={info.cover ? { backgroundImage: `url(${info.cover})` } : undefined} />
        </div>
        <div className="song-body">
          <p className="eyebrow">Song {index + 1}</p>
          <h2 className="song-title">{info.title}</h2>
          {song.artist && <p className="song-artist">{song.artist}</p>}
          {song.note && <p className="song-note">{song.note}</p>}
          {mode !== "fallback" && (
            <div className="song-controls">
              <button
                className="song-play"
                onClick={toggle}
                disabled={mode !== "ready"}
                aria-label={playing ? `Pause ${info.title}` : `Play ${info.title}`}
              >
                {mode !== "ready" ? (
                  <span className="song-spinner" />
                ) : playing ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.5" /><rect x="14" y="5" width="4" height="14" rx="1.5" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 001.5.86l10.5-6.5a1 1 0 000-1.72L9.5 4.64A1 1 0 008 5.5z" /></svg>
                )}
              </button>
              <div className="song-progress-wrap">
                <div className="song-progress" onClick={seek} role="presentation">
                  <div style={{ width: `${pct}%` }} />
                </div>
                <div className="song-time">
                  <span>{formatTime(state.position)}</span>
                  <span>{formatTime(state.duration)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
        {mode === "fallback" && (
          <iframe
            className="song-fallback"
            title={`${info.title} on Spotify`}
            src={`https://open.spotify.com/embed/track/${song.spotify}?utm_source=generator&theme=0`}
            height="80"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        )}
        <div ref={host} className="song-hidden-embed" aria-hidden="true" />
      </article>
      <a className="song-link" href={link} target="_blank" rel="noreferrer">
        Open in Spotify ↗
      </a>
    </div>
  );
}
