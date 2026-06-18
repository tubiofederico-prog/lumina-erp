"use client";
import { useState } from "react";
import Link from "next/link";
import { Card, CardHeader, Stat, Table, Td, Tr, StatusBadge, Badge, PageHeader, Segmented } from "@/components/ui";
import { Modal, Toast } from "@/components/Modal";
import { dateFmt } from "@/lib/format";
import { shipments, orders, countries } from "@/lib/data";
import { Truck, Package, FileText, CheckCircle2, Clock, AlertTriangle } from "lucide-react";

export default function LogisticaPage() {
  const [tab, setTab] = useState("Despachos");
  const [modal, setModal] = useState<null | "preparar" | "guia">(null);
  const [toast, setToast] = useState("");
  const flash = (m: string) => { setModal(null); setToast(m); setTimeout(() => setToast(""), 2400); };

  const listosDespacho = orders.filter((o) => ["confirmado", "preparado"].includes(o.estado));

  return (
    <div>
      <PageHeader
        title="Logística y Despachos"
        subtitle="Preparación de pedidos, guías de remisión y seguimiento de entregas"
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Logística" }]}
        actions={
          <>
            <button onClick={() => setModal("preparar")} className="btn-outline"><Package size={16} /> Preparar pedido</button>
            <button onClick={() => setModal("guia")} className="btn-primary"><FileText size={16} /> Generar guía</button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Listos para despacho" value={`${listosDespacho.length}`} tone="amber" icon={<Package size={18} />} />
        <Stat label="En ruta" value={`${shipments.filter((s) => s.estado === "en ruta").length}`} tone="blue" icon={<Truck size={18} />} />
        <Stat label="Entregados (mes)" value={`${shipments.filter((s) => s.estado === "entregado").length}`} tone="green" icon={<CheckCircle2 size={18} />} />
        <Stat label="Incidencias" value={`${shipments.filter((s) => s.estado === "incidencia").length}`} tone="red" icon={<AlertTriangle size={18} />} />
      </div>

      <div className="mt-6"><Segmented options={["Despachos", "Por preparar"]} value={tab} onChange={setTab} /></div>

      {tab === "Despachos" && (
        <Card className="mt-4">
          <CardHeader title="Despachos" subtitle="Estado de entregas y guías de remisión" />
          <Table head={["Despacho", "Pedido", "Cliente", "País", "Transportista", "Guía", "Items", "Estado", ""]}>
            {shipments.map((s) => (
              <Tr key={s.id}>
                <Td className="font-semibold text-brand-700">{s.id}</Td>
                <Td><Link href={`/pedidos/${s.pedido}`} className="text-brand-600 hover:underline">{s.pedido}</Link></Td>
                <Td className="font-medium text-ink-800 max-w-[180px] truncate">{s.cliente}</Td>
                <Td>{countries.find((c) => c.code === s.pais)?.flag} {s.pais}</Td>
                <Td className="text-ink-600">{s.transportista}</Td>
                <Td>{s.guia === "—" ? <Badge tone="gray">Pendiente</Badge> : <span className="font-medium">{s.guia}</span>}</Td>
                <Td>{s.items}</Td>
                <Td><StatusBadge value={s.estado} /></Td>
                <Td><button onClick={() => flash(`Despacho ${s.id} marcado como entregado`)} className="btn-ghost !py-1 !px-2 text-xs"><CheckCircle2 size={14} /> Entregar</button></Td>
              </Tr>
            ))}
          </Table>
        </Card>
      )}

      {tab === "Por preparar" && (
        <Card className="mt-4">
          <CardHeader title="Pedidos listos para despacho" subtitle="Pendientes de preparación" />
          <Table head={["Pedido", "Cliente", "País", "Líneas", "Estado", "Acción"]}>
            {listosDespacho.map((o) => (
              <Tr key={o.id}>
                <Td className="font-semibold text-brand-700">{o.id}</Td>
                <Td className="font-medium text-ink-800 max-w-[200px] truncate">{o.cliente}</Td>
                <Td>{countries.find((c) => c.code === o.pais)?.flag} {o.pais}</Td>
                <Td>{o.lineas.length}</Td>
                <Td><StatusBadge value={o.estado} /></Td>
                <Td><button onClick={() => setModal("preparar")} className="btn-primary !py-1.5 !px-3 text-xs"><Package size={14} /> Preparar</button></Td>
              </Tr>
            ))}
          </Table>
        </Card>
      )}

      <Modal open={modal === "preparar"} onClose={() => setModal(null)} title="Preparar pedido" subtitle="Picking y verificación de lotes"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Pedido preparado · listo para guía")} className="btn-primary">Confirmar preparación</button></>}>
        <div className="space-y-3">
          <div><label className="label">Pedido</label><select className="input">{listosDespacho.map((o) => <option key={o.id}>{o.id} · {o.cliente}</option>)}</select></div>
          <div className="rounded-xl border border-ink-100 bg-ink-50 p-4 text-sm text-ink-600">Se verificará la disponibilidad de lotes (FEFO) y se reservará el stock.</div>
        </div>
      </Modal>
      <Modal open={modal === "guia"} onClose={() => setModal(null)} title="Generar guía de remisión" subtitle="Documento de transporte"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Guía de remisión generada")} className="btn-primary">Generar guía</button></>}>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="label">Pedido / Despacho</label><select className="input">{shipments.map((s) => <option key={s.id}>{s.id} · {s.cliente}</option>)}</select></div>
          <div><label className="label">Transportista</label><select className="input"><option>Olva Courier</option><option>Chilexpress Cargo</option><option>Servientrega</option></select></div>
          <div><label className="label">Fecha de despacho</label><input type="date" className="input" /></div>
        </div>
      </Modal>
      <Toast show={!!toast} message={toast} />
    </div>
  );
}
