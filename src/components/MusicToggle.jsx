import { useEffect, useRef, useState } from "react";

export default function MusicToggle({ src }) {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => () => audio.current?.pause(), []);
  if (!src) return null;

  const toggle = async () => {
    if (!audio.current) {
      audio.current = new Audio(src);
      audio.current.loop = true;
    }
    if (playing) {
      audio.current.pause();
      setPlaying(false);
    } else {
      try {
        await audio.current.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  return (
    <button className="music-toggle" onClick={toggle} aria-label={playing ? "Pause music" : "Play music"}>
      {playing ? "♫ on" : "♪ off"}
    </button>
  );
}
