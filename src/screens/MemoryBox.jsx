import { useState } from "react";
import { content } from "../content.js";
import Confetti from "../components/Confetti.jsx";

export const CARDS = [
  { id: "poems", label: "Poems", icon: "📜" },
  { id: "photos", label: "Photos", icon: "📸" },
  { id: "songs", label: "Our songs", icon: "🎵" },
  { id: "rate", label: "Rate me", icon: "⭐" },
  { id: "game", label: "Claw game", icon: "🕹️" },
  { id: "letter", label: "A letter", icon: "💌" },
];

export default function MemoryBox({ progress, onOpen, onBoxOpened }) {
  const [phase, setPhase] = useState(progress.boxOpened ? "open" : "closed"); // closed | opening | open
  const doneCount = CARDS.filter((c) => progress[c.id]).length;
  const allDone = doneCount === CARDS.length;

  const openBox = () => {
    if (phase !== "closed") return;
    setPhase("opening");
    setTimeout(() => {
      setPhase("open");
      onBoxOpened();
    }, 1500);
  };

  return (
    <main className="screen box-screen">
      <h1 className="title">{content.box.title}</h1>
      <p className="subtitle">{phase === "closed" ? content.box.hint : content.box.opened}</p>

      {phase !== "open" && (
        <button className={`gift-box ${phase}`} onClick={openBox} aria-label="Open the box of memories">
          <span className="box-lid">
            <span className="box-bow" />
          </span>
          <span className="box-body">
            <span className="box-ribbon" />
          </span>
          {phase === "opening" && (
            <span className="box-burst" aria-hidden="true">
              {["💌", "📸", "⭐", "📜", "💖", "🌻"].map((e, i) => (
                <i key={i} style={{ "--i": i }}>{e}</i>
              ))}
            </span>
          )}
        </button>
      )}

      {phase === "open" && (
        <>
          {allDone && <Confetti />}
          <div className="progress" aria-label={`${doneCount} of ${CARDS.length} opened`}>
            <div style={{ width: `${(doneCount / CARDS.length) * 100}%` }} />
          </div>
          <div className="memory-cards">
            {CARDS.map((c, i) => {
              const unlocked = i === 0 || progress[CARDS[i - 1].id];
              const done = progress[c.id];
              return (
                <button
                  key={c.id}
                  style={{ "--i": i }}
                  className={`memory-card ${done ? "done" : ""} ${unlocked ? "" : "locked"} ${unlocked && !done ? "next" : ""}`}
                  onClick={() => unlocked && onOpen(c.id)}
                  disabled={!unlocked}
                  aria-label={`${c.label}${unlocked ? "" : " (locked)"}`}
                >
                  <span className="mc-num">{i + 1}</span>
                  <span className="mc-icon" aria-hidden="true">{unlocked ? c.icon : "🔒"}</span>
                  <span className="mc-label">{unlocked ? c.label : "Locked"}</span>
                  {done && <span className="mc-done">opened ✓</span>}
                </button>
              );
            })}
          </div>
          {allDone && <p className="finale-note">{content.finale}</p>}
        </>
      )}
    </main>
  );
}
