"use client";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Card, CardHeader, Stat, Table, Td, Tr, StatusBadge, Badge, PageHeader, Avatar, Segmented, Toolbar, Progress } from "@/components/ui";
import { Modal, Toast } from "@/components/Modal";
import { usd, num, dateFmt } from "@/lib/format";
import { useCountry } from "@/components/CountryContext";
import { clients, opportunities, visits, sellers, countries } from "@/lib/data";
import { Users, UserPlus, Target, DollarSign, Plus, Search, MapPin, Calendar, TrendingUp, Phone, Mail } from "lucide-react";

const PIPELINE = ["Prospecto", "Calificación", "Propuesta", "Negociación", "Ganada"] as const;

function CRMInner() {
  const params = useSearchParams();
  const { country } = useCountry();
  const [tab, setTab] = useState("Clientes");
  const [query, setQuery] = useState("");
  const [estado, setEstado] = useState("Todos");
  const [modal, setModal] = useState<null | "cliente" | "oportunidad" | "visita">(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (params.get("nuevo")) setModal("cliente");
    if (params.get("visita")) setModal("visita");
  }, [params]);

  const cFilter = (c: string) => country === "ALL" || c === country;
  const fClients = clients.filter((c) => cFilter(c.pais))
    .filter((c) => estado === "Todos" || c.estado === estado.toLowerCase())
    .filter((c) => c.nombre.toLowerCase().includes(query.toLowerCase()) || c.contacto.toLowerCase().includes(query.toLowerCase()));
  const fOpps = opportunities.filter((o) => cFilter(o.pais));
  const fVisits = visits.filter((v) => cFilter(v.pais));

  const flash = (m: string) => { setModal(null); setToast(m); setTimeout(() => setToast(""), 2600); };

  return (
    <div>
      <PageHeader
        title="CRM y Gestión Comercial"
        subtitle="Clientes, oportunidades y seguimiento comercial"
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "CRM" }]}
        actions={
          <>
            <button onClick={() => setModal("visita")} className="btn-outline"><MapPin size={16} /> Registrar visita</button>
            <button onClick={() => setModal("oportunidad")} className="btn-outline"><Target size={16} /> Nueva oportunidad</button>
            <button onClick={() => setModal("cliente")} className="btn-primary"><UserPlus size={16} /> Nuevo cliente</button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Clientes activos" value={num(fClients.filter((c) => c.estado === "activo").length)} tone="cyan" icon={<Users size={18} />} />
        <Stat label="Oportunidades abiertas" value={`${fOpps.filter((o) => !["Ganada", "Perdida"].includes(o.etapa)).length}`} tone="violet" icon={<Target size={18} />} />
        <Stat label="Pipeline ponderado" value={usd(Math.round(fOpps.filter((o) => o.etapa !== "Perdida").reduce((a, o) => a + (o.valor * o.prob) / 100, 0)))} tone="blue" icon={<TrendingUp size={18} />} />
        <Stat label="Visitas registradas hoy" value={`${fVisits.length}`} tone="green" icon={<MapPin size={18} />} />
      </div>

      <div className="mt-6">
        <Segmented options={["Clientes", "Pipeline", "Oportunidades", "Agenda", "Comisiones"]} value={tab} onChange={setTab} />
      </div>

      {tab === "Clientes" && (
        <Card className="mt-4">
          <div className="p-4 border-b border-ink-50">
            <Toolbar>
              <div className="relative flex-1 min-w-[220px]">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar cliente o contacto…" className="input pl-9" />
              </div>
              <Segmented options={["Todos", "Activo", "Potencial", "Moroso", "Inactivo"]} value={estado} onChange={setEstado} />
            </Toolbar>
          </div>
          <Table head={["Cliente", "Tipo", "País", "Vendedor", "Línea crédito", "Saldo", "Estado", "Últ. compra"]}>
            {fClients.map((c) => (
              <Tr key={c.id} href={`/crm/${c.id}`}>
                <Td><div className="flex items-center gap-2.5"><Avatar name={c.nombre} size={34} /><div><div className="font-semibold text-ink-900 max-w-[200px] truncate">{c.nombre}</div><div className="text-xs text-ink-400">{c.id} · {c.ciudad}</div></div></div></Td>
                <Td><Badge tone="gray">{c.tipo}</Badge></Td>
                <Td>{countries.find((x) => x.code === c.pais)?.flag} {c.pais}</Td>
                <Td className="text-ink-600">{c.vendedor}</Td>
                <Td>{usd(c.lineaCredito)}</Td>
                <Td className={c.saldo > 0 ? "font-semibold text-amber-600" : "text-ink-400"}>{usd(c.saldo)}</Td>
                <Td><StatusBadge value={c.estado} /></Td>
                <Td className="text-xs text-ink-500">{dateFmt(c.ultimaCompra)}</Td>
              </Tr>
            ))}
          </Table>
        </Card>
      )}

      {tab === "Pipeline" && (
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-5">
          {PIPELINE.map((stage) => {
            const items = fOpps.filter((o) => o.etapa === stage);
            const total = items.reduce((a, o) => a + o.valor, 0);
            return (
              <div key={stage} className="rounded-2xl bg-ink-100/60 p-2">
                <div className="flex items-center justify-between px-2 py-2">
                  <span className="text-sm font-semibold text-ink-700">{stage}</span>
                  <span className="rounded-full bg-white px-2 py-0.5 text-xs font-bold text-ink-500">{items.length}</span>
                </div>
                <div className="px-2 pb-2 text-xs font-semibold text-ink-400">{usd(total)}</div>
                <div className="space-y-2">
                  {items.map((o) => (
                    <div key={o.id} className="rounded-xl bg-white p-3 shadow-soft hover:shadow-card transition cursor-pointer">
                      <div className="text-sm font-semibold text-ink-900 leading-tight">{o.cliente}</div>
                      <div className="mt-1.5 text-base font-bold text-brand-700">{usd(o.valor)}</div>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-xs text-ink-400">{o.vendedor.split(" ")[0]}</span>
                        <Badge tone={o.prob >= 70 ? "green" : o.prob >= 40 ? "amber" : "gray"}>{o.prob}%</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === "Oportunidades" && (
        <Card className="mt-4">
          <CardHeader title="Oportunidades comerciales" subtitle="Seguimiento de prospectos y negocios en curso" />
          <Table head={["Cliente", "Vendedor", "Etapa", "Valor", "Probabilidad", "Cierre estimado"]}>
            {fOpps.map((o) => (
              <Tr key={o.id}>
                <Td className="font-semibold text-ink-900">{o.cliente}</Td>
                <Td className="text-ink-600">{o.vendedor}</Td>
                <Td><StatusBadge value={o.etapa} /></Td>
                <Td className="font-semibold">{usd(o.valor)}</Td>
                <Td><div className="flex items-center gap-2"><div className="w-16"><Progress value={o.prob} tone={o.prob >= 70 ? "emerald" : "amber"} /></div><span className="text-xs font-semibold">{o.prob}%</span></div></Td>
                <Td className="text-ink-500">{dateFmt(o.cierre)}</Td>
              </Tr>
            ))}
          </Table>
        </Card>
      )}

      {tab === "Agenda" && (
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader title="Registro de visitas" subtitle="Check-in / check-out del día" action={<button onClick={() => setModal("visita")} className="btn-outline !py-1.5 !px-3 text-xs"><Plus size={14} /> Visita</button>} />
            <div className="divide-y divide-ink-50">
              {fVisits.map((v) => (
                <div key={v.id} className="flex items-center gap-3 px-5 py-3">
                  <Avatar name={v.vendedor} size={34} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-ink-900 truncate">{v.cliente}</div>
                    <div className="text-xs text-ink-500">{v.vendedor} · {v.checkIn}–{v.checkOut}</div>
                  </div>
                  <StatusBadge value={v.resultado === "venta" ? "Ganada" : v.resultado} />
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <CardHeader title="Actividades pendientes" subtitle="Agenda comercial" />
            <div className="divide-y divide-ink-50">
              {[
                { t: "Llamada de seguimiento — Hospital Universitario Bogotá", d: "Hoy 15:00", icon: Phone },
                { t: "Enviar propuesta PanOptix — Óptica Polanco", d: "Hoy 17:30", icon: Mail },
                { t: "Visita de reposición — Visión Sana CDMX", d: "Mañana 09:00", icon: MapPin },
                { t: "Renovación de consignación — Centro Láser Santiago", d: "Jue 11:00", icon: Calendar },
                { t: "Cobranza factura F001-0438 — H. Regional Arequipa", d: "Vie 10:00", icon: DollarSign },
              ].map((a, i) => (
                <div key={i} className="flex items-center gap-3 px-5 py-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><a.icon size={16} /></span>
                  <div className="flex-1 min-w-0"><div className="text-sm font-medium text-ink-800">{a.t}</div></div>
                  <span className="text-xs font-semibold text-ink-400 whitespace-nowrap">{a.d}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === "Comisiones" && (
        <Card className="mt-4">
          <CardHeader title="Comisiones comerciales" subtitle="Liquidación estimada del mes · 4.5% base" action={<Link href="/rrhh" className="text-sm font-semibold text-brand-600 hover:underline">Integrar a planilla →</Link>} />
          <Table head={["Vendedor", "País", "Ventas mes", "% Comisión", "Comisión estimada", "Estado"]}>
            {sellers.filter((s) => cFilter(s.pais)).map((s) => (
              <Tr key={s.id} href={`/vendedores/${s.id}`}>
                <Td><div className="flex items-center gap-2.5"><Avatar name={s.nombre} size={32} /><span className="font-semibold text-ink-900">{s.nombre}</span></div></Td>
                <Td>{countries.find((c) => c.code === s.pais)?.flag} {s.pais}</Td>
                <Td className="font-medium">{usd(s.ventasMes)}</Td>
                <Td>{s.ventasMes >= s.meta ? "5.0%" : "4.5%"}</Td>
                <Td className="font-semibold text-emerald-600">{usd(Math.round(s.ventasMes * (s.ventasMes >= s.meta ? 0.05 : 0.045)))}</Td>
                <Td><Badge tone={s.ventasMes >= s.meta ? "green" : "amber"}>{s.ventasMes >= s.meta ? "Con bono" : "Base"}</Badge></Td>
              </Tr>
            ))}
          </Table>
        </Card>
      )}

      {/* Modales */}
      <Modal open={modal === "cliente"} onClose={() => setModal(null)} title="Nuevo cliente" subtitle="Registrar cuenta comercial"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Cliente registrado correctamente")} className="btn-primary">Crear cliente</button></>}>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="label">Razón social</label><input className="input" placeholder="Clínica / Hospital / Distribuidor" /></div>
          <div><label className="label">Tipo</label><select className="input"><option>Clínica</option><option>Hospital</option><option>Centro oftalmológico</option><option>Distribuidor</option><option>Óptica</option></select></div>
          <div><label className="label">País</label><select className="input">{countries.map((c) => <option key={c.code}>{c.name}</option>)}</select></div>
          <div><label className="label">RUC / NIT / RFC</label><input className="input" placeholder="20512334451" /></div>
          <div><label className="label">Contacto</label><input className="input" placeholder="Dr. / Lic." /></div>
          <div><label className="label">Vendedor asignado</label><select className="input">{sellers.map((s) => <option key={s.id}>{s.nombre}</option>)}</select></div>
          <div><label className="label">Línea de crédito (US$)</label><input className="input" placeholder="80000" /></div>
        </div>
      </Modal>

      <Modal open={modal === "oportunidad"} onClose={() => setModal(null)} title="Nueva oportunidad" subtitle="Registrar negocio en pipeline"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Oportunidad creada en el pipeline")} className="btn-primary">Crear oportunidad</button></>}>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="label">Cliente</label><select className="input">{clients.map((c) => <option key={c.id}>{c.nombre}</option>)}</select></div>
          <div><label className="label">Etapa</label><select className="input">{PIPELINE.map((p) => <option key={p}>{p}</option>)}</select></div>
          <div><label className="label">Valor estimado (US$)</label><input className="input" placeholder="40000" /></div>
          <div><label className="label">Probabilidad (%)</label><input className="input" placeholder="50" /></div>
          <div><label className="label">Cierre estimado</label><input type="date" className="input" /></div>
        </div>
      </Modal>

      <Modal open={modal === "visita"} onClose={() => setModal(null)} title="Registrar visita" subtitle="Check-in con ubicación"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Visita registrada con check-in")} className="btn-primary"><MapPin size={15} /> Check-in</button></>}>
        <div className="space-y-4">
          <div><label className="label">Cliente</label><select className="input">{clients.map((c) => <option key={c.id}>{c.nombre}</option>)}</select></div>
          <div className="rounded-xl border border-ink-100 bg-ink-50 p-4 flex items-center gap-3">
            <MapPin size={18} className="text-brand-500" />
            <div className="text-sm"><div className="font-semibold text-ink-800">Ubicación detectada</div><div className="text-ink-500">Lima, Perú · -12.0931, -77.0465 (mock)</div></div>
          </div>
          <div><label className="label">Resultado</label><select className="input"><option>Venta cerrada</option><option>Seguimiento</option><option>Prospecto</option><option>Sin interés</option></select></div>
          <div><label className="label">Notas</label><textarea className="input" rows={3} placeholder="Observaciones de la visita…" /></div>
        </div>
      </Modal>

      <Toast show={!!toast} message={toast} />
    </div>
  );
}

export default function CRMPage() {
  return <Suspense><CRMInner /></Suspense>;
}
