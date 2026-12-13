"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { INITIAL_ROCKS } from "@/data/rocks";
import { todayChile } from "@/lib/format";

const KEY = "rockdex_rocks_v1";
const Ctx = createContext(null);

// Estado global de rocas: parte del catalogo inicial y se guarda en localStorage
export function RocksProvider({ children }) {
  const [rocks, setRocks] = useState(INITIAL_ROCKS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setRocks(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(KEY, JSON.stringify(rocks)); } catch {}
  }, [rocks, ready]);

  const addRock = (data) =>
    setRocks((prev) => {
      const id = prev.reduce((m, r) => Math.max(m, r.id), 0) + 1;
      return [...prev, { ...data, id, registeredAt: todayChile() }];
    });
  const updateRock = (id, data) => setRocks((prev) => prev.map((r) => (r.id === id ? { ...r, ...data } : r)));
  const deleteRock = (id) => setRocks((prev) => prev.filter((r) => r.id !== id));
  const resetRocks = () => setRocks(INITIAL_ROCKS);

  return <Ctx.Provider value={{ rocks, addRock, updateRock, deleteRock, resetRocks }}>{children}</Ctx.Provider>;
}

export const useRocks = () => useContext(Ctx);
