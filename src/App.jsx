import { useCallback, useEffect, useState } from "react";
import { content } from "./content.js";
import { loadProgress, saveProgress, clearProgress, clearGateBypass } from "./storage.js";
import { VaultContext } from "./VaultContext.jsx";
import { restore, forget } from "./vault.js";
import { ToastProvider } from "./components/Toast.jsx";
import FloatingHearts from "./components/FloatingHearts.jsx";
import MusicToggle from "./components/MusicToggle.jsx";
import Stickers from "./components/Stickers.jsx";
import PinLock from "./screens/PinLock.jsx";
import LoveMe from "./screens/LoveMe.jsx";
import MemoryBox, { CARDS } from "./screens/MemoryBox.jsx";
import Poems from "./screens/Poems.jsx";
import Photos from "./screens/Photos.jsx";
import Songs from "./screens/Songs.jsx";
import RateMe from "./screens/RateMe.jsx";
import ClawGame from "./screens/ClawGame.jsx";
import Letter from "./screens/Letter.jsx";

// Single-page app with hash navigation: no router, so refreshing on
// GitHub Pages never 404s, and the current screen survives a reload.
const SCREENS = ["pin", "love", "box", ...CARDS.map((c) => c.id)];

function screenFromHash() {
  const h = window.location.hash.replace("#", "");
  return SCREENS.includes(h) ? h : "pin";
}

// Wipe the saved progress and key (she went Back to the PIN)
function resetSaved() {
  forget();
  clearProgress();
  clearGateBypass();
}

// After a refresh, the PIN entry in the history belongs to the old page, so
// pressing Back to it loads the page again instead of firing "hashchange".
// A back/forward load that lands on the PIN still counts as going Back.
if (performance.getEntriesByType?.("navigation")[0]?.type === "back_forward" && screenFromHash() === "pin") {
  resetSaved();
}

export default function App() {
  const [screen, setScreen] = useState(screenFromHash);
  const [progress, setProgress] = useState(loadProgress);
  const [vault, setVault] = useState(null);
  const [restoring, setRestoring] = useState(() => !!loadProgress().unlocked);

  // After a refresh (or reopening the link), reopen the vault with the key
  // saved on this device and continue where she left off.
  useEffect(() => {
    if (!restoring) return;
    restore().then((v) => {
      if (v) {
        setVault(v);
        if (screenFromHash() === "pin") {
          const last = loadProgress().last || "box";
          history.replaceState(null, "", "#" + last);
          setScreen(last);
        }
      } else {
        clearProgress();
        clearGateBypass();
        setProgress({});
      }
      setRestoring(false);
    });
  }, [restoring]);

  // Going Back to the PIN screen resets the whole surprise
  useEffect(() => {
    const reset = () => {
      resetSaved();
      setVault(null);
      setProgress({});
    };
    const onHash = () => {
      const s = screenFromHash();
      if (s === "pin") reset();
      setScreen(s);
    };
    // Page brought back from the browser's back/forward cache onto the PIN
    const onShow = (e) => {
      if (e.persisted && screenFromHash() === "pin") {
        reset();
        setScreen("pin");
      }
    };
    window.addEventListener("hashchange", onHash);
    window.addEventListener("pageshow", onShow);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("pageshow", onShow);
    };
  }, []);

  const go = useCallback((id) => {
    window.location.hash = id === "pin" ? "" : id;
    setScreen(id);
    window.scrollTo({ top: 0 });
  }, []);

  const complete = useCallback((id) => {
    setProgress((p) => {
      if (p[id]) return p; // already done: same object, so no re-render loop
      return { ...p, [id]: true };
    });
  }, []);

  // Guards: nothing opens before the PIN, and cards open in order
  let current = screen;
  if (!progress.unlocked || !vault) current = "pin";
  else {
    const i = CARDS.findIndex((c) => c.id === screen);
    if (i > 0 && !progress[CARDS[i - 1].id]) current = "box";
  }
  const toBox = () => go("box");

  // Remember progress and the current screen while she's inside
  useEffect(() => {
    if (vault && current !== "pin") saveProgress({ ...progress, last: current });
  }, [vault, current, progress]);

  // The PIN screen always sits at the bare URL, so going back to it from
  // "Do you love me?" lands on the PIN and resets everything.
  useEffect(() => {
    if (!restoring && current === "pin" && window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
      setScreen("pin");
    }
  }, [current, restoring]);

  let view;
  switch (current) {
    case "love":
      view = <LoveMe onYes={() => go("box")} />;
      break;
    case "box":
      view = <MemoryBox progress={progress} onOpen={go} onBoxOpened={() => complete("boxOpened")} />;
      break;
    case "poems":
      view = <Poems onBack={toBox} onDone={() => complete("poems")} />;
      break;
    case "photos":
      view = <Photos onBack={toBox} onDone={() => complete("photos")} />;
      break;
    case "songs":
      view = <Songs onBack={toBox} onDone={() => complete("songs")} />;
      break;
    case "rate":
      view = <RateMe onBack={toBox} onDone={() => complete("rate")} />;
      break;
    case "game":
      view = <ClawGame onBack={toBox} onDone={() => complete("game")} />;
      break;
    case "letter":
      view = <Letter onBack={toBox} onDone={() => complete("letter")} />;
      break;
    default:
      view = (
        <PinLock
          onUnlock={(v) => {
            // Every PIN entry starts a completely fresh run: no old progress,
            // no countdown bypass (unlock() has just saved the new vault key).
            clearProgress();
            clearGateBypass();
            setProgress({ unlocked: true });
            setVault(v);
            go("love");
          }}
        />
      );
  }

  if (restoring) return <div className="screen" aria-busy="true" />;

  return (
    <VaultContext.Provider value={vault}>
    <ToastProvider>
      <FloatingHearts />
      <MusicToggle src={content.music} />
      <div key={current} className="fade-in">
        {view}
      </div>
      <Stickers key={`stk-${current}`} screen={current} />
    </ToastProvider>
    </VaultContext.Provider>
  );
}
