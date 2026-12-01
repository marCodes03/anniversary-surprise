// Hand-drawn chibi parts for the sticker pack: heads, bodies and props,
// all flat colors in the site's yellow palette. Coordinates are centered on
// (0, 0) and placed with translate/scale by each sticker.
import { useRef } from "react";

export const C = {
  skin: "#ffe1c9",
  blush: "#ffa79c",
  eye: "#3d2a1a",
  mouth: "#b0603a",
  hairT: "#5b3b25",
  hairM: "#211b17",
  cap: "#e9d4a6",
  capDark: "#d6b97f",
  hoodie: "#f7ecd5",
  hoodieDark: "#e2cfa7",
  tee: "#2e2a28",
  gold: "#d4a017",
  yellow: "#ffcc1f",
  yellowDark: "#f5b700",
  brown: "#7a4b1f",
  red: "#c8283b",
  redDark: "#9c1a2b",
  white: "#ffffff",
  green: "#6aa84f",
};

// Every sticker: thick white die-cut outline (SVG filter) + soft shadow (CSS)
let uid = 0;
export function Sticker({ children, vb = "0 0 120 120" }) {
  const id = useRef(`stk-${++uid}`).current;
  return (
    <svg viewBox={vb} className="sticker-svg" aria-hidden="true" focusable="false">
      <defs>
        <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="4.5" result="grow" />
          <feFlood floodColor="#fff" />
          <feComposite in2="grow" operator="in" result="outline" />
          <feMerge>
            <feMergeNode in="outline" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter={`url(#${id})`}>{children}</g>
    </svg>
  );
}

const Eyes = ({ sleep, y = 4 }) =>
  sleep ? (
    <g stroke={C.eye} strokeWidth="2" strokeLinecap="round" fill="none">
      <path d={`M-12 ${y} Q-9 ${y + 3} -6 ${y}`} />
      <path d={`M6 ${y} Q9 ${y + 3} 12 ${y}`} />
    </g>
  ) : (
    <g>
      <circle cx="-9" cy={y} r="2.9" fill={C.eye} />
      <circle cx="9" cy={y} r="2.9" fill={C.eye} />
      <circle cx="-8" cy={y - 1.1} r="0.9" fill="#fff" />
      <circle cx="10" cy={y - 1.1} r="0.9" fill="#fff" />
    </g>
  );

const Cheeks = ({ spread = 15, y = 11, rx = 4.5 }) => (
  <g fill={C.blush} opacity="0.8">
    <ellipse cx={-spread} cy={y} rx={rx} ry="2.6" />
    <ellipse cx={spread} cy={y} rx={rx} ry="2.6" />
  </g>
);

const Cap = () => (
  <g>
    <path d="M-26 -7 C-27 -32 27 -32 26 -7 Z" fill={C.cap} />
    <path d="M-2 -9 Q20 -15 36 -6 Q22 -3 -2 -5 Z" fill={C.capDark} />
    <circle cx="0" cy="-29" r="2.2" fill={C.capDark} />
    <path d="M0 -29 L0 -8" stroke={C.capDark} strokeWidth="1.2" />
  </g>
);

// Tsuki: long wavy dark brown hair, optional beige cap
export function TsukiHead({ x = 0, y = 0, s = 1, cap = false, sleep = false, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      <path
        d="M-27 -6 C-32 10 -25 20 -31 32 C-35 40 -27 47 -19 44 C-14 48 -9 44 -8 38 L8 38 C9 44 14 48 19 44 C27 47 35 40 31 32 C25 20 32 10 27 -6 Z"
        fill={C.hairT}
      />
      <circle r="24" fill={C.skin} />
      {!cap && (
        <path
          d="M-25 -1 C-27 -22 -11 -31 0 -31 C13 -31 27 -22 25 -1 C21 -9 15 -13 7 -15 C3 -9 -6 -6 -14 -9 C-18 -5 -21 -3 -25 -1 Z"
          fill={C.hairT}
        />
      )}
      {cap && <path d="M-25 -2 C-24 -9 -18 -12 -10 -11 C-4 -8 4 -8 10 -11 C18 -12 24 -9 25 -2 C20 -6 12 -7 0 -6 C-12 -7 -20 -6 -25 -2 Z" fill={C.hairT} />}
      {cap && <Cap />}
      <Eyes sleep={sleep} />
      <Cheeks />
      <path d="M-3 12 Q0 15 3 12" stroke={C.mouth} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </g>
  );
}

