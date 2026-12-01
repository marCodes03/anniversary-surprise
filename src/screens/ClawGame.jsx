import { useEffect, useRef, useState } from "react";
import { content } from "../content.js";
import Screen from "../components/Screen.jsx";
import { useToast } from "../components/Toast.jsx";
import { sideCannons } from "../sideCannons.js";
import { useVault } from "../VaultContext.jsx";
import VaultImage from "../components/VaultImage.jsx";
import DragRing from "../components/DragRing.jsx";

const SLOTS = [10, 30, 50, 70, 90]; // prize centers, % of machine width
const HIT = 8; // how close (in %) the claw must be to grab

function layout() {
  // ring box in a random slot, plushies in the others
  const ringSlot = Math.floor(Math.random() * SLOTS.length);
  const plush = [...content.game.prizes];
  let k = 0;
  return SLOTS.map((x, i) => ({ x, ring: i === ringSlot, emoji: i === ringSlot ? "🎁" : plush[k++ % plush.length], taken: false }));
}

export default function ClawGame({ onBack, onDone }) {
  const g = content.game;
  const ringPhoto = useVault()?.data.ring; // photo of the real ring, if added
  const toast = useToast();
  const [prizes, setPrizes] = useState(layout);
  const [phase, setPhase] = useState("swing"); // swing | drop | lift | won | open | revealed
  const [x, setX] = useState(50);
  const [held, setHeld] = useState(null); // index of prize in claw
  const [tries, setTries] = useState(0);
  const [bag, setBag] = useState([]);
  const raf = useRef();
  const xRef = useRef(50);

  // Swing the claw back and forth while waiting
  useEffect(() => {
    if (phase !== "swing") return;
    const start = performance.now();
    const offset = Math.asin((xRef.current - 50) / 42);
    const tick = (t) => {
      const v = 50 + 42 * Math.sin(offset + ((t - start) / 1000) * 1.6);
      xRef.current = v;
      setX(v);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [phase]);

  const drop = () => {
    if (phase !== "swing") return;
    setPhase("drop");
    setTries((t) => t + 1);
    const pos = xRef.current;
    const idx = prizes.findIndex((p) => !p.taken && Math.abs(p.x - pos) <= HIT);
    // claw reaches the bottom, closes, then lifts
    setTimeout(() => {
      setHeld(idx >= 0 ? idx : null);
      if (idx >= 0) setPrizes((ps) => ps.map((p, i) => (i === idx ? { ...p, taken: true } : p)));
      setPhase("lift");
    }, 750);
    setTimeout(() => {
      if (idx >= 0 && prizes[idx].ring) {
        setPhase("won");
        onDone();
        sideCannons(2500);
      } else {
        if (idx >= 0) {
          setBag((b) => [...b, prizes[idx].emoji]);
          toast(g.plushyLines[bag.length % g.plushyLines.length]);
        } else {
          toast(g.missLines[tries % g.missLines.length]);
        }
        setHeld(null);
        setPhase("swing");
      }
    }, 1650);
  };

  // Space / Enter to drop on desktop
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        drop();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const restart = () => {
    setPrizes(layout());
    setBag([]);
    setTries(0);
    setHeld(null);
    setPhase("swing");
  };

  const down = phase === "drop";
  const won = phase === "won" || phase === "open" || phase === "revealed";

  // The ring has been pulled out of the box: sparkles, then the real ring
  const reveal = () => {
    sideCannons(1200);
    setPhase("revealed");
  };

  return (
    <Screen title={g.title} subtitle={won ? "" : g.subtitle} onBack={onBack}>
      {!won ? (
        <>
          <div className="claw-machine">
            <div className="claw-sign">✦ LOVE CLAW ✦</div>
            <div className="claw-glass">
              <div className="claw-rail" />
              <div className={`claw ${down ? "down" : ""} ${phase === "lift" ? "lift" : ""}`} style={{ left: `${x}%` }}>
                <span className="claw-cable" />
                <span className="claw-head">
                  <span className={`claw-arm l ${phase === "lift" || held !== null ? "closed" : ""}`} />
                  <span className={`claw-arm r ${phase === "lift" || held !== null ? "closed" : ""}`} />
                  {held !== null && <span className="claw-held">{prizes[held].emoji}</span>}
                </span>
              </div>
              <div className="claw-floor">
                {prizes.map((p, i) =>
                  p.taken ? null : (
                    <span key={i} className={`prize ${p.ring ? "ring-prize" : ""}`} style={{ left: `${p.x}%` }}>
                      {p.emoji}
                    </span>
                  )
                )}
              </div>
            </div>
            <div className="claw-panel">
              <span className="claw-bag" aria-label="Your prizes">
                {bag.length ? bag.join(" ") : "Prizes: none yet"}
              </span>
              <button className="claw-drop" onClick={drop} disabled={phase !== "swing"}>
                DROP
              </button>
            </div>
          </div>
          <p className="tries">Tries: {tries} · Tip: the 🎁 is the grand prize</p>
        </>
      ) : (
        <div className="ring-stage pop">
          {phase !== "revealed" && (
            <div className="ring-box-wrap">
              <button
                className={`ring-box ${phase === "open" ? "open" : "closed"}`}
                onClick={() => setPhase("open")}
                disabled={phase === "open"}
                aria-label="Open the ring box"
              >
                <span className="ring-lid" />
                <span className="ring-base" />
              </button>
              {phase === "open" && <DragRing onPulled={reveal} />}
            </div>
          )}
          {phase === "won" && (
            <p className="lead">You grabbed the gift box in {tries} {tries === 1 ? "try" : "tries"}! Tap it to open…</p>
          )}
          {phase === "open" && <p className="lead drag-hint">Drag the ring out of the box ⬆️</p>}
          {phase === "revealed" && (
            <div className="ring-reveal">
              {ringPhoto && (
                <figure className="ring-photo">
                  <VaultImage id={ringPhoto} alt="The ring" />
                </figure>
              )}
              <div className="pop ring-text">
                <h2 className="title">{g.ringTitle}</h2>
                <p className="lead">{g.ringMessage}</p>
                <div className="row">
                  <button className="btn ghost" onClick={restart}>
                    Play again
                  </button>
                  <button className="btn primary" onClick={onBack}>
                    Last gift →
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </Screen>
  );
}
