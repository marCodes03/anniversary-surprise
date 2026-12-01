import { useEffect, useState } from "react";
import { useVault } from "../VaultContext.jsx";
import { image } from "../vault.js";
import Media from "./Media.jsx";

// Decrypts one photo from the vault and shows it (placeholder while loading).
export default function VaultImage({ id, alt, onReady, onClick }) {
  const vault = useVault();
  const [src, setSrc] = useState("");

  useEffect(() => {
    let alive = true;
    if (id && vault) {
      image(vault.key, id).then((url) => {
        if (alive) {
          setSrc(url);
          onReady?.(url);
        }
      });
    }
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, vault]);

  return <Media src={src} alt={alt} onClick={onClick ? () => src && onClick(src) : undefined} />;
}