// Marco: short black hair with a fringe, round thin gold glasses, chubby cheeks
export function MarcoHead({ x = 0, y = 0, s = 1, cap = false, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      <ellipse rx="26" ry="24" fill={C.skin} />
      {!cap && (
        <path
          d="M-26 0 C-29 -24 -12 -31 1 -31 C16 -31 29 -22 26 0 C23 -7 19 -11 13 -12 C9 -8 3 -8 -1 -12 C-6 -8 -13 -7 -18 -10 C-21 -6 -24 -3 -26 0 Z"
          fill={C.hairM}
        />
      )}
      {cap && <path d="M-26 -1 C-25 -9 -18 -12 -10 -10 C-4 -7 4 -7 10 -10 C18 -12 25 -9 26 -1 C20 -6 12 -6 0 -5 C-12 -6 -20 -6 -26 -1 Z" fill={C.hairM} />}
      {cap && <Cap />}
      <Eyes y={3} />
      <g stroke={C.gold} strokeWidth="1.8" fill="#fff" fillOpacity="0.25">
        <circle cx="-9" cy="3" r="7.2" />
        <circle cx="9" cy="3" r="7.2" />
        <path d="M-1.8 2 Q0 0.5 1.8 2" fill="none" />
      </g>
      <Cheeks spread={17} y={13} rx={5.2} />
      <path d="M-4 12 Q0 16.5 4 12" stroke={C.mouth} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </g>
  );
}

const bodyPath = "M-17 0 Q-23 3 -24 26 Q-24 31 -19 31 L19 31 Q24 31 24 26 Q23 3 17 0 Z";

export function TsukiBody({ x = 0, y = 0, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={bodyPath} fill={C.hoodie} />
      <path d="M-12 18 L12 18 L10 27 L-10 27 Z" fill={C.hoodieDark} opacity="0.7" />
      <g stroke={C.hoodieDark} strokeWidth="1.6" strokeLinecap="round">
        <path d="M-4 3 L-5 12" />
        <path d="M4 3 L5 12" />
      </g>
    </g>
  );
}

export function MarcoBody({ x = 0, y = 0, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={bodyPath} fill={C.tee} />
      <path d="M-6 1 Q0 6 6 1" stroke="#4a4441" strokeWidth="1.6" fill="none" />
    </g>
  );
}

export const Hand = ({ x, y, r = 5 }) => <circle cx={x} cy={y} r={r} fill={C.skin} />;

// Heart centered on (0,0), about 20 units wide at s = 1
export const Heart = ({ x = 0, y = 0, s = 1, fill = C.red }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M0 8 C-13 -1 -12 -11 -5 -11 C-2 -11 0 -8 0 -6 C0 -8 2 -11 5 -11 C12 -11 13 -1 0 8 Z"
    fill={fill}
  />
);

export const Sunflower = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 12 }, (_, i) => (
      <ellipse key={i} cx="0" cy="-10" rx="3.6" ry="7.5" fill={i % 2 ? C.yellowDark : C.yellow} transform={`rotate(${i * 30})`} />
    ))}
    <circle r="6.5" fill={C.brown} />
    <circle cx="-2" cy="-2" r="1.2" fill="#9c6a35" />
    <circle cx="2" cy="1.5" r="1.2" fill="#9c6a35" />
  </g>
);

export const Sparkle = ({ x, y, s = 1, fill = C.yellowDark }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -6 Q1 -1 6 0 Q1 1 0 6 Q-1 1 -6 0 Q-1 -1 0 -6 Z" fill={fill} />
);
