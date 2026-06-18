"use client";
import { useState } from "react";
import { Card, CardHeader, Stat, Table, Td, Tr, Badge, PageHeader, Segmented, Progress } from "@/components/ui";
import { Modal, Toast } from "@/components/Modal";
import { FlowChart, BarsChart } from "@/components/charts";
import { usd } from "@/lib/format";
import { flujoCaja, countries } from "@/lib/data";
import { Wallet, TrendingUp, TrendingDown, PiggyBank, Plus, Download, ArrowUpRight, ArrowDownRight } from "lucide-react";

const movimientos = [
  { id: "T-1", tipo: "Ingreso", concepto: "Cobranza factura F001-0451", monto: 2890, fecha: "2026-06-17", cat: "Ventas" },
  { id: "T-2", tipo: "Egreso", concepto: "Pago importación OC-5499 (Alcon)", monto: -118000, fecha: "2026-06-15", cat: "Compras" },
  { id: "T-3", tipo: "Ingreso", concepto: "Cobranza H. Universitario Bogotá", monto: 31000, fecha: "2026-06-14", cat: "Ventas" },
  { id: "T-4", tipo: "Egreso", concepto: "Planilla Junio (parcial)", monto: -42000, fecha: "2026-06-10", cat: "RRHH" },
  { id: "T-5", tipo: "Egreso", concepto: "Flete internacional Croma", monto: -8400, fecha: "2026-06-08", cat: "Logística" },
  { id: "T-6", tipo: "Ingreso", concepto: "Cobranza Visión Sana CDMX", monto: 41000, fecha: "2026-06-06", cat: "Ventas" },
];

