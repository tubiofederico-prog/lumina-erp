"use client";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Card, CardHeader, Stat, Table, Td, Tr, StatusBadge, Badge, PageHeader, Segmented, Toolbar, Progress } from "@/components/ui";
import { Modal, Toast } from "@/components/Modal";
import { DonutChart } from "@/components/charts";
import { usd, num, dateFmt, daysUntil } from "@/lib/format";
import { products, almacenes, countries } from "@/lib/data";
import { Boxes, PackageX, Clock, Warehouse, Plus, Search, ArrowDownUp, FileSearch, AlertTriangle, ArrowRight, Upload } from "lucide-react";

const movimientos = [
  { id: "M-1", tipo: "Ingreso", producto: "Lente intraocular EDOF Vivity", cantidad: 27, almacen: "Lima Central", fecha: "2026-06-15", ref: "OC-5499", usuario: "Carla Núñez" },
  { id: "M-2", tipo: "Egreso", producto: "Viscoelástico HPMC 2% 2ml", cantidad: -52, almacen: "Lima Central", fecha: "2026-06-16", ref: "PED-9001", usuario: "Hugo Salas" },
  { id: "M-3", tipo: "Transferencia", producto: "Cuchillete oftálmico 15°", cantidad: -40, almacen: "Lima → Trujillo", fecha: "2026-06-14", ref: "TR-220", usuario: "Carla Núñez" },
  { id: "M-4", tipo: "Ajuste", producto: "Cánula irrigación 23G", cantidad: -3, almacen: "Lima Central", fecha: "2026-06-13", ref: "AJ-118", usuario: "Hugo Salas" },
  { id: "M-5", tipo: "Ingreso", producto: "Lente multifocal PanOptix", cantidad: 19, almacen: "CDMX", fecha: "2026-06-12", ref: "OC-5503", usuario: "Mariana Cruz" },
];

