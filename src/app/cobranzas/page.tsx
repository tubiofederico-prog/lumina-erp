"use client";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Card, CardHeader, Stat, Table, Td, Tr, StatusBadge, Badge, PageHeader, Segmented, Avatar } from "@/components/ui";
import { Modal, Toast } from "@/components/Modal";
import { BarsChart } from "@/components/charts";
import { usd, dateFmt, daysUntil } from "@/lib/format";
import { useCountry } from "@/components/CountryContext";
import { invoices, clients, sellers, countries } from "@/lib/data";
import { Receipt, Wallet, AlertTriangle, Clock, Send, FileText, DollarSign, Plus } from "lucide-react";

function CobranzasInner() {
  const params = useSearchParams();
  const { country } = useCountry();
  const [tab, setTab] = useState("Facturas");
  const [modal, setModal] = useState<null | "cobro" | "recordatorio">(null);
  const [toast, setToast] = useState("");

  useEffect(() => { if (params.get("cobro")) setModal("cobro"); }, [params]);
  const cFilter = (c: string) => country === "ALL" || c === country;
  const fInv = invoices.filter((i) => cFilter(i.pais));
  const flash = (m: string) => { setModal(null); setToast(m); setTimeout(() => setToast(""), 2500); };

  const porCobrar = fInv.filter((i) => i.estado !== "pagada").reduce((a, i) => a + (i.total - i.pagado), 0);
  const vencido = fInv.filter((i) => i.estado === "vencida").reduce((a, i) => a + (i.total - i.pagado), 0);

  // cobranza por cliente
  const porCliente = Object.values(fInv.reduce((acc: any, i) => {
    acc[i.clienteId] = acc[i.clienteId] || { cliente: i.cliente, clienteId: i.clienteId, saldo: 0 };
    acc[i.clienteId].saldo += i.total - i.pagado;
    return acc;
  }, {})).filter((x: any) => x.saldo > 0).sort((a: any, b: any) => b.saldo - a.saldo);

  return (
    <div>
      <PageHeader
        title="Facturación y Cobranzas"
        subtitle="Cuentas por cobrar, gestión de deuda y registro de pagos"
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Cobranzas" }]}
        actions={
          <>
            <button onClick={() => setModal("recordatorio")} className="btn-outline"><Send size={16} /> Enviar recordatorio</button>
            <button onClick={() => setModal("cobro")} className="btn-primary"><DollarSign size={16} /> Registrar cobranza</button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Por cobrar total" value={usd(porCobrar)} tone="amber" icon={<Wallet size={18} />} />
        <Stat label="Vencido" value={usd(vencido)} tone="red" icon={<AlertTriangle size={18} />} />
        <Stat label="Facturas pendientes" value={`${fInv.filter((i) => i.estado === "pendiente").length}`} tone="blue" icon={<Clock size={18} />} />
        <Stat label="Cobrado (mes)" value={usd(fInv.reduce((a, i) => a + i.pagado, 0))} delta="+9.1%" tone="green" icon={<Receipt size={18} />} />
      </div>

      <div className="mt-6"><Segmented options={["Facturas", "Por cliente", "Por vendedor", "Análisis"]} value={tab} onChange={setTab} /></div>

      {tab === "Facturas" && (
        <Card className="mt-4">
          <CardHeader title="Facturas emitidas" subtitle="Estado de cuentas por cobrar" />
          <Table head={["Factura", "Cliente", "País", "Emisión", "Vencimiento", "Total", "Saldo", "Estado", "Acción"]}>
            {fInv.map((i) => {
              const d = daysUntil(i.vencimiento);
              return (
                <Tr key={i.id}>
                  <Td className="font-semibold text-brand-700">{i.id}</Td>
                  <Td className="font-medium text-ink-800 max-w-[180px] truncate">{i.cliente}</Td>
                  <Td>{countries.find((c) => c.code === i.pais)?.flag} {i.pais}</Td>
                  <Td className="text-ink-500">{dateFmt(i.emision)}</Td>
                  <Td><span className={i.estado === "vencida" ? "font-semibold text-rose-600" : "text-ink-500"}>{dateFmt(i.vencimiento)}{i.estado === "vencida" && ` (${Math.abs(d)}d)`}</span></Td>
                  <Td>{usd(i.total)}</Td>
                  <Td className={i.total - i.pagado > 0 ? "font-semibold text-amber-600" : "text-ink-400"}>{usd(i.total - i.pagado)}</Td>
                  <Td><StatusBadge value={i.estado} /></Td>
                  <Td>{i.estado !== "pagada" && <button onClick={() => setModal("cobro")} className="btn-ghost !py-1 !px-2 text-xs"><DollarSign size={13} /> Cobrar</button>}</Td>
                </Tr>
              );
            })}
          </Table>
        </Card>
      )}

      {tab === "Por cliente" && (
        <Card className="mt-4">
          <CardHeader title="Cobranza por cliente" subtitle="Saldo pendiente agrupado" />
          <Table head={["Cliente", "Saldo pendiente", "Acción"]}>
            {porCliente.map((c: any) => (
              <Tr key={c.clienteId}>
                <Td><Link href={`/crm/${c.clienteId}`} className="flex items-center gap-2.5 hover:text-brand-600"><Avatar name={c.cliente} size={32} /><span className="font-semibold text-ink-900">{c.cliente}</span></Link></Td>
                <Td className="font-bold text-amber-600">{usd(c.saldo)}</Td>
                <Td><button onClick={() => setModal("recordatorio")} className="btn-ghost !py-1 !px-2 text-xs"><Send size={13} /> Recordar</button></Td>
              </Tr>
            ))}
          </Table>
        </Card>
      )}

      {tab === "Por vendedor" && (
        <Card className="mt-4">
          <CardHeader title="Cobranza por vendedor" subtitle="Cartera por gestionar" />
          <Table head={["Vendedor", "País", "Por cobrar", "Acción"]}>
            {sellers.filter((s) => cFilter(s.pais)).sort((a, b) => b.porCobrar - a.porCobrar).map((s) => (
              <Tr key={s.id} href={`/vendedores/${s.id}`}>
                <Td><div className="flex items-center gap-2.5"><Avatar name={s.nombre} size={32} /><span className="font-semibold">{s.nombre}</span></div></Td>
                <Td>{countries.find((c) => c.code === s.pais)?.flag} {s.pais}</Td>
                <Td className="font-semibold text-amber-600">{usd(s.porCobrar)}</Td>
                <Td><Badge tone={s.porCobrar > 60000 ? "red" : "amber"}>{s.porCobrar > 60000 ? "Alta" : "Media"}</Badge></Td>
              </Tr>
            ))}
          </Table>
        </Card>
      )}

      {tab === "Análisis" && (
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card><CardHeader title="Por cobrar por país" subtitle="Miles de US$" /><div className="px-3 pb-4"><BarsChart data={countries.map((c) => ({ name: c.flag, cobrar: Math.round(c.porCobrar / 1000) }))} dataKey="cobrar" label="Por cobrar (miles)" color="#f59e0b" /></div></Card>
          <Card>
            <CardHeader title="Antigüedad de deuda" subtitle="Aging de cartera" />
            <div className="space-y-3 p-5">
              {[{ l: "Por vencer", v: 113000, t: "blue" }, { l: "1-30 días", v: 64000, t: "amber" }, { l: "31-60 días", v: 58800, t: "red" }, { l: "+60 días", v: 28000, t: "red" }].map((a) => (
                <div key={a.l} className="flex items-center gap-3">
                  <span className="w-24 text-sm text-ink-600">{a.l}</span>
                  <div className="flex-1 h-7 rounded-lg bg-ink-100 overflow-hidden"><div className={`h-full ${a.t === "blue" ? "bg-brand-500" : a.t === "amber" ? "bg-amber-500" : "bg-rose-500"}`} style={{ width: `${(a.v / 113000) * 100}%` }} /></div>
                  <span className="w-20 text-right text-sm font-semibold">{usd(a.v)}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      <Modal open={modal === "cobro"} onClose={() => setModal(null)} title="Registrar cobranza" subtitle="Aplicar pago a factura"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Cobranza registrada correctamente")} className="btn-primary">Registrar pago</button></>}>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="label">Factura</label><select className="input">{invoices.filter((i) => i.estado !== "pagada").map((i) => <option key={i.id}>{i.id} · {i.cliente} · {usd(i.total - i.pagado)}</option>)}</select></div>
          <div><label className="label">Monto</label><input className="input" placeholder="0.00" /></div>
          <div><label className="label">Medio de pago</label><select className="input"><option>Transferencia</option><option>Cheque</option><option>Efectivo</option><option>Tarjeta</option></select></div>
          <div><label className="label">Fecha</label><input type="date" className="input" /></div>
          <div><label className="label">Referencia</label><input className="input" placeholder="N° operación" /></div>
        </div>
      </Modal>

      <Modal open={modal === "recordatorio"} onClose={() => setModal(null)} title="Enviar recordatorio de pago" subtitle="Notificación al cliente"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Recordatorio enviado por correo y WhatsApp")} className="btn-primary"><Send size={15} /> Enviar</button></>}>
        <div className="space-y-4">
          <div><label className="label">Cliente</label><select className="input">{clients.filter((c) => c.saldo > 0).map((c) => <option key={c.id}>{c.nombre}</option>)}</select></div>
          <div><label className="label">Canal</label><select className="input"><option>Correo + WhatsApp</option><option>Solo correo</option><option>Solo WhatsApp</option></select></div>
          <div><label className="label">Mensaje</label><textarea className="input" rows={3} defaultValue="Estimado cliente, le recordamos que tiene una factura pendiente de pago. Agradecemos su pronta regularización." /></div>
        </div>
      </Modal>
      <Toast show={!!toast} message={toast} />
    </div>
  );
}

export default function CobranzasPage() {
  return <Suspense><CobranzasInner /></Suspense>;
}
