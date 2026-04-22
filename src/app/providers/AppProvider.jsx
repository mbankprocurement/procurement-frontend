import { createContext, useContext, useState, useCallback } from "react";

const AppContext = createContext(null);

const PRICE_HIDDEN_KEY = "priceHidden";

export function AppProvider({ children, initialCurrentUser = null }) {
  const [currentUser, setCurrentUser] = useState(initialCurrentUser);
  const [priceHidden, setPriceHiddenState] = useState(() => {
    const stored = localStorage.getItem(PRICE_HIDDEN_KEY);
    return stored === "true";
  });

  const setPriceHidden = useCallback((value) => {
    setPriceHiddenState(value);
    localStorage.setItem(PRICE_HIDDEN_KEY, String(value));
  }, []);

  const value = {
    currentUser,
    setCurrentUser,
    isAuthenticated: Boolean(currentUser),
    priceHidden,
    setPriceHidden,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppContext must be used inside AppProvider");
  }
  return ctx;
}