export default function FinanzasPage() {
  const [tab, setTab] = useState("Flujo de caja");
  const [modal, setModal] = useState<null | "ingreso" | "egreso">(null);
  const [toast, setToast] = useState("");
  const flash = (m: string) => { setModal(null); setToast(m); setTimeout(() => setToast(""), 2500); };

  const ingresos = flujoCaja.reduce((a, m) => a + m.ingresos, 0) * 1000;
  const egresos = flujoCaja.reduce((a, m) => a + m.egresos, 0) * 1000;

  return (
    <div>
      <PageHeader
        title="Finanzas y Contabilidad"
        subtitle="Flujo de caja, ingresos, egresos y estados financieros"
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Finanzas" }]}
        actions={
          <>
            <button onClick={() => setModal("egreso")} className="btn-outline"><ArrowDownRight size={16} /> Nuevo egreso</button>
            <button onClick={() => setModal("ingreso")} className="btn-outline"><ArrowUpRight size={16} /> Nuevo ingreso</button>
            <button onClick={() => flash("Reporte exportado a Excel")} className="btn-primary"><Download size={16} /> Exportar</button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Ingresos (semestre)" value={usd(ingresos)} delta="+11.2%" tone="green" icon={<TrendingUp size={18} />} />
        <Stat label="Egresos (semestre)" value={usd(egresos)} tone="red" icon={<TrendingDown size={18} />} />
        <Stat label="Resultado neto" value={usd(ingresos - egresos)} delta="+8.4%" tone="blue" icon={<PiggyBank size={18} />} />
        <Stat label="Margen operativo" value={`${Math.round(((ingresos - egresos) / ingresos) * 100)}%`} tone="violet" icon={<Wallet size={18} />} />
      </div>

      <div className="mt-6"><Segmented options={["Flujo de caja", "Movimientos", "Presupuestos", "Consolidación"]} value={tab} onChange={setTab} /></div>

      {tab === "Flujo de caja" && (
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2"><CardHeader title="Flujo de caja" subtitle="Ingresos vs. egresos (miles US$)" /><div className="px-3 pb-4"><FlowChart data={flujoCaja} /></div></Card>
          <Card>
            <CardHeader title="Estados financieros" subtitle="Resumen ejecutivo" />
            <div className="space-y-2 p-5">
              {[
                { l: "Activo corriente", v: 2840000, t: "green" },
                { l: "Inventario valorizado", v: 1240000, t: "blue" },
                { l: "Cuentas por cobrar", v: 1221000, t: "amber" },
                { l: "Pasivo corriente", v: 980000, t: "red" },
                { l: "Patrimonio neto", v: 3320000, t: "violet" },
              ].map((e) => (
                <div key={e.l} className="flex items-center justify-between rounded-xl border border-ink-100 px-4 py-3">
                  <span className="text-sm text-ink-600">{e.l}</span><span className="font-semibold text-ink-900">{usd(e.v)}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === "Movimientos" && (
        <Card className="mt-4">
          <CardHeader title="Ingresos y egresos" subtitle="Movimientos de tesorería" />
          <Table head={["Concepto", "Categoría", "Tipo", "Fecha", "Monto"]}>
            {movimientos.map((m) => (
              <Tr key={m.id}>
                <Td className="font-medium text-ink-800">{m.concepto}</Td>
                <Td><Badge tone="gray">{m.cat}</Badge></Td>
                <Td><Badge tone={m.tipo === "Ingreso" ? "green" : "red"}>{m.tipo}</Badge></Td>
                <Td className="text-ink-500">{m.fecha}</Td>
                <Td className={`font-bold ${m.monto > 0 ? "text-emerald-600" : "text-rose-600"}`}>{m.monto > 0 ? "+" : ""}{usd(Math.abs(m.monto))}</Td>
              </Tr>
            ))}
          </Table>
        </Card>
      )}

      {tab === "Presupuestos" && (
        <Card className="mt-4">
          <CardHeader title="Presupuestos y comparación mensual" subtitle="Ejecución vs. presupuesto" />
          <div className="space-y-4 p-5">
            {[
              { l: "Compras / importaciones", pres: 420000, real: 377000 },
              { l: "Gastos de personal", pres: 260000, real: 248000 },
              { l: "Logística y fletes", pres: 90000, real: 104000 },
              { l: "Marketing comercial", pres: 60000, real: 41000 },
              { l: "Administración", pres: 80000, real: 76000 },
            ].map((p) => (
              <div key={p.l}>
                <div className="mb-1 flex justify-between text-sm"><span className="text-ink-700">{p.l}</span><span className={p.real > p.pres ? "font-semibold text-rose-600" : "font-semibold text-emerald-600"}>{usd(p.real)} / {usd(p.pres)}</span></div>
                <Progress value={(p.real / p.pres) * 100} tone={p.real > p.pres ? "rose" : "emerald"} />
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === "Consolidación" && (
        <Card className="mt-4">
          <CardHeader title="Consolidación financiera por país" subtitle="Resultado neto por sede (miles US$)" />
          <div className="px-3 pb-4"><BarsChart data={countries.map((c) => ({ name: c.flag + " " + c.code, neto: Math.round((c.ventasMes - c.porCobrar * 0.3) / 1000) }))} dataKey="neto" label="Resultado neto (miles)" color="#10b981" /></div>
        </Card>
      )}

      <Modal open={modal === "ingreso" || modal === "egreso"} onClose={() => setModal(null)} title={modal === "ingreso" ? "Nuevo ingreso" : "Nuevo egreso"} subtitle="Registro de tesorería"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash(`${modal === "ingreso" ? "Ingreso" : "Egreso"} registrado`)} className="btn-primary">Registrar</button></>}>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="label">Concepto</label><input className="input" /></div>
          <div><label className="label">Categoría</label><select className="input"><option>Ventas</option><option>Compras</option><option>RRHH</option><option>Logística</option><option>Administración</option></select></div>
          <div><label className="label">Monto (US$)</label><input className="input" placeholder="0.00" /></div>
          <div><label className="label">Fecha</label><input type="date" className="input" /></div>
          <div><label className="label">País</label><select className="input">{countries.map((c) => <option key={c.code}>{c.name}</option>)}</select></div>
        </div>
      </Modal>
      <Toast show={!!toast} message={toast} />
    </div>
  );
}
