"use client";

import { createContext, useContext, useMemo, useState, useCallback } from "react";
import { equipment, filterEquipment, type Equipment } from "@/lib/equipment";

interface SiteContextValue {
  query: string;
  setQuery: (q: string) => void;
  results: Equipment[];
  selected: string[];
  isSelected: (id: string) => boolean;
  toggle: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  selectedItems: Equipment[];
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  const results = useMemo(() => filterEquipment(query), [query]);

  const isSelected = useCallback((id: string) => selected.includes(id), [selected]);

  const toggle = useCallback((id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  const remove = useCallback((id: string) => {
    setSelected((prev) => prev.filter((x) => x !== id));
  }, []);

  const clear = useCallback(() => setSelected([]), []);

  const selectedItems = useMemo(
    () => equipment.filter((e) => selected.includes(e.id)),
    [selected]
  );

  const value: SiteContextValue = {
    query,
    setQuery,
    results,
    selected,
    isSelected,
    toggle,
    remove,
    clear,
    selectedItems,
  };

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used within SiteProvider");
  return ctx;
}
