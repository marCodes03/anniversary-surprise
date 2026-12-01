import { useEffect, useState } from "react";
import { content } from "../content.js";
import { unlock } from "../vault.js";
import { sideCannons } from "../sideCannons.js";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "⌫", "0", "✓"];

export default function PinLock({ onUnlock }) {
  const { length, title, hint, wrong } = content.pin;
  const [pin, setPin] = useState("");
  const [state, setState] = useState("idle"); // idle | checking | wrong | right
  const [show, setShow] = useState(false);

  const press = (k) => {
    if (state === "right" || state === "checking") return;
    setState("idle");
    if (k === "⌫") setPin((p) => p.slice(0, -1));
    else if (k === "✓") check(pin);
    else if (pin.length < length) setPin((p) => p + k);
  };

  // The PIN is right only if it can decrypt the vault
  const check = async (value) => {
    if (value.length !== length) return;
    setState("checking");
    try {
      const vault = await unlock(value);
      setState("right");
      sideCannons();
      setTimeout(() => onUnlock(vault), 1600);
    } catch {
      setState("wrong");
      setTimeout(() => setPin(""), 600);
    }
  };

  useEffect(() => {
    if (pin.length === length) check(pin);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pin]);

  // Physical keyboard on desktop
  useEffect(() => {
    const onKey = (e) => {
      if (/^\d$/.test(e.key)) press(e.key);
      else if (e.key === "Backspace") press("⌫");
      else if (e.key === "Enter") press("✓");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const msg = { wrong, right: "Welcome, my love 💕", checking: "Checking…" }[state] || hint;

  return (
    <main className="screen pin-screen">
      <div className={`card glass pin-card ${state === "wrong" ? "shake" : ""}`}>
        <div className="big-emoji" aria-hidden="true">{state === "right" ? "💖" : "🔐"}</div>
        <p className="eyebrow">For {content.partnerName}</p>
        <h1 className="title">{title}</h1>
        <div className="pin-row">
          <div className={`pin-dots ${state} ${show ? "showing" : ""}`} aria-label={`${pin.length} of ${length} digits entered`}>
            {Array.from({ length }, (_, i) => (
              <span key={i} className={i < pin.length ? "filled" : ""}>
                {show && i < pin.length ? pin[i] : ""}
              </span>
            ))}
          </div>
          <button type="button" className="pin-eye" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide PIN" : "Show PIN"} aria-pressed={show}>
            {show ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.1A9.8 9.8 0 0112 5c5 0 9 4.5 10 7-.4 1-1.3 2.4-2.6 3.7M6.6 6.6C4.4 8 2.8 10.1 2 12c1 2.5 5 7 10 7 1.6 0 3.1-.4 4.4-1.1" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2 12c1-2.5 5-7 10-7s9 4.5 10 7c-1 2.5-5 7-10 7S3 14.5 2 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        </div>
        <p className="pin-msg" role="status">{msg}</p>
        <div className="keypad">
          {KEYS.map((k) => (
            <button key={k} className={`pad ${k === "✓" ? "ok" : ""}`} onClick={() => press(k)} aria-label={k === "⌫" ? "Delete" : k === "✓" ? "Enter" : k}>
              {k}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
