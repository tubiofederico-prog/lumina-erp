"use client";
import clsx from "clsx";
import Link from "next/link";
import { ReactNode } from "react";

// ---------------------------------------------------------------------------
// Badge
// ---------------------------------------------------------------------------
const badgeTones: Record<string, string> = {
  green: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  red: "bg-rose-50 text-rose-700 ring-rose-600/20",
  amber: "bg-amber-50 text-amber-700 ring-amber-600/20",
  blue: "bg-brand-50 text-brand-700 ring-brand-600/20",
  violet: "bg-violet-50 text-violet-700 ring-violet-600/20",
  cyan: "bg-cyan-50 text-cyan-700 ring-cyan-600/20",
  gray: "bg-ink-100 text-ink-600 ring-ink-300/40",
};

export function Badge({ children, tone = "gray", dot }: { children: ReactNode; tone?: keyof typeof badgeTones; dot?: boolean }) {
  return (
    <span className={clsx("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset", badgeTones[tone])}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

export const statusTone: Record<string, keyof typeof badgeTones> = {
  activo: "green", pagada: "green", entregado: "green", operativo: "green", Recepcionado: "green", Ganada: "green", alta: "green",
  pendiente: "amber", parcial: "amber", confirmado: "blue", preparado: "blue", media: "amber", "expansión": "violet", "En tránsito": "blue", potencial: "cyan",
  vencida: "red", moroso: "red", inactivo: "gray", baja: "red", "crítica": "red", "crítico": "red", incidencia: "red", suspendido: "red", Perdida: "red",
  despachado: "violet", facturado: "cyan", consignación: "violet", piloto: "cyan", "en ruta": "blue", "preparación": "amber",
};

export function StatusBadge({ value }: { value: string }) {
  const tone = statusTone[value] ?? "gray";
  return <Badge tone={tone} dot>{value[0].toUpperCase() + value.slice(1)}</Badge>;
}

// ---------------------------------------------------------------------------
// Card
// ---------------------------------------------------------------------------
export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={clsx("card", className)}>{children}</div>;
}

export function CardHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-3">
      <div>
        <h3 className="text-base font-semibold text-ink-900">{title}</h3>
        {subtitle && <p className="text-sm text-ink-500 mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// ---------------------------------------------------------------------------
// KPI / Stat card
// ---------------------------------------------------------------------------
export function Stat({ label, value, delta, icon, tone = "blue", href }: { label: string; value: string; delta?: string; icon?: ReactNode; tone?: keyof typeof badgeTones; href?: string }) {
  const inner = (
    <div className="card p-5 hover:shadow-pop transition-shadow group">
      <div className="flex items-start justify-between">
        <span className="text-sm font-medium text-ink-500">{label}</span>
        {icon && <span className={clsx("flex h-9 w-9 items-center justify-center rounded-xl", badgeTones[tone])}>{icon}</span>}
      </div>
      <div className="mt-3 text-2xl font-bold tracking-tight text-ink-900">{value}</div>
      {delta && (
        <div className="mt-1 flex items-center gap-1 text-xs font-semibold">
          <span className={clsx(delta.startsWith("-") ? "text-rose-600" : "text-emerald-600")}>{delta}</span>
          <span className="text-ink-400">vs. mes anterior</span>
        </div>
      )}
    </div>
  );
  if (href) return <Link href={href} className="block">{inner}</Link>;
  return inner;
}

// ---------------------------------------------------------------------------
// Table
// ---------------------------------------------------------------------------
export function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-ink-100 text-left">
            {head.map((h, i) => (
              <th key={i} className="px-5 py-3 font-semibold text-ink-500 text-xs uppercase tracking-wide whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-50">{children}</tbody>
      </table>
    </div>
  );
}

export function Td({ children, className }: { children: ReactNode; className?: string }) {
  return <td className={clsx("px-5 py-3.5 text-ink-700 align-middle", className)}>{children}</td>;
}

export function Tr({ children, href, onClick }: { children: ReactNode; href?: string; onClick?: () => void }) {
  const cls = "hover:bg-brand-50/40 transition-colors";
  if (href) {
    return (
      <tr className={clsx(cls, "cursor-pointer")} onClick={() => (window.location.href = href)}>{children}</tr>
    );
  }
  return <tr className={clsx(cls, onClick && "cursor-pointer")} onClick={onClick}>{children}</tr>;
}

// ---------------------------------------------------------------------------
// Avatar
// ---------------------------------------------------------------------------
export function Avatar({ name, size = 36 }: { name: string; size?: number }) {
  const init = name.split(" ").filter(Boolean).slice(0, 2).map((s) => s[0]).join("").toUpperCase();
  const hues = ["bg-brand-100 text-brand-700", "bg-violet-100 text-violet-700", "bg-cyan-100 text-cyan-700", "bg-emerald-100 text-emerald-700", "bg-amber-100 text-amber-700"];
  const hue = hues[name.charCodeAt(0) % hues.length];
  return (
    <span className={clsx("inline-flex shrink-0 items-center justify-center rounded-full font-semibold", hue)} style={{ width: size, height: size, fontSize: size * 0.36 }}>
      {init}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Progress bar
// ---------------------------------------------------------------------------
export function Progress({ value, tone = "brand" }: { value: number; tone?: "brand" | "emerald" | "amber" | "rose" }) {
  const colors = { brand: "bg-brand-500", emerald: "bg-emerald-500", amber: "bg-amber-500", rose: "bg-rose-500" };
  return (
    <div className="h-2 w-full rounded-full bg-ink-100 overflow-hidden">
      <div className={clsx("h-full rounded-full transition-all", colors[tone])} style={{ width: `${Math.min(100, value)}%` }} />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Section title / page header
// ---------------------------------------------------------------------------
export function PageHeader({ title, subtitle, actions, breadcrumb }: { title: string; subtitle?: string; actions?: ReactNode; breadcrumb?: { label: string; href?: string }[] }) {
  return (
    <div className="mb-6 animate-fade-in">
      {breadcrumb && (
        <nav className="mb-2 flex items-center gap-1.5 text-xs text-ink-400">
          {breadcrumb.map((b, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {b.href ? <Link href={b.href} className="hover:text-brand-600">{b.label}</Link> : <span className="text-ink-600 font-medium">{b.label}</span>}
              {i < breadcrumb.length - 1 && <span>/</span>}
            </span>
          ))}
        </nav>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink-900">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-ink-500">{subtitle}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Empty / filter bar
// ---------------------------------------------------------------------------
export function Toolbar({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-2 mb-4">{children}</div>;
}

export function Segmented({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="inline-flex rounded-xl bg-ink-100 p-1">
      {options.map((o) => (
        <button key={o} onClick={() => onChange(o)} className={clsx("rounded-lg px-3 py-1.5 text-sm font-medium transition", value === o ? "bg-white text-ink-900 shadow-soft" : "text-ink-500 hover:text-ink-700")}>{o}</button>
      ))}
    </div>
  );
}
