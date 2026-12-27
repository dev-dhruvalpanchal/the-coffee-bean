"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { menuItemById } from "@/lib/menu";

type StoreContextValue = {
  activeDishId: string | null;
  openDish: (id: string) => void;
  closeDish: () => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [activeDishId, setActiveDishId] = useState<string | null>(null);

  const openDish = useCallback((id: string) => {
    if (!menuItemById.has(id)) return;
    setActiveDishId(id);
  }, []);

  const closeDish = useCallback(() => setActiveDishId(null), []);

  const value = useMemo<StoreContextValue>(
    () => ({ activeDishId, openDish, closeDish }),
    [activeDishId, openDish, closeDish]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return context;
}
