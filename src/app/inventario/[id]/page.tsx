"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { Card, CardHeader, Stat, Table, Td, Tr, Badge, PageHeader, Segmented } from "@/components/ui";
import { Modal, Toast } from "@/components/Modal";
import { usd, num, dateFmt, daysUntil } from "@/lib/format";
import { products } from "@/lib/data";
import { Boxes, DollarSign, Warehouse, FileSearch, Plus, ShieldCheck } from "lucide-react";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const p = products.find((x) => x.id === id);
  const [tab, setTab] = useState("Lotes");
  const [modal, setModal] = useState(false);
  const [toast, setToast] = useState("");
  if (!p) return notFound();

  const flash = (m: string) => { setModal(false); setToast(m); setTimeout(() => setToast(""), 2400); };
  const traza = [
    { f: "2026-06-16", e: "Egreso a pedido PED-9001", c: -52 },
    { f: "2026-06-15", e: "Ingreso por OC-5499 (lote nuevo)", c: 27 },
    { f: "2026-06-10", e: "Transferencia a Trujillo", c: -40 },
    { f: "2026-06-01", e: "Ajuste por conteo físico", c: -3 },
    { f: "2026-05-20", e: "Ingreso por importación", c: 80 },
  ];

  return (
    <div>
      <PageHeader
        title={p.nombre}
        subtitle={`${p.sku} · ${p.marca} · ${p.categoria}`}
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Inventario", href: "/inventario" }, { label: p.sku }]}
        actions={
          <>
            <button onClick={() => setModal(true)} className="btn-outline"><Plus size={16} /> Nuevo ingreso</button>
            <button onClick={() => setTab("Trazabilidad")} className="btn-primary"><FileSearch size={16} /> Ver trazabilidad</button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        <Card className="p-6 lg:col-span-1 h-fit">
          <div className="flex h-32 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-violet-50 mb-4"><Boxes size={48} className="text-brand-400" /></div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-ink-500">SKU</span><span className="font-medium">{p.sku}</span></div>
            <div className="flex justify-between"><span className="text-ink-500">Marca</span><span className="font-medium">{p.marca}</span></div>
            <div className="flex justify-between"><span className="text-ink-500">Unidad</span><span className="font-medium">{p.unidad}</span></div>
            <div className="flex justify-between"><span className="text-ink-500">Precio</span><span className="font-semibold text-brand-700">{usd(p.precio)}</span></div>
            <div className="flex justify-between"><span className="text-ink-500">Costo</span><span className="font-medium">{usd(p.costo)}</span></div>
            <div className="flex justify-between"><span className="text-ink-500">Margen</span><Badge tone="green">{Math.round(((p.precio - p.costo) / p.precio) * 100)}%</Badge></div>
          </div>
          <div className="mt-4 border-t border-ink-100 pt-4 space-y-2">
            <div className="flex items-center gap-2 text-sm text-ink-600"><ShieldCheck size={15} className="text-emerald-500" /> Reg. sanitario: {p.registroSanitario}</div>
            {p.consignacion && <Badge tone="violet">Disponible en consignación</Badge>}
          </div>
        </Card>

        <div className="lg:col-span-3 space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <Stat label="Stock total" value={`${p.stock} und`} tone={p.stock < p.stockMin ? "red" : "blue"} icon={<Boxes size={16} />} />
            <Stat label="Stock mínimo" value={`${p.stockMin} und`} tone="gray" icon={<Warehouse size={16} />} />
            <Stat label="Valor en stock" value={usd(p.stock * p.costo)} tone="green" icon={<DollarSign size={16} />} />
          </div>
          <Card>
            <div className="px-5 pt-4"><Segmented options={["Lotes", "Trazabilidad"]} value={tab} onChange={setTab} /></div>
            {tab === "Lotes" && (
              <Table head={["N° Lote", "Almacén", "Cantidad", "Ingreso", "Vencimiento", "Días", "Estado"]}>
                {p.lotes.map((l) => {
                  const d = daysUntil(l.vencimiento);
                  return (
                    <Tr key={l.id}>
                      <Td className="font-semibold text-ink-900">{l.numero}</Td>
                      <Td className="text-ink-600">{l.almacen}</Td>
                      <Td className="font-medium">{l.cantidad}</Td>
                      <Td className="text-ink-500">{dateFmt(l.ingreso)}</Td>
                      <Td className="text-ink-500">{dateFmt(l.vencimiento)}</Td>
                      <Td><span className={d <= 30 ? "font-semibold text-amber-600" : "text-ink-600"}>{d}</span></Td>
                      <Td>{d <= 15 ? <Badge tone="red">Crítico</Badge> : d <= 45 ? <Badge tone="amber">Vence pronto</Badge> : <Badge tone="green">Vigente</Badge>}</Td>
                    </Tr>
                  );
                })}
              </Table>
            )}
            {tab === "Trazabilidad" && (
              <div className="p-5">
                <ol className="relative border-l-2 border-ink-100 ml-2 space-y-5">
                  {traza.map((t, i) => (
                    <li key={i} className="ml-5">
                      <span className={`absolute -left-[9px] flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-white ${t.c > 0 ? "bg-emerald-500" : "bg-rose-500"}`} />
                      <div className="text-xs font-semibold text-ink-400">{dateFmt(t.f)}</div>
                      <div className="flex items-center gap-2"><span className="text-sm font-semibold text-ink-900">{t.e}</span><Badge tone={t.c > 0 ? "green" : "red"}>{t.c > 0 ? "+" : ""}{t.c}</Badge></div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </Card>
        </div>
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="Nuevo ingreso de lote" subtitle={p.nombre}
        footer={<><button onClick={() => setModal(false)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Lote ingresado correctamente")} className="btn-primary">Registrar</button></>}>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">N° de lote</label><input className="input" placeholder="LOT-2026-XX" /></div>
          <div><label className="label">Cantidad</label><input className="input" placeholder="50" /></div>
          <div><label className="label">Vencimiento</label><input type="date" className="input" /></div>
          <div><label className="label">Almacén</label><select className="input"><option>Lima Central</option><option>Santiago</option><option>CDMX</option></select></div>
        </div>
      </Modal>
      <Toast show={!!toast} message={toast} />
    </div>
  );
}
