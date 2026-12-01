import { useEffect, useRef, useState } from "react";
import { content } from "../content.js";
import { useVault } from "../VaultContext.jsx";
import Screen from "../components/Screen.jsx";

// A deck of poem cards: swipe or use the arrows. Visiting every poem isn't
// required; reaching the last one (or tapping "Next gift") finishes it.
export default function Poems({ onBack, onDone }) {
  const { poems } = useVault().data;
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const touch = useRef(null);
  const p = poems[i];

  const go = (d) => {
    setDir(d);
    setI((x) => (x + d + poems.length) % poems.length);
  };

  useEffect(() => {
    if (i === poems.length - 1) onDone();
  }, [i, onDone]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Screen title={content.poemsIntro.title} subtitle={content.poemsIntro.subtitle} onBack={onBack}>
      <div
        className="poem-deck"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - (touch.current ?? 0);
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
      >
        <span className="deck-shadow one" />
        <span className="deck-shadow two" />
        <article key={i} className={`poem-card ${dir > 0 ? "in-right" : "in-left"}`}>
          <span className="poem-count">
            {i + 1} / {poems.length}
          </span>
          <h2>{p.title}</h2>
          <p>{p.text}</p>
        </article>
      </div>
      <div className="deck-controls">
        <button className="btn ghost round" onClick={() => go(-1)} aria-label="Previous poem">←</button>
        <button className="btn ghost" onClick={() => { setDir(1); setI(Math.floor(Math.random() * poems.length)); }}>
          Random 🎲
        </button>
        <button className="btn ghost round" onClick={() => go(1)} aria-label="Next poem">→</button>
      </div>
      <button
        className="btn primary"
        onClick={() => {
          onDone();
          onBack();
        }}
      >
        Next gift →
      </button>
    </Screen>
  );
}
