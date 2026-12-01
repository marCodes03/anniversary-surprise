import { useState } from "react";
import Screen from "../components/Screen.jsx";
import SongPlayer from "../components/SongPlayer.jsx";
import { useVault } from "../VaultContext.jsx";

// Our memorable songs as little vinyl players (list lives in private/songs.js).
// Only one plays at a time.
export default function Songs({ onBack, onDone }) {
  const songs = useVault().data.songs || [];
  const [active, setActive] = useState(null);

  return (
    <Screen title="Our songs" subtitle="The songs that remind me of us. Press play 🎧" onBack={onBack}>
      <div className="songs">
        {songs.map((s, i) => (
          <SongPlayer key={s.spotify} song={s} index={i} active={active === i} onPlay={setActive} />
        ))}
      </div>
      <button
        className="btn primary"
        onClick={() => {
          onDone();
          onBack();
        }}
      >
        Next gift →
      </button>
    </Screen>
  );
}
