"use client";
import { createContext, useContext, useMemo, useState } from "react";
import { infer, type Result } from "./fis";

type Ctx = { d: number; v: number; setD: (d: number) => void; setV: (v: number) => void; set: (d: number, v: number) => void; r: Result };

const FisContext = createContext<Ctx | null>(null);

export const EXAMPLE = { d: 12, v: 70 };

export function FisProvider({ children }: { children: React.ReactNode }) {
  const [d, setD] = useState(EXAMPLE.d);
  const [v, setV] = useState(EXAMPLE.v);
  const r = useMemo(() => infer(d, v), [d, v]);
  const value = useMemo(() => ({ d, v, setD, setV, set: (a: number, b: number) => { setD(a); setV(b); }, r }), [d, v, r]);
  return <FisContext.Provider value={value}>{children}</FisContext.Provider>;
}

export function useFis() {
  const c = useContext(FisContext);
  if (!c) throw new Error("useFis outside FisProvider");
  return c;
}
