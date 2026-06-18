export const countryMeta: Record<string, { name: string; flag: string; currency: string; symbol: string; rate: number }> = {
  PE: { name: "Perú", flag: "🇵🇪", currency: "PEN", symbol: "S/", rate: 1 },
  CL: { name: "Chile", flag: "🇨🇱", currency: "CLP", symbol: "$", rate: 250 },
  CO: { name: "Colombia", flag: "🇨🇴", currency: "COP", symbol: "$", rate: 1100 },
  MX: { name: "México", flag: "🇲🇽", currency: "MXN", symbol: "$", rate: 4.8 },
  PY: { name: "Paraguay", flag: "🇵🇾", currency: "PYG", symbol: "₲", rate: 2000 },
};

export function money(n: number, country = "PE"): string {
  const m = countryMeta[country] ?? countryMeta.PE;
  const v = n;
  return `${m.symbol} ${v.toLocaleString("es-PE", { minimumFractionDigits: m.currency === "PYG" || m.currency === "CLP" ? 0 : 2, maximumFractionDigits: m.currency === "PYG" || m.currency === "CLP" ? 0 : 2 })}`;
}

export function usd(n: number): string {
  return `US$ ${n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export function num(n: number): string {
  return n.toLocaleString("es-PE");
}

export function pct(n: number): string {
  return `${n > 0 ? "+" : ""}${n.toFixed(1)}%`;
}

export function dateFmt(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" });
}

export function daysUntil(iso: string): number {
  const today = new Date("2026-06-18T00:00:00");
  const d = new Date(iso + "T00:00:00");
  return Math.round((d.getTime() - today.getTime()) / 86400000);
}

export function initials(name: string): string {
  return name.split(" ").filter(Boolean).slice(0, 2).map((s) => s[0]).join("").toUpperCase();
}
