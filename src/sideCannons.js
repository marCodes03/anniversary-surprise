// "Side Cannons" confetti, the same effect as Magic UI's confetti demo
// (https://magicui.design/docs/components/confetti), built on canvas-confetti,
// with yellow and orange colors.
import confetti from "canvas-confetti";

const COLORS = ["#ffd23f", "#f5b700", "#ffe58a", "#ff8c42", "#ffb000", "#fff3b0"];

export function sideCannons(durationMs = 3000) {
  const end = Date.now() + durationMs;
  const frame = () => {
    if (Date.now() > end) return;
    const shared = { particleCount: 2, spread: 55, startVelocity: 60, colors: COLORS, disableForReducedMotion: true, zIndex: 100 };
    confetti({ ...shared, angle: 60, origin: { x: 0, y: 0.5 } });
    confetti({ ...shared, angle: 120, origin: { x: 1, y: 0.5 } });
    requestAnimationFrame(frame);
  };
  frame();
}