function InvInner() {
  const params = useSearchParams();
  const [tab, setTab] = useState("Productos");
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("Todas");
  const [modal, setModal] = useState<null | "ingreso" | "ajuste">(null);
  const [toast, setToast] = useState("");

  useEffect(() => { if (params.get("ingreso")) setModal("ingreso"); }, [params]);

  const cats = ["Todas", "Lentes intraoculares", "Implantes", "Cuchilletas", "Viscoelásticos", "Suturas", "Insumos"];
  const fProducts = products.filter((p) => cat === "Todas" || p.categoria === cat).filter((p) => p.nombre.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));
  const stockBajo = products.filter((p) => p.stock < p.stockMin);
  const porVencer = products.flatMap((p) => p.lotes.map((l) => ({ p, l }))).filter((x) => daysUntil(x.l.vencimiento) <= 45);
  const valorInventario = products.reduce((a, p) => a + p.stock * p.costo, 0);
  const mix = cats.slice(1).map((c) => ({ name: c, value: products.filter((p) => p.categoria === c).reduce((a, p) => a + p.stock, 0) })).filter((x) => x.value > 0);
  const flash = (m: string) => { setModal(null); setToast(m); setTimeout(() => setToast(""), 2500); };

  return (
    <div>
      <PageHeader
        title="Inventario y Almacenes"
        subtitle="Control de stock, lotes, vencimientos y trazabilidad"
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Inventario" }]}
        actions={
          <>
            <button onClick={() => setModal("ajuste")} className="btn-outline"><ArrowDownUp size={16} /> Ajustar stock</button>
            <button onClick={() => setModal("ingreso")} className="btn-primary"><Plus size={16} /> Nuevo ingreso</button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="SKUs activos" value={`${products.length}`} tone="blue" icon={<Boxes size={18} />} />
        <Stat label="Valor de inventario" value={usd(valorInventario)} tone="green" icon={<Warehouse size={18} />} />
        <Stat label="Stock bajo" value={`${stockBajo.length}`} tone="red" icon={<PackageX size={18} />} href="/inventario/stock-bajo" />
        <Stat label="Próximos a vencer" value={`${porVencer.length} lotes`} tone="amber" icon={<Clock size={18} />} href="/inventario/vencimientos" />
      </div>

      <div className="mt-6"><Segmented options={["Productos", "Almacenes", "Movimientos", "Resumen"]} value={tab} onChange={setTab} /></div>

      {tab === "Productos" && (
        <Card className="mt-4">
          <div className="p-4 border-b border-ink-50">
            <Toolbar>
              <div className="relative flex-1 min-w-[220px]"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar producto o SKU…" className="input pl-9" /></div>
              <select value={cat} onChange={(e) => setCat(e.target.value)} className="input max-w-[220px]">{cats.map((c) => <option key={c}>{c}</option>)}</select>
            </Toolbar>
          </div>
          <Table head={["Producto", "Categoría", "Marca", "Stock", "Mínimo", "Precio", "Vencimiento próx.", ""]}>
            {fProducts.map((p) => {
              const next = p.lotes.slice().sort((a, b) => a.vencimiento.localeCompare(b.vencimiento))[0];
              const d = daysUntil(next.vencimiento);
              return (
                <Tr key={p.id} href={`/inventario/${p.id}`}>
                  <Td><div className="font-semibold text-ink-900 max-w-[240px] truncate">{p.nombre}</div><div className="text-xs text-ink-400">{p.sku}{p.consignacion && " · Consignación"}</div></Td>
                  <Td><Badge tone="gray">{p.categoria}</Badge></Td>
                  <Td className="text-ink-600">{p.marca}</Td>
                  <Td><span className={`font-bold ${p.stock < p.stockMin ? "text-rose-600" : "text-ink-900"}`}>{p.stock}</span></Td>
                  <Td className="text-ink-400">{p.stockMin}</Td>
                  <Td className="font-medium">{usd(p.precio)}</Td>
                  <Td><span className={d <= 30 ? "font-semibold text-amber-600" : "text-ink-500"}>{dateFmt(next.vencimiento)}</span></Td>
                  <Td>{p.stock < p.stockMin ? <Badge tone="red">Reponer</Badge> : d <= 30 ? <Badge tone="amber">Vence pronto</Badge> : <Badge tone="green">OK</Badge>}</Td>
                </Tr>
              );
            })}
          </Table>
        </Card>
      )}

      {tab === "Almacenes" && (
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {almacenes.map((a) => (
            <Card key={a.id} className="p-5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-semibold text-ink-900"><Warehouse size={18} className="text-brand-500" /> {a.nombre}</span>
                <Badge tone="gray">{countries.find((c) => c.code === a.pais)?.flag} {a.pais}</Badge>
              </div>
              <div className="mt-4 space-y-1.5 text-sm">
                <div className="flex justify-between"><span className="text-ink-500">Responsable</span><span className="font-medium">{a.responsable}</span></div>
                <div className="flex justify-between"><span className="text-ink-500">Items en stock</span><span className="font-medium">{num(a.items)}</span></div>
              </div>
              <div className="mt-4">
                <div className="mb-1 flex justify-between text-xs"><span className="text-ink-500">Ocupación</span><span className="font-semibold">{a.capacidad}%</span></div>
                <Progress value={a.capacidad} tone={a.capacidad > 85 ? "rose" : a.capacidad > 70 ? "amber" : "brand"} />
              </div>
              <button onClick={() => setModal("ingreso")} className="btn-outline mt-4 w-full text-xs !py-2">Gestionar almacén</button>
            </Card>
          ))}
        </div>
      )}

      {tab === "Movimientos" && (
        <Card className="mt-4">
          <CardHeader title="Movimientos de inventario" subtitle="Ingresos, egresos, transferencias y ajustes" />
          <Table head={["Tipo", "Producto", "Cantidad", "Almacén", "Referencia", "Usuario", "Fecha"]}>
            {movimientos.map((m) => (
              <Tr key={m.id}>
                <Td><Badge tone={m.tipo === "Ingreso" ? "green" : m.tipo === "Egreso" ? "red" : m.tipo === "Transferencia" ? "blue" : "amber"}>{m.tipo}</Badge></Td>
                <Td className="font-medium text-ink-800 max-w-[220px] truncate">{m.producto}</Td>
                <Td className={`font-bold ${m.cantidad > 0 ? "text-emerald-600" : "text-rose-600"}`}>{m.cantidad > 0 ? "+" : ""}{m.cantidad}</Td>
                <Td className="text-ink-600">{m.almacen}</Td>
                <Td className="text-brand-600 font-medium">{m.ref}</Td>
                <Td className="text-ink-500">{m.usuario}</Td>
                <Td className="text-xs text-ink-500">{dateFmt(m.fecha)}</Td>
              </Tr>
            ))}
          </Table>
        </Card>
      )}

      {tab === "Resumen" && (
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-1"><CardHeader title="Stock por categoría" subtitle="Unidades" /><div className="px-3 pb-4"><DonutChart data={mix} /></div></Card>
          <Card className="lg:col-span-2">
            <CardHeader title="Alertas de inventario" subtitle="Diferencias y vencimientos" />
            <div className="divide-y divide-ink-50">
              <Link href="/inventario/stock-bajo" className="flex items-center gap-3 px-5 py-3.5 hover:bg-brand-50/40"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600"><PackageX size={17} /></span><div className="flex-1"><div className="text-sm font-semibold text-ink-900">{stockBajo.length} productos bajo el stock mínimo</div><div className="text-xs text-ink-500">Requieren reposición urgente</div></div><ArrowRight size={16} className="text-ink-300" /></Link>
              <Link href="/inventario/vencimientos" className="flex items-center gap-3 px-5 py-3.5 hover:bg-brand-50/40"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600"><Clock size={17} /></span><div className="flex-1"><div className="text-sm font-semibold text-ink-900">{porVencer.length} lotes próximos a vencer</div><div className="text-xs text-ink-500">Revisar rotación FEFO</div></div><ArrowRight size={16} className="text-ink-300" /></Link>
              <div className="flex items-center gap-3 px-5 py-3.5"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600"><AlertTriangle size={17} /></span><div className="flex-1"><div className="text-sm font-semibold text-ink-900">Diferencia stock físico vs. sistema</div><div className="text-xs text-ink-500">Cánula 23G: -3 unidades detectadas en conteo</div></div><Badge tone="amber">Por conciliar</Badge></div>
            </div>
          </Card>
        </div>
      )}

      {/* Modales */}
      <Modal open={modal === "ingreso"} onClose={() => setModal(null)} title="Nuevo ingreso de mercadería" subtitle="Carga rápida / ingreso masivo de lotes" size="lg"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Ingreso registrado y lotes actualizados")} className="btn-primary">Registrar ingreso</button></>}>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Producto</label><select className="input">{products.map((p) => <option key={p.id}>{p.nombre}</option>)}</select></div>
          <div><label className="label">Almacén destino</label><select className="input">{almacenes.map((a) => <option key={a.id}>{a.nombre}</option>)}</select></div>
          <div><label className="label">N° de lote</label><input className="input" placeholder="ALC-2026-X01" /></div>
          <div><label className="label">Cantidad</label><input className="input" placeholder="50" /></div>
          <div><label className="label">Fecha de vencimiento</label><input type="date" className="input" /></div>
          <div><label className="label">Orden de compra</label><select className="input"><option>OC-5501</option><option>OC-5502</option><option>Sin OC</option></select></div>
          <div className="col-span-2 rounded-xl border-2 border-dashed border-ink-200 p-5 text-center text-sm text-ink-500"><Upload size={20} className="mx-auto mb-2 text-ink-400" /> Arrastra un Excel para ingreso masivo de lotes (mock)</div>
        </div>
      </Modal>

      <Modal open={modal === "ajuste"} onClose={() => setModal(null)} title="Ajustar stock" subtitle="Ajuste manual con motivo"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Ajuste de stock registrado")} className="btn-primary">Aplicar ajuste</button></>}>
        <div className="space-y-4">
          <div><label className="label">Producto</label><select className="input">{products.map((p) => <option key={p.id}>{p.nombre}</option>)}</select></div>
          <div className="grid grid-cols-2 gap-4"><div><label className="label">Tipo</label><select className="input"><option>Merma</option><option>Conteo físico</option><option>Devolución</option></select></div><div><label className="label">Cantidad (+/-)</label><input className="input" placeholder="-3" /></div></div>
          <div><label className="label">Motivo</label><textarea className="input" rows={2} placeholder="Detalle del ajuste…" /></div>
        </div>
      </Modal>
      <Toast show={!!toast} message={toast} />
    </div>
  );
}

export default function InventarioPage() {
  return <Suspense><InvInner /></Suspense>;
}
