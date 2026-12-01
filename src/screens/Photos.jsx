import { useEffect, useState } from "react";
import Screen from "../components/Screen.jsx";
import VaultImage from "../components/VaultImage.jsx";
import { useVault } from "../VaultContext.jsx";
import "./Photos.css";

// One "Picture Preview Card" stack per month (Uiverse element, see Photos.css).
// Tap a stack to spread its photos out; tap "Stack them back" to undo.
export default function Photos({ onBack, onDone }) {
  const months = useVault().data.photos;
  const [open, setOpen] = useState(null);
  const [seen, setSeen] = useState(() => new Set());
  const [zoom, setZoom] = useState(null);

  useEffect(() => {
    if (seen.size === months.length) onDone();
  }, [seen, months.length, onDone]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && (zoom ? setZoom(null) : setOpen(null));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);

  const toggle = (i) => {
    setOpen((o) => (o === i ? null : i));
    setSeen((s) => new Set(s).add(i));
  };

  return (
    <Screen title="Our year in photos" subtitle={`Tap a month to spread it out · ${seen.size}/${months.length} opened`} onBack={onBack}>
      <div className="ppc-months">
        {months.map((m, i) => {
          const cover = m.items[0] || { img: null };
          const isOpen = open === i;
          return (
            <section key={m.month} className={`ppc-month ${isOpen ? "open" : ""}`}>
              <h2 className="ppc-month-title">
                {m.month}
                {seen.has(i) && <span aria-hidden="true"> ✓</span>}
              </h2>
              {!isOpen ? (
                <button className="ppc-stack" onClick={() => toggle(i)} aria-label={`Open ${m.month}, ${m.items.length} photos`}>
                  <div className="ppc-card">
                    <div className="ppc-image">
                      <VaultImage id={cover.img} alt={cover.caption || m.month} />
                    </div>
                    <span className="ppc-caption">{m.caption}</span>
                  </div>
                  <span className="ppc-count">{m.items.length} photos</span>
                </button>
              ) : (
                <>
                  <div className="ppc-spread">
                    {m.items.map((p, k) => (
                      <figure
                        key={k}
                        className="ppc-card ppc-single"
                        style={{ "--k": k, "--tilt": `${((k % 3) - 1) * 3}deg` }}
                      >
                        <div className="ppc-image">
                          <VaultImage id={p.img} alt={p.caption || m.month} onClick={(url) => setZoom({ src: url, caption: p.caption })} />
                        </div>
                        <figcaption className="ppc-caption">{p.caption || m.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                  <button className="btn ghost" onClick={() => setOpen(null)}>
                    Stack them back
                  </button>
                </>
              )}
            </section>
          );
        })}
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

      {zoom && (
        <div className="lightbox" onClick={() => setZoom(null)} role="dialog" aria-label={zoom.caption || "Photo"}>
          <img src={zoom.src} alt={zoom.caption} />
          {zoom.caption && <p>{zoom.caption}</p>}
        </div>
      )}
    </Screen>
  );
}
