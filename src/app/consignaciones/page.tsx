"use client";
import { useState } from "react";
import Link from "next/link";
import { Card, CardHeader, Stat, Table, Td, Tr, StatusBadge, Badge, PageHeader, Progress } from "@/components/ui";
import { Modal, Toast } from "@/components/Modal";
import { usd, dateFmt } from "@/lib/format";
import { useCountry } from "@/components/CountryContext";
import { consignments, countries } from "@/lib/data";
import { RefreshCw, Package, AlertTriangle, DollarSign, FileText, PlusCircle } from "lucide-react";

export default function ConsignacionesPage() {
  const { country } = useCountry();
  const [modal, setModal] = useState<null | "consumo" | "facturar" | "reponer">(null);
  const [toast, setToast] = useState("");
  const cFilter = (c: string) => country === "ALL" || c === country;
  const fCons = consignments.filter((c) => cFilter(c.pais));
  const flash = (m: string) => { setModal(null); setToast(m); setTimeout(() => setToast(""), 2500); };

  const valorEntregado = fCons.reduce((a, c) => a + c.entregado * c.valorUnit, 0);
  const valorConsumido = fCons.reduce((a, c) => a + c.consumido * c.valorUnit, 0);
  const criticos = fCons.filter((c) => c.reposicion === "crítica");

  return (
    <div>
      <PageHeader
        title="Consignaciones"
        subtitle="Productos en consignación, consumo y facturación parcial"
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Consignaciones" }]}
        actions={
          <>
            <button onClick={() => setModal("reponer")} className="btn-outline"><Package size={16} /> Reponer stock</button>
            <button onClick={() => setModal("facturar")} className="btn-outline"><FileText size={16} /> Facturar consumo</button>
            <button onClick={() => setModal("consumo")} className="btn-primary"><PlusCircle size={16} /> Registrar consumo</button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Clientes con consignación" value={`${new Set(fCons.map((c) => c.clienteId)).size}`} tone="violet" icon={<RefreshCw size={18} />} />
        <Stat label="Valor entregado" value={usd(valorEntregado)} tone="blue" icon={<Package size={18} />} />
        <Stat label="Consumo por facturar" value={usd(valorConsumido)} tone="green" icon={<DollarSign size={18} />} />
        <Stat label="Por reponer (crítico)" value={`${criticos.length}`} tone="red" icon={<AlertTriangle size={18} />} />
      </div>

      <Card className="mt-6">
        <CardHeader title="Productos en consignación" subtitle="Control de consumo y reposición" />
        <Table head={["Consignación", "Cliente", "Producto", "Entregado", "Consumido", "Pendiente", "Consumo %", "Por facturar", "Reposición", "Acciones"]}>
          {fCons.map((c) => (
            <Tr key={c.id}>
              <Td className="font-semibold text-brand-700">{c.id}</Td>
              <Td><Link href={`/crm/${c.clienteId}`} className="font-medium text-ink-800 hover:text-brand-600 max-w-[160px] truncate block">{c.cliente}</Link></Td>
              <Td className="max-w-[200px] truncate text-ink-600">{c.producto}</Td>
              <Td>{c.entregado}</Td>
              <Td className="font-semibold text-emerald-600">{c.consumido}</Td>
              <Td>{c.pendiente}</Td>
              <Td><div className="w-20"><Progress value={(c.consumido / c.entregado) * 100} tone={c.reposicion === "crítica" ? "rose" : "brand"} /></div></Td>
              <Td className="font-semibold">{usd(c.consumido * c.valorUnit)}</Td>
              <Td><StatusBadge value={c.reposicion} /></Td>
              <Td>
                <div className="flex gap-1">
                  <button onClick={() => setModal("facturar")} title="Facturar" className="rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-50"><FileText size={15} /></button>
                  <button onClick={() => setModal("reponer")} title="Reponer" className="rounded-lg p-1.5 text-brand-600 hover:bg-brand-50"><Package size={15} /></button>
                </div>
              </Td>
            </Tr>
          ))}
        </Table>
      </Card>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader title="Alertas de reposición" subtitle="Consignaciones que requieren stock" />
          <div className="divide-y divide-ink-50">
            {fCons.filter((c) => c.reposicion !== "ok").map((c) => (
              <div key={c.id} className="flex items-center gap-3 px-5 py-3">
                <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${c.reposicion === "crítica" ? "bg-rose-50 text-rose-600" : "bg-amber-50 text-amber-600"}`}><AlertTriangle size={16} /></span>
                <div className="flex-1 min-w-0"><div className="text-sm font-semibold text-ink-900 truncate">{c.cliente}</div><div className="text-xs text-ink-500 truncate">{c.producto} · {c.pendiente} unidades restantes</div></div>
                <button onClick={() => setModal("reponer")} className="btn-outline !py-1.5 !px-3 text-xs">Reponer</button>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title="Historial de consumo" subtitle="Últimos movimientos" />
          <div className="divide-y divide-ink-50">
            {fCons.map((c) => (
              <div key={c.id} className="flex items-center justify-between px-5 py-3">
                <div><div className="text-sm font-medium text-ink-800">{c.cliente}</div><div className="text-xs text-ink-500">{c.producto}</div></div>
                <div className="text-right"><div className="text-sm font-semibold text-emerald-600">{c.consumido} und</div><div className="text-xs text-ink-400">{dateFmt(c.ultimoConsumo)}</div></div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Modal open={modal === "consumo"} onClose={() => setModal(null)} title="Registrar consumo" subtitle="Reportar unidades utilizadas"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Consumo registrado")} className="btn-primary">Registrar</button></>}>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="label">Consignación</label><select className="input">{fCons.map((c) => <option key={c.id}>{c.id} · {c.cliente}</option>)}</select></div>
          <div><label className="label">Unidades consumidas</label><input className="input" placeholder="3" /></div>
          <div><label className="label">Fecha</label><input type="date" className="input" /></div>
        </div>
      </Modal>
      <Modal open={modal === "facturar"} onClose={() => setModal(null)} title="Facturar consumo" subtitle="Generar factura por unidades consumidas"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Factura por consumo generada")} className="btn-primary"><FileText size={15} /> Facturar</button></>}>
        <div className="space-y-4">
          <div><label className="label">Consignación</label><select className="input">{fCons.map((c) => <option key={c.id}>{c.id} · {c.cliente} · {c.consumido} und</option>)}</select></div>
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-700">Se facturarán las unidades consumidas no facturadas previamente.</div>
        </div>
      </Modal>
      <Modal open={modal === "reponer"} onClose={() => setModal(null)} title="Reponer stock de consignación" subtitle="Entregar unidades adicionales"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Reposición programada")} className="btn-primary">Programar reposición</button></>}>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="label">Consignación</label><select className="input">{fCons.map((c) => <option key={c.id}>{c.id} · {c.cliente}</option>)}</select></div>
          <div><label className="label">Unidades a reponer</label><input className="input" placeholder="10" /></div>
          <div><label className="label">Almacén origen</label><select className="input"><option>Lima Central</option><option>CDMX</option></select></div>
        </div>
      </Modal>
      <Toast show={!!toast} message={toast} />
    </div>
  );
}
