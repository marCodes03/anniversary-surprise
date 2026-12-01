import { useMemo } from "react";

// Decorative hearts drifting up the background.
export default function FloatingHearts({ count = 14 }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 12 + Math.random() * 18,
        duration: 9 + Math.random() * 10,
        delay: -Math.random() * 18,
        glyph: ["❤", "♡", "✿"][i % 3],
      })),
    [count]
  );
  return (
    <div className="hearts" aria-hidden="true">
      {hearts.map((h) => (
        <span
          key={h.id}
          style={{
            left: `${h.left}%`,
            fontSize: h.size,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
          }}
        >
          {h.glyph}
        </span>
      ))}
    </div>
  );
}
