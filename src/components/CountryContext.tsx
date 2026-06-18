"use client";
import { createContext, useContext, useState, ReactNode } from "react";

type Ctx = { country: string; setCountry: (c: string) => void };
const CountryCtx = createContext<Ctx>({ country: "ALL", setCountry: () => {} });

export function CountryProvider({ children }: { children: ReactNode }) {
  const [country, setCountry] = useState("ALL");
  return <CountryCtx.Provider value={{ country, setCountry }}>{children}</CountryCtx.Provider>;
}

export const useCountry = () => useContext(CountryCtx);
