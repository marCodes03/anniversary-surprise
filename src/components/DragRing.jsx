import { useRef, useState } from "react";

const PULL = 120; // px upward needed to pull the ring out of the box

// The ring sitting in the open box. Drag it up (touch or mouse) far enough and
// it flies out and calls onPulled; let go too early and it springs back.
// Enter or Space on the focused ring pulls it out too.
export default function DragRing({ onPulled }) {
  const start = useRef(null);
  const [drag, setDrag] = useState({ x: 0, y: 0 });
  const [state, setState] = useState("rest"); // rest | dragging | back | flying

  const fly = () => {
    if (state === "flying") return;
    setState("flying");
    setTimeout(onPulled, 550);
  };

  const onPointerDown = (e) => {
    if (state === "flying") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY };
    setState("dragging");
  };

  const onPointerMove = (e) => {
    if (state !== "dragging" || !start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = Math.min(0, e.clientY - start.current.y); // only upward
    setDrag({ x: dx * 0.4, y: dy });
    if (-dy >= PULL) {
      start.current = null;
      fly();
    }
  };

  const onPointerUp = () => {
    if (state !== "dragging") return;
    start.current = null;
    setState("back");
    setDrag({ x: 0, y: 0 });
  };

  const style =
    state === "flying"
      ? undefined
      : { transform: `translate(calc(-50% + ${drag.x}px), ${drag.y}px) scale(${1 + Math.min(-drag.y, PULL) / 400})` };

  return (
    <span
      role="button"
      tabIndex={0}
      aria-label="Pull the ring out of the box"
      className={`drag-ring ${state}`}
      style={style}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          fly();
        }
      }}
    >
      💍
    </span>
  );
}
