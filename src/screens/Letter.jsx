import { useEffect, useRef, useState } from "react";
import { content } from "../content.js";
import Screen from "../components/Screen.jsx";
import { useVault } from "../VaultContext.jsx";
import { sideCannons } from "../sideCannons.js";

function daysTogether(since) {
  const start = new Date(since);
  return Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000));
}

// Envelope opening, about 2.5 s (timings match the .envelope.opening CSS):
// seal pops, flap swings open, the letter slides out, the envelope drops away
// and the letter grows into the full page.
const LETTER_OUT = 1500;
const SHOW_PAPER = 2300;

export default function Letter({ onBack, onDone }) {
  const [stage, setStage] = useState("closed"); // closed | opening | open
  const timers = useRef([]);
  const { greeting, paragraphs, signOff, togetherSince } = useVault().data.letter;

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    if (stage !== "closed") return;
    onDone();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStage("open");
      return;
    }
    setStage("opening");
    timers.current.push(
      setTimeout(() => sideCannons(1200), LETTER_OUT),
      setTimeout(() => setStage("open"), SHOW_PAPER)
    );
  };

  const lines = [
    <p key="g" className="greeting">{greeting}</p>,
    ...paragraphs.map((p, i) => <p key={i}>{p}</p>),
    <p key="t" className="together-note">
      Together for <strong>{daysTogether(togetherSince).toLocaleString()}</strong> days, and counting.
    </p>,
    <p key="s" className="signoff">
      {signOff}
      <br />
      <span>{content.yourName}</span>
    </p>,
  ];

  return (
    <Screen title="A letter for you" subtitle={stage === "open" ? "" : stage === "opening" ? " " : "Tap the envelope to open it."} onBack={onBack}>
      {stage !== "open" ? (
        <div className="envelope-stage">
          <button className={`envelope ${stage}`} onClick={open} aria-label="Open the letter" disabled={stage !== "closed"}>
            <span className="env-back" />
            <span className="env-letter" aria-hidden="true">
              <i />
              <i />
              <i />
              <b>❤</b>
            </span>
            <span className="env-pocket" />
            <span className="env-flap" />
            <span className="env-seal">❤</span>
          </button>
        </div>
      ) : (
        <article className="paper letter-grow">
          {lines.map((line, i) => (
            <div key={i} className="letter-line" style={{ "--d": `${0.25 + i * 0.18}s` }}>
              {line}
            </div>
          ))}
        </article>
      )}
      {stage === "open" && (
        <button className="btn primary letter-line" style={{ "--d": `${0.25 + lines.length * 0.18}s` }} onClick={onBack}>
          Back to the box
        </button>
      )}
    </Screen>
  );
}
