import { useState } from "react";
import { STICKERS } from "./stickers/index.jsx";

// Which stickers decorate each screen (none on the PIN screen).
// Wide screens: up to 5 in the side margins. Phones and tablets: one small
// sticker in the top-right corner and two in the bottom padding.
const SETS = {
  love: ["hug", "sunflower", "peace", "teddy"],
  box: ["caps", "ring", "delivery", "snowman", "sunflower"],
  poems: ["asleep", "sunflower", "hug", "teddy"],
  photos: ["caps", "ramen", "peace", "snowman"],
  songs: ["hug", "peace", "sunflower", "delivery"],
  rate: ["delivery", "peace", "asleep", "teddy"],
  game: ["teddy", "ring", "snowman", "peace"],
  letter: ["hug", "sunflower", "ring", "asleep"],
};
const SLOTS = ["l1", "r1", "l2", "r2", "l3"];
const TILT = [-8, 7, 5, -6, -4];

function Item({ name, className, i = 0 }) {
  const Art = STICKERS[name];
  const [wiggle, setWiggle] = useState(false);
  return (
    <span
      className={`stk ${className} ${wiggle ? "wiggle" : ""}`}
      style={{ "--r": `${TILT[i % TILT.length]}deg`, "--i": i }}
      onClick={() => {
        setWiggle(true);
        setTimeout(() => setWiggle(false), 650);
      }}
    >
      <Art />
    </span>
  );
}

export default function Stickers({ screen }) {
  const set = SETS[screen];
  if (!set) return null;
  return (
    <div className="stickers" aria-hidden="true">
      <div className="stickers-side">
        {set.map((name, i) => (
          <Item key={name} name={name} i={i} className={`stk-${SLOTS[i]}`} />
        ))}
      </div>
      <div className="stickers-mobile">
        <Item name={set[0]} className="stk-corner" />
        <div className="stk-strip">
          {set.slice(1, 3).map((name, i) => (
            <Item key={name} name={name} i={i + 1} className="" />
          ))}
        </div>
      </div>
    </div>
  );
}
