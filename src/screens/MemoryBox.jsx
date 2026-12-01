import { useEffect, useRef, useState } from "react";
import { content } from "../content.js";
import Confetti from "../components/Confetti.jsx";
import { useToast } from "../components/Toast.jsx";
import { sideCannons } from "../sideCannons.js";
import { gateBypassed, setGateBypassed } from "../storage.js";

const OPENS_AT = new Date(content.box.opensAt).getTime();
const TAPS = 15; // taps within TAP_WINDOW reveal the testing password field
const TAP_WINDOW = 6000;

// Checks the testing password against the salted hash in vault/gate.json
async function checkGate(input) {
  try {
    const gate = await (await fetch(import.meta.env.BASE_URL + "vault/gate.json", { cache: "no-store" })).json();
    if (!gate.salt || !gate.hash) return false;
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(gate.salt + input.trim()));
    const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
    return hex === gate.hash;
  } catch {
    return false;
  }
}

function Countdown({ ms }) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const parts = [
    [Math.floor(s / 86400), "days"],
    [Math.floor((s % 86400) / 3600), "hours"],
    [Math.floor((s % 3600) / 60), "mins"],
    [s % 60, "secs"],
  ];
  return (
    <div className="countdown" role="timer" aria-label={`${parts.map(([v, l]) => `${v} ${l}`).join(", ")} to go`}>
      {parts.map(([v, l]) => (
        <div key={l} className="cd-tile">
          <span className="cd-num">{String(v).padStart(2, "0")}</span>
          <span className="cd-label">{l}</span>
        </div>
      ))}
    </div>
  );
}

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
  const toast = useToast();

  // Countdown gate: locked until opensAt, unless the box was already opened
  // or the testing bypass was used in this browser.
  const [now, setNow] = useState(Date.now);
  const [bypass, setBypass] = useState(gateBypassed);
  const gated = !progress.boxOpened && !bypass;
  const locked = gated && now < OPENS_AT;
  const [nudge, setNudge] = useState(0);

  useEffect(() => {
    if (!gated) return;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [gated]);

  // Opens the box: lid flies off, then the cards deal out
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  const doOpen = () => {
    setPhase((p) => {
      if (p !== "closed") return p;
      later(() => {
        setPhase("open");
        onBoxOpened();
      }, 1500);
      return "opening";
    });
  };

  // Finale: big 3, 2, 1 over the box, "Happy anniversary!", confetti, and the
  // box opens by itself. Runs in the last 3 seconds of the countdown, or right
  // after the bypass password. Not shown if she arrives after the time passed.
  const [finale, setFinale] = useState(null); // 3 | 2 | 1 | "go" | null
  const finaleStarted = useRef(false);
  const startFinale = () => {
    if (finaleStarted.current) return;
    finaleStarted.current = true;
    setFinale(3);
    later(() => setFinale(2), 1000);
    later(() => setFinale(1), 2000);
    later(() => {
      setFinale("go");
      sideCannons(1600);
    }, 3000);
    later(() => {
      setFinale(null);
      doOpen();
    }, 4300);
  };

  useEffect(() => {
    if (locked && OPENS_AT - now <= 3000) startFinale();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locked, now]);

  // Hidden testing bypass: many quick taps reveal a password field
  const taps = useRef([]);
  const [showGate, setShowGate] = useState(false);
  const [gateWrong, setGateWrong] = useState(0);
  const [pass, setPass] = useState("");
  const onScreenTap = () => {
    if (!locked) return;
    const t = Date.now();
    taps.current = [...taps.current.filter((x) => t - x < TAP_WINDOW), t];
    if (taps.current.length >= TAPS) setShowGate(true);
  };
  const submitGate = async (e) => {
    e.preventDefault();
    if (await checkGate(pass)) {
      setGateBypassed();
      setBypass(true);
      setShowGate(false);
      startFinale();
    } else {
      setGateWrong((n) => n + 1);
    }
    setPass("");
  };

  const openBox = () => {
    if (locked) {
      setNudge((n) => n + 1);
      toast(content.box.notYet);
      return;
    }
    if (finale) return; // the countdown finale opens it
    doOpen();
  };

  return (
    <main className="screen box-screen" onPointerDown={onScreenTap}>
      <h1 className="title">{content.box.title}</h1>
      {finale && (
        <div className="finale-overlay" aria-live="assertive">
          {finale === "go" ? (
            <div className="finale-flash">Happy anniversary! 💛</div>
          ) : (
            <div key={finale} className="finale-num">
              <span className="finale-ring" aria-hidden="true" />
              {finale}
            </div>
          )}
        </div>
      )}
      {locked ? (
        <>
          <Countdown ms={OPENS_AT - now} />
          <p className="subtitle">{content.box.countdownNote}</p>
        </>
      ) : (
        <p className="subtitle">{phase === "closed" ? content.box.hint : content.box.opened}</p>
      )}

      {phase !== "open" && (
        <button
          key={`box-${nudge}`}
          className={`gift-box ${phase} ${locked ? "locked" : ""} ${nudge && locked ? "shake" : ""}`}
          onClick={openBox}
          aria-label={locked ? "The box of memories is locked until our anniversary" : "Open the box of memories"}
        >
          {locked && (
            <span className="box-padlock" aria-hidden="true">
              🔒
            </span>
          )}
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

      {locked && showGate && (
        <form key={`gate-${gateWrong}`} className={`gate-form ${gateWrong ? "shake" : ""}`} onSubmit={submitGate}>
          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            aria-label="Password"
            autoComplete="off"
            autoFocus
          />
          <button type="submit" className="btn ghost gate-go" aria-label="Unlock">
            →
          </button>
        </form>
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
