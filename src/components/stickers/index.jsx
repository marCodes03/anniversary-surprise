// The Marco & Tsuki kawaii sticker pack (hand-made inline SVG).
import { C, Hand, Heart, MarcoBody, MarcoHead, Sparkle, Sticker, Sunflower, TsukiBody, TsukiHead } from "./parts.jsx";

export function TsukiSunflower() {
  return (
    <Sticker>
      <path d="M90 74 Q86 90 84 104" stroke={C.green} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M87 92 Q96 86 100 92 Q94 96 87 92 Z" fill={C.green} />
      <TsukiBody x={56} y={68} />
      <TsukiHead x={56} y={46} />
      <Sunflower x={90} y={66} s={0.95} />
      <Hand x={86} y={84} />
    </Sticker>
  );
}

export function MarcoPeace() {
  return (
    <Sticker>
      <MarcoBody x={56} y={68} />
      <MarcoHead x={56} y={46} />
      <g transform="translate(92 66)">
        <rect x="-6" y="-17" width="4.6" height="13" rx="2.3" fill={C.skin} transform="rotate(-14)" />
        <rect x="1.4" y="-17" width="4.6" height="13" rx="2.3" fill={C.skin} transform="rotate(12)" />
        <circle r="6" fill={C.skin} />
      </g>
      <Sparkle x={100} y={30} s={1.2} />
      <Sparkle x={22} y={26} s={0.8} />
    </Sticker>
  );
}

export function Hug() {
  return (
    <Sticker vb="0 0 140 120">
      <TsukiBody x={52} y={70} s={0.95} />
      <MarcoBody x={88} y={70} s={0.95} />
      <TsukiHead x={54} y={50} s={0.9} rotate={8} />
      <MarcoHead x={86} y={50} s={0.9} rotate={-8} />
      <path d="M40 84 Q70 94 98 82" stroke={C.skin} strokeWidth="7" fill="none" strokeLinecap="round" />
      <Heart x={70} y={16} s={1.1} />
      <Heart x={100} y={14} s={0.5} fill={C.yellowDark} />
    </Sticker>
  );
}

export function MatchingCaps() {
  return (
    <Sticker vb="0 0 140 110">
      <path d="M22 100 Q30 78 50 78 Q66 78 72 100 Z" fill={C.hoodie} />
      <path d="M70 100 Q76 78 92 78 Q112 78 120 100 Z" fill={C.tee} />
      <TsukiHead x={48} y={56} s={0.95} cap />
      <MarcoHead x={94} y={56} s={0.95} cap />
      <Sparkle x={72} y={18} s={1.1} />
    </Sticker>
  );
}

export function TsukiAsleep() {
  return (
    <Sticker>
      <TsukiHead x={58} y={58} s={0.95} sleep rotate={-18} />
      <g>
        <path d="M14 82 Q36 74 60 84 L60 104 Q36 96 14 102 Z" fill="#fff" />
        <path d="M106 82 Q84 74 60 84 L60 104 Q84 96 106 102 Z" fill="#fffaf0" />
        <path d="M60 84 L60 104" stroke={C.hoodieDark} strokeWidth="1.5" />
        <g stroke="#e8dcc0" strokeWidth="1.4" strokeLinecap="round">
          <path d="M22 88 Q36 83 52 88" />
          <path d="M22 94 Q36 89 52 94" />
          <path d="M68 88 Q84 83 98 88" />
          <path d="M68 94 Q84 89 98 94" />
        </g>
      </g>
      <text x="86" y="34" fontSize="15" fontWeight="800" fill={C.yellowDark} fontFamily="Nunito, sans-serif">z</text>
      <text x="96" y="22" fontSize="11" fontWeight="800" fill={C.yellowDark} fontFamily="Nunito, sans-serif">z</text>
    </Sticker>
  );
}

export function MarcoDelivery() {
  return (
    <Sticker>
      <MarcoBody x={60} y={68} />
      <MarcoHead x={60} y={46} />
      {/* donut */}
      <g transform="translate(22 76)">
        <circle r="12" fill="#e8a854" />
        <path d="M-11 -2 Q-10 -11 0 -11 Q10 -11 11 -2 Q8 3 4 0 Q0 4 -4 0 Q-8 3 -11 -2 Z" fill="#ff9fb3" />
        <circle r="4" fill="#fff" />
        <g stroke="#fff" strokeWidth="1.6" strokeLinecap="round">
          <path d="M-6 -7 l2 -1" />
          <path d="M5 -8 l1 2" />
        </g>
      </g>
      <Hand x={32} y={84} />
      {/* ice cream */}
      <g transform="translate(98 70)">
        <path d="M-8 2 L0 22 L8 2 Z" fill="#e3a857" />
        <circle cx="0" cy="-3" r="8.5" fill="#fff3c4" />
        <circle cx="-3" cy="-6" r="2" fill={C.yellowDark} />
      </g>
      <Hand x={90} y={84} />
    </Sticker>
  );
}

