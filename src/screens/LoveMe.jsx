import { useRef, useState } from "react";
import { content } from "../content.js";
import { useToast } from "../components/Toast.jsx";
import { sideCannons } from "../sideCannons.js";

export default function LoveMe({ onYes }) {
  const toast = useToast();
  const area = useRef(null);
  const noBtn = useRef(null);
  const yesBtn = useRef(null);
  const [tries, setTries] = useState(0);
  const [pos, setPos] = useState(null);
  const [yesScale, setYesScale] = useState(1);
  const reactions = content.loveMe.noReactions;
  const gone = tries > reactions.length;

  // Move the No button to a random spot that stays inside the play area,
  // so it never disappears off the edge of a phone screen.
  const lastDodge = useRef(0);
  const dodge = () => {
    // hover + click can both fire for one attempt; count it once
    if (Date.now() - lastDodge.current < 400) return;
    lastDodge.current = Date.now();
    const box = area.current?.getBoundingClientRect();
    const btn = noBtn.current?.getBoundingClientRect();
    const yesBox = yesBtn.current?.getBoundingClientRect();
    if (box && btn && yesBox) {
      // Try a few random spots and keep the first that doesn't cover the Yes button
      // (with margin, since Yes grows each time).
      const pad = 14;
      let spot;
      for (let k = 0; k < 40; k++) {
        const left = Math.random() * Math.max(0, box.width - btn.width);
        const top = Math.random() * Math.max(0, box.height - btn.height);
        const x = box.left + left, y = box.top + top;
        const overlaps =
          x < yesBox.right + pad && x + btn.width > yesBox.left - pad &&
          y < yesBox.bottom + pad && y + btn.height > yesBox.top - pad;
        spot = { left, top };
        if (!overlaps) break;
      }
      setPos(spot);
    }
    const n = tries + 1;
    setTries(n);
    setYesScale((s) => Math.min(s + 0.12, 1.5));
    toast(reactions[Math.min(n - 1, reactions.length - 1)]);
  };

  const said = useRef(false);
  const yes = () => {
    if (said.current) return;
    said.current = true;
    toast(content.loveMe.afterYes);
    sideCannons();
    setTimeout(onYes, 2200);
  };

  return (
    <main className="screen love">
      <div className="card glass">
        <div className="big-emoji bounce" aria-hidden="true">🥺</div>
        <h1 className="title">{content.loveMe.question}</h1>
        <div className="love-area" ref={area}>
          <button ref={yesBtn} className="btn primary yes-btn" style={{ transform: `scale(${yesScale})` }} onClick={yes}>
            {content.loveMe.yes}
          </button>
          {!gone && (
            <button
              ref={noBtn}
              className={`btn ghost no-btn ${pos ? "" : "initial"}`}
              style={pos ? { left: pos.left, top: pos.top } : undefined}
              onPointerEnter={(e) => e.pointerType === "mouse" && dodge()}
              onClick={dodge}
            >
              {content.loveMe.no}
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
