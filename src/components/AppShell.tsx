"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import {
  Search, Bell, ChevronDown, Menu, X, Plus, LogOut, User, Settings as Cog,
  Check, Sparkles, Eye,
} from "lucide-react";
import { navGroups } from "./nav";
import { countries, alerts, clients, products, sellers, orders } from "@/lib/data";
import { useCountry } from "./CountryContext";
import { Avatar } from "./ui";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [countryOpen, setCountryOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const { country, setCountry } = useCountry();

  const activeCountry = country === "ALL" ? null : countries.find((c) => c.code === country);

  const searchResults = q.length > 1 ? [
    ...clients.filter((c) => c.nombre.toLowerCase().includes(q.toLowerCase())).slice(0, 3).map((c) => ({ type: "Cliente", label: c.nombre, href: `/crm/${c.id}` })),
    ...products.filter((p) => p.nombre.toLowerCase().includes(q.toLowerCase())).slice(0, 3).map((p) => ({ type: "Producto", label: p.nombre, href: `/inventario/${p.id}` })),
    ...sellers.filter((s) => s.nombre.toLowerCase().includes(q.toLowerCase())).slice(0, 2).map((s) => ({ type: "Vendedor", label: s.nombre, href: `/vendedores/${s.id}` })),
    ...orders.filter((o) => o.id.toLowerCase().includes(q.toLowerCase())).slice(0, 2).map((o) => ({ type: "Pedido", label: `${o.id} · ${o.cliente}`, href: `/pedidos/${o.id}` })),
  ] : [];

  const quickActions = [
    { label: "Nuevo cliente", href: "/crm?nuevo=1" },
    { label: "Nuevo pedido", href: "/pedidos/nuevo" },
    { label: "Registrar visita", href: "/vendedores?visita=1" },
    { label: "Nuevo ingreso de stock", href: "/inventario?ingreso=1" },
    { label: "Registrar cobranza", href: "/cobranzas?cobro=1" },
    { label: "Nueva orden de compra", href: "/compras?oc=1" },
  ];

  return (
    <div className="min-h-screen lg:flex">
      {/* Sidebar */}
      <aside className={clsx(
        "fixed inset-y-0 left-0 z-40 w-72 flex flex-col bg-ink-950 text-ink-200 transition-transform lg:static lg:translate-x-0",
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex h-16 items-center gap-2.5 px-5 border-b border-white/5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-violet-500 text-white shadow-lg">
            <Eye size={20} />
          </span>
          <div>
            <div className="text-[15px] font-bold tracking-tight text-white leading-none">Lúmina <span className="text-brand-300">ERP</span></div>
            <div className="text-[10px] text-ink-400 mt-0.5">Dispositivos oftalmológicos</div>
          </div>
          <button className="ml-auto lg:hidden text-ink-400" onClick={() => setMobileOpen(false)}><X size={20} /></button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {navGroups.map((group) => (
            <div key={group.title}>
              <div className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-ink-500">{group.title}</div>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                  const Icon = item.icon;
                  return (
                    <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}
                      className={clsx(
                        "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                        active ? "bg-brand-600 text-white shadow-lg shadow-brand-900/40" : "text-ink-300 hover:bg-white/5 hover:text-white"
                      )}>
                      <Icon size={18} className={active ? "text-white" : "text-ink-400 group-hover:text-white"} />
                      <span className="flex-1">{item.label}</span>
                      {item.badge && (
                        <span className={clsx("flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px] font-bold",
                          item.badge === "!" ? "bg-rose-500 text-white" : active ? "bg-white/20 text-white" : "bg-brand-500/20 text-brand-300")}>{item.badge}</span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-white/5 p-3">
          <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <Avatar name="Federico Tubio" size={36} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-white">Federico Tubio</div>
              <div className="truncate text-xs text-ink-400">Super Administrador</div>
            </div>
            <LogOut size={16} className="text-ink-400" />
          </div>
        </div>
      </aside>

      {mobileOpen && <div className="fixed inset-0 z-30 bg-ink-950/50 lg:hidden" onClick={() => setMobileOpen(false)} />}

      {/* Main */}
      <div className="flex min-h-screen flex-1 flex-col lg:w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-ink-100 bg-white/80 px-4 backdrop-blur-md lg:px-6">
          <button className="lg:hidden text-ink-500" onClick={() => setMobileOpen(true)}><Menu size={22} /></button>

          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              value={q}
              onChange={(e) => { setQ(e.target.value); setSearchOpen(true); }}
              onFocus={() => setSearchOpen(true)}
              onBlur={() => setTimeout(() => setSearchOpen(false), 150)}
              placeholder="Buscar clientes, productos, pedidos, vendedores…"
              className="w-full rounded-xl border border-ink-200 bg-ink-50/60 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-100 transition"
            />
            {searchOpen && searchResults.length > 0 && (
              <div className="absolute mt-2 w-full overflow-hidden rounded-xl border border-ink-100 bg-white shadow-pop animate-fade-in">
                {searchResults.map((r, i) => (
                  <Link key={i} href={r.href} className="flex items-center gap-3 px-4 py-2.5 hover:bg-brand-50/50">
                    <span className="rounded-md bg-ink-100 px-2 py-0.5 text-[10px] font-semibold text-ink-500">{r.type}</span>
                    <span className="text-sm text-ink-700 truncate">{r.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            {/* Quick actions */}
            <div className="relative">
              <button onClick={() => { setQuickOpen(!quickOpen); setBellOpen(false); setProfileOpen(false); }} className="btn-primary !px-3 sm:!px-4">
                <Plus size={16} /> <span className="hidden sm:inline">Acción rápida</span>
              </button>
              {quickOpen && (
                <div className="absolute right-0 mt-2 w-60 overflow-hidden rounded-xl border border-ink-100 bg-white shadow-pop animate-fade-in z-30">
                  <div className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-ink-400 border-b border-ink-50">Accesos rápidos</div>
                  {quickActions.map((a) => (
                    <Link key={a.href} href={a.href} onClick={() => setQuickOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-ink-700 hover:bg-brand-50/50">
                      <Plus size={14} className="text-brand-500" /> {a.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Country selector */}
            <div className="relative">
              <button onClick={() => { setCountryOpen(!countryOpen); setBellOpen(false); setProfileOpen(false); }}
                className="flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-3 py-2.5 text-sm font-semibold text-ink-700 hover:bg-ink-50">
                <span className="text-base leading-none">{activeCountry ? activeCountry.flag : "🌎"}</span>
                <span className="hidden sm:inline">{activeCountry ? activeCountry.name : "Todos"}</span>
                <ChevronDown size={15} className="text-ink-400" />
              </button>
              {countryOpen && (
                <div className="absolute right-0 mt-2 w-52 overflow-hidden rounded-xl border border-ink-100 bg-white shadow-pop animate-fade-in z-30">
                  <button onClick={() => { setCountry("ALL"); setCountryOpen(false); }} className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-brand-50/50">
                    <span>🌎</span> <span className="flex-1 text-left">Vista consolidada</span>
                    {country === "ALL" && <Check size={15} className="text-brand-600" />}
                  </button>
                  <div className="border-t border-ink-50" />
                  {countries.map((c) => (
                    <button key={c.code} onClick={() => { setCountry(c.code); setCountryOpen(false); }} className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-brand-50/50">
                      <span>{c.flag}</span> <span className="flex-1 text-left">{c.name}</span>
                      {country === c.code && <Check size={15} className="text-brand-600" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notifications */}
            <div className="relative">
              <button onClick={() => { setBellOpen(!bellOpen); setCountryOpen(false); setProfileOpen(false); }}
                className="relative rounded-xl border border-ink-200 bg-white p-2.5 text-ink-500 hover:bg-ink-50">
                <Bell size={18} />
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white">{alerts.length}</span>
              </button>
              {bellOpen && (
                <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-xl border border-ink-100 bg-white shadow-pop animate-fade-in z-30">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-ink-50">
                    <span className="text-sm font-semibold text-ink-900">Notificaciones</span>
                    <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-600">{alerts.length} nuevas</span>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {alerts.map((a) => (
                      <Link key={a.id} href={a.link} onClick={() => setBellOpen(false)} className="flex gap-3 px-4 py-3 hover:bg-ink-50 border-b border-ink-50 last:border-0">
                        <span className={clsx("mt-1 h-2 w-2 shrink-0 rounded-full", a.nivel === "crítico" ? "bg-rose-500" : a.nivel === "alto" ? "bg-amber-500" : "bg-brand-500")} />
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-ink-900">{a.titulo}</div>
                          <div className="text-xs text-ink-500 mt-0.5">{a.detalle}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <Link href="/admin/notificaciones" onClick={() => setBellOpen(false)} className="block px-4 py-2.5 text-center text-sm font-semibold text-brand-600 hover:bg-brand-50/50">Ver centro de notificaciones</Link>
                </div>
              )}
            </div>

            {/* Profile */}
            <div className="relative">
              <button onClick={() => { setProfileOpen(!profileOpen); setBellOpen(false); setCountryOpen(false); }} className="flex items-center gap-2">
                <Avatar name="Federico Tubio" size={38} />
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-ink-100 bg-white shadow-pop animate-fade-in z-30">
                  <div className="px-4 py-3 border-b border-ink-50">
                    <div className="text-sm font-semibold text-ink-900">Federico Tubio</div>
                    <div className="text-xs text-ink-500">ftubio@lumina.med</div>
                  </div>
                  <Link href="/admin/usuarios" onClick={() => setProfileOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-ink-700 hover:bg-ink-50"><User size={15} /> Mi perfil</Link>
                  <Link href="/admin" onClick={() => setProfileOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-ink-700 hover:bg-ink-50"><Cog size={15} /> Configuración</Link>
                  <div className="border-t border-ink-50" />
                  <Link href="/" onClick={() => setProfileOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50"><LogOut size={15} /> Cerrar sesión</Link>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Country banner */}
        {activeCountry && (
          <div className="flex items-center gap-2 border-b border-brand-100 bg-brand-50/60 px-4 py-2 text-sm text-brand-800 lg:px-6">
            <Sparkles size={15} className="text-brand-500" />
            Viendo datos filtrados por <strong>{activeCountry.flag} {activeCountry.name}</strong> — sede {activeCountry.sede}.
            <button onClick={() => setCountry("ALL")} className="ml-auto font-semibold text-brand-600 hover:underline">Ver consolidado</button>
          </div>
        )}

        <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
