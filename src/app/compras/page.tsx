"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Card, CardHeader, Stat, Table, Td, Tr, StatusBadge, Badge, PageHeader, Segmented } from "@/components/ui";
import { Modal, Toast } from "@/components/Modal";
import { usd, num, dateFmt, daysUntil } from "@/lib/format";
import { suppliers, purchaseOrders, countries } from "@/lib/data";
import { PackageSearch, Ship, Truck, Plus, Globe, CheckCircle2, FileCheck } from "lucide-react";

const IMPORT_FLOW = ["Orden emitida", "En producción", "En tránsito", "Aduana", "Recepcionado"];

function ComprasInner() {
  const params = useSearchParams();
  const [tab, setTab] = useState("Órdenes");
  const [modal, setModal] = useState<null | "oc" | "recepcion">(null);
  const [toast, setToast] = useState("");

  useEffect(() => { if (params.get("oc")) setModal("oc"); }, [params]);
  const flash = (m: string) => { setModal(null); setToast(m); setTimeout(() => setToast(""), 2500); };
  const enCurso = purchaseOrders.filter((o) => o.estado !== "Recepcionado");

  return (
    <div>
      <PageHeader
        title="Compras e Importaciones"
        subtitle="Proveedores internacionales, órdenes de compra e importaciones en curso"
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Compras" }]}
        actions={
          <>
            <button onClick={() => setModal("recepcion")} className="btn-outline"><FileCheck size={16} /> Registrar recepción</button>
            <button onClick={() => setModal("oc")} className="btn-primary"><Plus size={16} /> Nueva orden de compra</button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Proveedores" value={`${suppliers.length}`} tone="blue" icon={<Globe size={18} />} />
        <Stat label="OC activas" value={`${enCurso.length}`} tone="violet" icon={<PackageSearch size={18} />} />
        <Stat label="Importaciones en tránsito" value={`${purchaseOrders.filter((o) => ["En tránsito", "Aduana"].includes(o.estado)).length}`} tone="amber" icon={<Ship size={18} />} />
        <Stat label="Valor en curso" value={usd(enCurso.reduce((a, o) => a + o.total, 0))} tone="green" icon={<CheckCircle2 size={18} />} />
      </div>

      <div className="mt-6"><Segmented options={["Órdenes", "Importaciones", "Proveedores"]} value={tab} onChange={setTab} /></div>

      {tab === "Órdenes" && (
        <Card className="mt-4">
          <CardHeader title="Órdenes de compra" subtitle="Historial y estado" />
          <Table head={["OC", "Proveedor", "País destino", "Incoterm", "Items", "Total", "ETA", "Estado"]}>
            {purchaseOrders.map((o) => (
              <Tr key={o.id}>
                <Td className="font-semibold text-brand-700">{o.id}</Td>
                <Td className="font-medium text-ink-800 max-w-[200px] truncate">{o.proveedor}</Td>
                <Td>{countries.find((c) => c.code === o.pais)?.flag} {o.pais}</Td>
                <Td className="text-ink-500">{o.incoterm}</Td>
                <Td>{num(o.items)}</Td>
                <Td className="font-semibold">{usd(o.total)}</Td>
                <Td className="text-ink-500">{dateFmt(o.eta)}</Td>
                <Td><StatusBadge value={o.estado} /></Td>
              </Tr>
            ))}
          </Table>
        </Card>
      )}

      {tab === "Importaciones" && (
        <div className="mt-4 space-y-4">
          {enCurso.map((o) => {
            const step = IMPORT_FLOW.indexOf(o.estado);
            return (
              <Card key={o.id} className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2"><span className="font-semibold text-ink-900">{o.id}</span><Badge tone="gray">{o.incoterm}</Badge></div>
                    <div className="text-sm text-ink-500">{o.proveedor} · {countries.find((c) => c.code === o.pais)?.flag} {o.pais} · ETA {dateFmt(o.eta)}</div>
                  </div>
                  <div className="text-right"><div className="text-lg font-bold text-brand-700">{usd(o.total)}</div><div className="text-xs text-ink-400">{num(o.items)} items</div></div>
                </div>
                <div className="mt-5 flex items-center">
                  {IMPORT_FLOW.map((st, i) => (
                    <div key={st} className="flex flex-1 items-center last:flex-none">
                      <div className="flex flex-col items-center gap-1.5 px-1">
                        <span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs ${i <= step ? "bg-brand-600 text-white" : "bg-ink-100 text-ink-400"}`}>{i === 2 ? <Ship size={14} /> : i === 4 ? <Truck size={14} /> : i + 1}</span>
                        <span className={`text-[10px] font-medium text-center whitespace-nowrap ${i <= step ? "text-ink-800" : "text-ink-400"}`}>{st}</span>
                      </div>
                      {i < IMPORT_FLOW.length - 1 && <div className={`mx-1 h-0.5 flex-1 ${i < step ? "bg-brand-500" : "bg-ink-100"}`} />}
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {tab === "Proveedores" && (
        <Card className="mt-4">
          <CardHeader title="Proveedores internacionales" subtitle="Fabricantes de dispositivos oftalmológicos" />
          <Table head={["Proveedor", "País", "Categoría", "Lead time", "Contacto", "Estado"]}>
            {suppliers.map((s) => (
              <Tr key={s.id}>
                <Td className="font-semibold text-ink-900">{s.nombre}</Td>
                <Td className="text-ink-600">{s.pais}</Td>
                <Td><Badge tone="gray">{s.categoria}</Badge></Td>
                <Td>{s.lead} días</Td>
                <Td className="text-ink-500">{s.contacto}</Td>
                <Td><StatusBadge value={s.estado === "activo" ? "activo" : "potencial"} /></Td>
              </Tr>
            ))}
          </Table>
        </Card>
      )}

      <Modal open={modal === "oc"} onClose={() => setModal(null)} title="Nueva orden de compra" subtitle="Importación de dispositivos" size="lg"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Orden de compra emitida")} className="btn-primary">Emitir orden</button></>}>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Proveedor</label><select className="input">{suppliers.map((s) => <option key={s.id}>{s.nombre}</option>)}</select></div>
          <div><label className="label">País destino</label><select className="input">{countries.map((c) => <option key={c.code}>{c.name}</option>)}</select></div>
          <div><label className="label">Incoterm</label><select className="input"><option>CIF Callao</option><option>CIF Valparaíso</option><option>FCA Viena</option></select></div>
          <div><label className="label">ETA estimada</label><input type="date" className="input" /></div>
          <div><label className="label">Total estimado (US$)</label><input className="input" placeholder="120000" /></div>
          <div><label className="label">N° de items</label><input className="input" placeholder="300" /></div>
        </div>
      </Modal>

      <Modal open={modal === "recepcion"} onClose={() => setModal(null)} title="Registrar recepción" subtitle="Validación contra orden de compra"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Recepción validada e ingresada a stock")} className="btn-primary">Validar recepción</button></>}>
        <div className="space-y-4">
          <div><label className="label">Orden de compra</label><select className="input">{purchaseOrders.filter((o) => o.estado !== "Recepcionado").map((o) => <option key={o.id}>{o.id} · {o.proveedor}</option>)}</select></div>
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-700">✓ Cantidades coinciden con la OC. Las diferencias se registrarán como incidencia.</div>
          <div><label className="label">Almacén de recepción</label><select className="input"><option>Lima Central</option><option>CDMX</option></select></div>
        </div>
      </Modal>
      <Toast show={!!toast} message={toast} />
    </div>
  );
}

export default function ComprasPage() {
  return <Suspense><ComprasInner /></Suspense>;
}
