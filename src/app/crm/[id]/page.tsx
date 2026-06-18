"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { Card, CardHeader, Stat, Table, Td, Tr, StatusBadge, Badge, PageHeader, Avatar, Segmented, Progress } from "@/components/ui";
import { Modal, Toast } from "@/components/Modal";
import { usd, dateFmt, num } from "@/lib/format";
import { clients, orders, invoices, consignments, opportunities, countries } from "@/lib/data";
import { Mail, Phone, MapPin, CreditCard, ShoppingCart, FileText, Building2, User, Target } from "lucide-react";

export default function ClientDetail() {
  const { id } = useParams<{ id: string }>();
  const client = clients.find((c) => c.id === id);
  const [tab, setTab] = useState("Historial");
  const [modal, setModal] = useState(false);
  const [toast, setToast] = useState("");

  if (!client) return notFound();

  const cOrders = orders.filter((o) => o.clienteId === client.id);
  const cInvoices = invoices.filter((i) => i.clienteId === client.id);
  const cConsign = consignments.filter((c) => c.clienteId === client.id);
  const cOpps = opportunities.filter((o) => o.cliente === client.nombre);
  const flash = (m: string) => { setModal(false); setToast(m); setTimeout(() => setToast(""), 2600); };

  return (
    <div>
      <PageHeader
        title={client.nombre}
        subtitle={`${client.tipo} · ${client.ciudad}, ${countries.find((c) => c.code === client.pais)?.name}`}
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "CRM", href: "/crm" }, { label: client.nombre }]}
        actions={
          <>
            <Link href={`/pedidos/nuevo?cliente=${client.id}`} className="btn-outline"><ShoppingCart size={16} /> Crear pedido</Link>
            <button onClick={() => setModal(true)} className="btn-primary"><Target size={16} /> Nueva oportunidad</button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Ficha */}
        <Card className="p-6 lg:col-span-1 h-fit">
          <div className="flex items-center gap-4">
            <Avatar name={client.nombre} size={64} />
            <div>
              <h2 className="text-lg font-bold text-ink-900 leading-tight">{client.nombre}</h2>
              <div className="mt-1"><StatusBadge value={client.estado} /></div>
            </div>
          </div>
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex items-center gap-3 text-ink-600"><Building2 size={16} className="text-ink-400" /> {client.tipo}</div>
            <div className="flex items-center gap-3 text-ink-600"><User size={16} className="text-ink-400" /> {client.contacto}</div>
            <div className="flex items-center gap-3 text-ink-600"><Mail size={16} className="text-ink-400" /> {client.email}</div>
            <div className="flex items-center gap-3 text-ink-600"><Phone size={16} className="text-ink-400" /> {client.telefono}</div>
            <div className="flex items-center gap-3 text-ink-600"><MapPin size={16} className="text-ink-400" /> {client.ciudad}, {countries.find((c) => c.code === client.pais)?.name}</div>
            <div className="flex items-center gap-3 text-ink-600"><CreditCard size={16} className="text-ink-400" /> RUC/NIT: {client.ruc}</div>
          </div>
          <div className="mt-6 border-t border-ink-100 pt-4">
            <div className="mb-1.5 flex justify-between text-sm"><span className="text-ink-500">Línea de crédito utilizada</span><span className="font-semibold">{Math.round((client.saldo / client.lineaCredito) * 100) || 0}%</span></div>
            <Progress value={(client.saldo / client.lineaCredito) * 100} tone={client.saldo / client.lineaCredito > 0.8 ? "rose" : "brand"} />
            <div className="mt-1.5 flex justify-between text-xs text-ink-400"><span>Saldo: {usd(client.saldo)}</span><span>Línea: {usd(client.lineaCredito)}</span></div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            {client.consignacion && <Badge tone="violet">Trabaja con consignación</Badge>}
            <Badge tone="gray">Vendedor: {client.vendedor.split(" ")[0]}</Badge>
          </div>
        </Card>

        {/* Detalle */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <Stat label="Compras YTD" value={usd(client.comprasYTD)} tone="blue" icon={<ShoppingCart size={16} />} />
            <Stat label="Saldo pendiente" value={usd(client.saldo)} tone="amber" icon={<CreditCard size={16} />} />
            <Stat label="Pedidos" value={`${cOrders.length}`} tone="cyan" icon={<FileText size={16} />} />
          </div>

          <Card>
            <div className="px-5 pt-4"><Segmented options={["Historial", "Pedidos", "Facturas", "Consignaciones", "Oportunidades"]} value={tab} onChange={setTab} /></div>

            {tab === "Historial" && (
              <div className="p-5">
                <ol className="relative border-l-2 border-ink-100 ml-2 space-y-5">
                  {[
                    { d: client.ultimaCompra, t: "Última compra registrada", x: "Pedido facturado y entregado" },
                    { d: "2026-05-20", t: "Reposición de consignación", x: "Entrega de lentes intraoculares" },
                    { d: "2026-04-15", t: "Visita comercial", x: `Atendido por ${client.vendedor}` },
                    { d: "2026-03-02", t: "Ampliación de línea de crédito", x: `Aprobada a ${usd(client.lineaCredito)}` },
                    { d: "2026-01-10", t: "Alta de cliente", x: "Incorporación a cartera" },
                  ].map((e, i) => (
                    <li key={i} className="ml-5">
                      <span className="absolute -left-[9px] flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 ring-4 ring-white" />
                      <div className="text-xs font-semibold text-ink-400">{dateFmt(e.d)}</div>
                      <div className="text-sm font-semibold text-ink-900">{e.t}</div>
                      <div className="text-sm text-ink-500">{e.x}</div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {tab === "Pedidos" && (
              <Table head={["Pedido", "Fecha", "Condición", "Total", "Estado"]}>
                {cOrders.length ? cOrders.map((o) => (
                  <Tr key={o.id} href={`/pedidos/${o.id}`}>
                    <Td className="font-semibold text-brand-700">{o.id}</Td>
                    <Td className="text-ink-500">{dateFmt(o.fecha)}</Td>
                    <Td>{o.condicion}</Td>
                    <Td className="font-medium">{usd(o.total)}</Td>
                    <Td><StatusBadge value={o.estado} /></Td>
                  </Tr>
                )) : <tr><Td className="text-ink-400">Sin pedidos registrados</Td></tr>}
              </Table>
            )}

            {tab === "Facturas" && (
              <Table head={["Factura", "Emisión", "Vencimiento", "Total", "Saldo", "Estado"]}>
                {cInvoices.length ? cInvoices.map((i) => (
                  <Tr key={i.id} href="/cobranzas">
                    <Td className="font-semibold text-brand-700">{i.id}</Td>
                    <Td className="text-ink-500">{dateFmt(i.emision)}</Td>
                    <Td className="text-ink-500">{dateFmt(i.vencimiento)}</Td>
                    <Td>{usd(i.total)}</Td>
                    <Td className="font-medium text-amber-600">{usd(i.total - i.pagado)}</Td>
                    <Td><StatusBadge value={i.estado} /></Td>
                  </Tr>
                )) : <tr><Td className="text-ink-400">Sin facturas</Td></tr>}
              </Table>
            )}

            {tab === "Consignaciones" && (
              <Table head={["Producto", "Entregado", "Consumido", "Pendiente", "Reposición"]}>
                {cConsign.length ? cConsign.map((c) => (
                  <Tr key={c.id} href="/consignaciones">
                    <Td className="max-w-[220px] truncate font-medium text-ink-800">{c.producto}</Td>
                    <Td>{c.entregado}</Td>
                    <Td>{c.consumido}</Td>
                    <Td className="font-semibold">{c.pendiente}</Td>
                    <Td><StatusBadge value={c.reposicion} /></Td>
                  </Tr>
                )) : <tr><Td className="text-ink-400">Sin consignaciones</Td></tr>}
              </Table>
            )}

            {tab === "Oportunidades" && (
              <Table head={["Etapa", "Valor", "Probabilidad", "Cierre"]}>
                {cOpps.length ? cOpps.map((o) => (
                  <Tr key={o.id}>
                    <Td><StatusBadge value={o.etapa} /></Td>
                    <Td className="font-semibold">{usd(o.valor)}</Td>
                    <Td>{o.prob}%</Td>
                    <Td className="text-ink-500">{dateFmt(o.cierre)}</Td>
                  </Tr>
                )) : <tr><Td className="text-ink-400">Sin oportunidades abiertas</Td></tr>}
              </Table>
            )}
          </Card>
        </div>
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="Nueva oportunidad" subtitle={client.nombre}
        footer={<><button onClick={() => setModal(false)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Oportunidad creada")} className="btn-primary">Crear</button></>}>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Etapa</label><select className="input"><option>Prospecto</option><option>Calificación</option><option>Propuesta</option><option>Negociación</option></select></div>
          <div><label className="label">Valor (US$)</label><input className="input" placeholder="40000" /></div>
          <div className="col-span-2"><label className="label">Notas</label><textarea className="input" rows={3} /></div>
        </div>
      </Modal>
      <Toast show={!!toast} message={toast} />
    </div>
  );
}