export function Ramen() {
  return (
    <Sticker vb="0 0 140 120">
      <TsukiHead x={46} y={50} s={0.75} />
      <MarcoHead x={94} y={50} s={0.75} />
      <path d="M96 30 L120 92" stroke="#c9915a" strokeWidth="3" strokeLinecap="round" />
      <path d="M104 28 L124 90" stroke="#c9915a" strokeWidth="3" strokeLinecap="round" />
      <path d="M16 76 L124 76 Q120 108 70 108 Q20 108 16 76 Z" fill={C.red} />
      <path d="M16 76 L124 76 Q123 82 120 86 L20 86 Q17 82 16 76 Z" fill={C.redDark} />
      <path d="M28 80 Q34 74 40 80 Q46 74 52 80 Q58 74 64 80 Q70 74 76 80 Q82 74 88 80 Q94 74 100 80 Q106 74 112 80" stroke={C.yellow} strokeWidth="3" fill="none" />
      <ellipse cx="44" cy="74" rx="8" ry="5" fill="#fff" />
      <ellipse cx="44" cy="74" rx="3.5" ry="2.5" fill={C.yellowDark} />
      <g fill="#fff" opacity="0.9">
        <path d="M60 96 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0" />
        <path d="M76 96 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0" />
      </g>
      <Heart x={70} y={22} s={0.7} />
    </Sticker>
  );
}

export function TeddyBear() {
  const fur = "#b97a45";
  const light = "#e6b98a";
  return (
    <Sticker>
      <circle cx="36" cy="26" r="11" fill={fur} />
      <circle cx="84" cy="26" r="11" fill={fur} />
      <circle cx="36" cy="26" r="5.5" fill={light} />
      <circle cx="84" cy="26" r="5.5" fill={light} />
      <ellipse cx="60" cy="86" rx="28" ry="24" fill={fur} />
      <ellipse cx="60" cy="90" rx="15" ry="13" fill={light} />
      <circle cx="34" cy="104" r="9" fill={fur} />
      <circle cx="86" cy="104" r="9" fill={fur} />
      <circle cx="60" cy="46" r="27" fill={fur} />
      <ellipse cx="60" cy="56" rx="11" ry="8.5" fill={light} />
      <ellipse cx="60" cy="52" rx="4" ry="3" fill={C.eye} />
      <path d="M57 58 Q60 61 63 58" stroke={C.eye} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <circle cx="49" cy="42" r="3" fill={C.eye} />
      <circle cx="71" cy="42" r="3" fill={C.eye} />
      <ellipse cx="42" cy="52" rx="4" ry="2.4" fill={C.blush} opacity="0.8" />
      <ellipse cx="78" cy="52" rx="4" ry="2.4" fill={C.blush} opacity="0.8" />
      <path d="M60 70 L48 64 L48 76 Z M60 70 L72 64 L72 76 Z" fill={C.yellowDark} />
      <circle cx="60" cy="70" r="3.5" fill={C.yellow} />
    </Sticker>
  );
}

export function CrownSnowman() {
  const line = "#e4d8bf";
  return (
    <Sticker>
      <ellipse cx="60" cy="86" rx="26" ry="24" fill="#fff" stroke={line} strokeWidth="2" />
      <circle cx="60" cy="46" r="22" fill="#fff" stroke={line} strokeWidth="2" />
      <path d="M38 64 Q60 74 82 64 L84 70 Q60 80 36 70 Z" fill={C.red} />
      <path d="M70 68 L78 88 L70 86 Z" fill={C.redDark} />
      {/* crown */}
      <path d="M44 28 L46 14 L53 22 L60 10 L67 22 L74 14 L76 28 Z" fill="#fff" stroke={line} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="46" cy="13" r="3" fill="#fff" stroke={line} strokeWidth="1.5" />
      <circle cx="60" cy="9" r="3" fill="#fff" stroke={line} strokeWidth="1.5" />
      <circle cx="74" cy="13" r="3" fill="#fff" stroke={line} strokeWidth="1.5" />
      {/* face: looking up, surprised */}
      <circle cx="52" cy="42" r="3.6" fill="#fff" stroke="#3555c4" strokeWidth="1.6" />
      <circle cx="68" cy="42" r="3.6" fill="#fff" stroke="#3555c4" strokeWidth="1.6" />
      <circle cx="52" cy="40.5" r="1.6" fill="#3555c4" />
      <circle cx="68" cy="40.5" r="1.6" fill="#3555c4" />
      <path d="M58 48 L62 48 L60 56 Z" fill="#ff8c42" />
      <ellipse cx="60" cy="60" rx="2.4" ry="2" fill={C.red} />
      <circle cx="60" cy="84" r="2.4" fill={line} />
      <circle cx="60" cy="96" r="2.4" fill={line} />
    </Sticker>
  );
}

export function RingBox() {
  return (
    <Sticker>
      <path d="M26 54 Q26 34 60 34 Q94 34 94 54 Z" fill={C.red} />
      <path d="M32 52 Q34 40 60 40 Q86 40 88 52 Z" fill="#2a1a1f" />
      <rect x="22" y="58" width="76" height="44" rx="10" fill={C.red} />
      <rect x="30" y="58" width="60" height="22" rx="8" fill="#2a1a1f" />
      <path d="M22 70 L98 70" stroke={C.redDark} strokeWidth="2" />
      <ellipse cx="60" cy="70" rx="12" ry="10" fill="none" stroke={C.gold} strokeWidth="4" />
      <path d="M53 58 L60 50 L67 58 L60 64 Z" fill="#dff4ff" stroke="#9bd3ee" strokeWidth="1.4" />
      <Heart x={60} y={20} s={0.9} />
      <Sparkle x={86} y={22} s={0.9} />
      <Sparkle x={32} y={26} s={0.7} />
    </Sticker>
  );
}

export const STICKERS = {
  sunflower: TsukiSunflower,
  peace: MarcoPeace,
  hug: Hug,
  caps: MatchingCaps,
  asleep: TsukiAsleep,
  delivery: MarcoDelivery,
  ramen: Ramen,
  teddy: TeddyBear,
  snowman: CrownSnowman,
  ring: RingBox,
};
