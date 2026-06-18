"use client";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Card, CardHeader, Stat, Table, Td, Tr, StatusBadge, Badge, PageHeader, Avatar, Segmented, Progress } from "@/components/ui";
import { Modal, Toast } from "@/components/Modal";
import { usd, num } from "@/lib/format";
import { useCountry } from "@/components/CountryContext";
import { sellers, visits, countries } from "@/lib/data";
import { UserCheck, MapPin, Target, TrendingUp, AlertTriangle, Trophy, Plus, Navigation } from "lucide-react";

function VendInner() {
  const params = useSearchParams();
  const { country } = useCountry();
  const [tab, setTab] = useState("Panel");
  const [modal, setModal] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => { if (params.get("visita")) setModal(true); }, [params]);

  const cFilter = (c: string) => country === "ALL" || c === country;
  const fSellers = sellers.filter((s) => cFilter(s.pais));
  const fVisits = visits.filter((v) => cFilter(v.pais));
  const ranking = fSellers.slice().sort((a, b) => b.ventasMes - a.ventasMes);
  const bajaActividad = fSellers.filter((s) => s.actividad === "baja");
  const flash = (m: string) => { setModal(false); setToast(m); setTimeout(() => setToast(""), 2600); };

  return (
    <div>
      <PageHeader
        title="Control de Vendedores"
        subtitle="Actividad comercial, visitas y cumplimiento de cuota"
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Vendedores" }]}
        actions={<button onClick={() => setModal(true)} className="btn-primary"><MapPin size={16} /> Registrar visita</button>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Vendedores activos" value={`${fSellers.length}`} tone="cyan" icon={<UserCheck size={18} />} />
        <Stat label="Visitas hoy" value={`${fSellers.reduce((a, s) => a + s.visitasHoy, 0)}`} delta="+8.0%" tone="blue" icon={<MapPin size={18} />} />
        <Stat label="Cierre promedio" value={`${Math.round(fSellers.reduce((a, s) => a + s.cierreRate, 0) / fSellers.length)}%`} tone="green" icon={<Target size={18} />} />
        <Stat label="Baja actividad" value={`${bajaActividad.length}`} tone="red" icon={<AlertTriangle size={18} />} />
      </div>

      <div className="mt-6"><Segmented options={["Panel", "Ranking", "Mapa de visitas", "Alertas"]} value={tab} onChange={setTab} /></div>

      {tab === "Panel" && (
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {fSellers.map((s) => (
            <Link key={s.id} href={`/vendedores/${s.id}`}>
              <Card className="p-5 hover:shadow-pop transition h-full">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar name={s.nombre} size={44} />
                    <div>
                      <div className="font-semibold text-ink-900">{s.nombre}</div>
                      <div className="text-xs text-ink-500">{countries.find((c) => c.code === s.pais)?.flag} {s.zona}</div>
                    </div>
                  </div>
                  <StatusBadge value={s.actividad} />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-ink-50 py-2"><div className="text-base font-bold text-ink-900">{s.clientes}</div><div className="text-[10px] text-ink-500">Clientes</div></div>
                  <div className="rounded-xl bg-ink-50 py-2"><div className="text-base font-bold text-ink-900">{s.visitasMes}</div><div className="text-[10px] text-ink-500">Visitas</div></div>
                  <div className="rounded-xl bg-ink-50 py-2"><div className="text-base font-bold text-ink-900">{s.cierreRate}%</div><div className="text-[10px] text-ink-500">Cierre</div></div>
                </div>
                <div className="mt-4">
                  <div className="mb-1 flex justify-between text-xs"><span className="text-ink-500">Cuota: {usd(s.ventasMes)} / {usd(s.meta)}</span><span className="font-semibold">{Math.round((s.ventasMes / s.meta) * 100)}%</span></div>
                  <Progress value={(s.ventasMes / s.meta) * 100} tone={s.ventasMes >= s.meta ? "emerald" : s.ventasMes / s.meta > 0.8 ? "amber" : "rose"} />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}

      {tab === "Ranking" && (
        <Card className="mt-4">
          <CardHeader title="Ranking de vendedores" subtitle="Por ventas del mes" action={<Trophy size={18} className="text-amber-500" />} />
          <Table head={["#", "Vendedor", "Zona", "Ventas", "Meta", "Cumplimiento", "Nuevos clientes", "Cierre"]}>
            {ranking.map((s, i) => (
              <Tr key={s.id} href={`/vendedores/${s.id}`}>
                <Td><span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${i === 0 ? "bg-amber-100 text-amber-700" : i === 1 ? "bg-ink-200 text-ink-700" : i === 2 ? "bg-orange-100 text-orange-700" : "text-ink-400"}`}>{i + 1}</span></Td>
                <Td><div className="flex items-center gap-2.5"><Avatar name={s.nombre} size={32} /><span className="font-semibold text-ink-900">{s.nombre}</span></div></Td>
                <Td className="text-ink-500">{s.zona}</Td>
                <Td className="font-semibold">{usd(s.ventasMes)}</Td>
                <Td className="text-ink-400">{usd(s.meta)}</Td>
                <Td><div className="flex items-center gap-2"><div className="w-16"><Progress value={(s.ventasMes / s.meta) * 100} tone={s.ventasMes >= s.meta ? "emerald" : "amber"} /></div><span className="text-xs font-semibold">{Math.round((s.ventasMes / s.meta) * 100)}%</span></div></Td>
                <Td><Badge tone="green">+{s.nuevosClientes}</Badge></Td>
                <Td>{s.cierreRate}%</Td>
              </Tr>
            ))}
          </Table>
        </Card>
      )}

      {tab === "Mapa de visitas" && (
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2 overflow-hidden">
            <CardHeader title="Mapa de visitas realizadas" subtitle="Check-in geolocalizado (vista simulada)" />
            <div className="relative m-5 mt-0 h-[420px] overflow-hidden rounded-2xl border border-ink-100 bg-[linear-gradient(120deg,#eef4ff,#f5f7fb)]">
              <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(#d4d8e0 1px,transparent 1px),linear-gradient(90deg,#d4d8e0 1px,transparent 1px)", backgroundSize: "44px 44px", opacity: 0.4 }} />
              {fVisits.map((v) => (
                <div key={v.id} className="group absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${v.lng}%`, top: `${v.lat}%` }}>
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full text-white shadow-pop ${v.resultado === "venta" ? "bg-emerald-500" : v.resultado === "prospecto" ? "bg-violet-500" : "bg-brand-500"}`}><MapPin size={16} /></span>
                  <div className="pointer-events-none absolute left-1/2 top-9 z-10 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink-900 px-2.5 py-1.5 text-xs text-white group-hover:block">
                    <div className="font-semibold">{v.cliente}</div><div className="text-ink-300">{v.vendedor} · {v.checkIn}</div>
                  </div>
                </div>
              ))}
              <div className="absolute bottom-3 left-3 flex gap-3 rounded-xl bg-white/90 px-3 py-2 text-xs shadow-soft backdrop-blur">
                <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Venta</span>
                <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-violet-500" /> Prospecto</span>
                <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-brand-500" /> Seguimiento</span>
              </div>
            </div>
          </Card>
          <Card>
            <CardHeader title="Check-in / check-out" subtitle="Registro del día" />
            <div className="divide-y divide-ink-50">
              {fVisits.map((v) => (
                <div key={v.id} className="px-5 py-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-ink-900 text-sm">{v.cliente}</span>
                    <StatusBadge value={v.resultado === "venta" ? "Ganada" : v.resultado} />
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-xs text-ink-500"><Navigation size={12} /> {v.vendedor} · {v.checkIn} → {v.checkOut}</div>
                  <div className="mt-1 text-xs text-ink-400">{v.nota}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === "Alertas" && (
        <Card className="mt-4">
          <CardHeader title="Alertas de baja actividad" subtitle="Vendedores por debajo de objetivos" />
          <Table head={["Vendedor", "Zona", "Visitas mes", "Meta visitas", "Ventas", "Cumplimiento", "Acción"]}>
            {fSellers.map((s) => (
              <Tr key={s.id} href={`/vendedores/${s.id}`}>
                <Td><div className="flex items-center gap-2.5"><Avatar name={s.nombre} size={32} /><span className="font-semibold">{s.nombre}</span></div></Td>
                <Td className="text-ink-500">{s.zona}</Td>
                <Td className={s.visitasMes < 35 ? "font-bold text-rose-600" : ""}>{s.visitasMes}</Td>
                <Td className="text-ink-400">45</Td>
                <Td>{usd(s.ventasMes)}</Td>
                <Td>{Math.round((s.ventasMes / s.meta) * 100)}%</Td>
                <Td>{s.actividad === "baja" ? <Badge tone="red">Requiere seguimiento</Badge> : <Badge tone="green">OK</Badge>}</Td>
              </Tr>
            ))}
          </Table>
        </Card>
      )}

      <Modal open={modal} onClose={() => setModal(false)} title="Registrar visita comercial" subtitle="Check-in con ubicación simulada"
        footer={<><button onClick={() => setModal(false)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Visita registrada con check-in")} className="btn-primary"><MapPin size={15} /> Confirmar check-in</button></>}>
        <div className="space-y-4">
          <div><label className="label">Vendedor</label><select className="input">{sellers.map((s) => <option key={s.id}>{s.nombre}</option>)}</select></div>
          <div className="rounded-xl border border-ink-100 bg-ink-50 p-4 flex items-center gap-3"><MapPin size={18} className="text-brand-500" /><div className="text-sm"><div className="font-semibold text-ink-800">Ubicación detectada (GPS mock)</div><div className="text-ink-500">-12.0931, -77.0465 · Lima, Perú</div></div></div>
          <div><label className="label">Resultado de la visita</label><select className="input"><option>Venta cerrada</option><option>Seguimiento</option><option>Prospecto</option><option>Sin interés</option></select></div>
        </div>
      </Modal>
      <Toast show={!!toast} message={toast} />
    </div>
  );
}

export default function VendedoresPage() {
  return <Suspense><VendInner /></Suspense>;
}
