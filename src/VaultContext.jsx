import { createContext, useContext } from "react";

// { key, data: { poems, letter, photos } } once the PIN is right
export const VaultContext = createContext(null);
export const useVault = () => useContext(VaultContext);
