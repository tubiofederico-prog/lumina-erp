"use client";
import { useState } from "react";
import { Card, CardHeader, Stat, Table, Td, Tr, Badge, PageHeader } from "@/components/ui";
import { Modal, Toast } from "@/components/Modal";
import { SalesAreaChart, BarsChart, DonutChart } from "@/components/charts";
import { usd, num } from "@/lib/format";
import { ventasMensuales, ventasPorCategoria, countries, sellers } from "@/lib/data";
import { BarChart3, FileText, Download, FileSpreadsheet, Filter, TrendingUp, Calendar, CheckCircle2 } from "lucide-react";

const REPORTS = [
  { id: "R1", n: "Ventas mensuales", d: "Detalle de ventas por mes, país y producto", icon: TrendingUp, tone: "bg-brand-50 text-brand-600" },
  { id: "R2", n: "Ventas semestrales", d: "Consolidado del semestre con tendencias", icon: BarChart3, tone: "bg-violet-50 text-violet-600" },
  { id: "R3", n: "Reporte por país", d: "Performance comparativo multipaís", icon: BarChart3, tone: "bg-cyan-50 text-cyan-600" },
  { id: "R4", n: "Reporte por vendedor", d: "Cumplimiento de cuota y comisiones", icon: TrendingUp, tone: "bg-emerald-50 text-emerald-600" },
  { id: "R5", n: "Inventario y stock", d: "Valorización y rotación de productos", icon: FileText, tone: "bg-amber-50 text-amber-600" },
  { id: "R6", n: "Vencimientos", d: "Lotes próximos a vencer y valor en riesgo", icon: Calendar, tone: "bg-rose-50 text-rose-600" },
  { id: "R7", n: "Cobranza", d: "Aging de cartera y cuentas por cobrar", icon: FileText, tone: "bg-brand-50 text-brand-600" },
  { id: "R8", n: "Financiero", d: "Flujo de caja y estados financieros", icon: BarChart3, tone: "bg-violet-50 text-violet-600" },
];

export default function ReportesPage() {
  const [gen, setGen] = useState<string | null>(null);
  const [toast, setToast] = useState("");
  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(""), 2500); };
  const report = REPORTS.find((r) => r.id === gen);

  return (
    <div>
      <PageHeader
        title="Business Intelligence y Reportes"
        subtitle="Análisis gerencial, reportes y exportación de datos"
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Reportes" }]}
        actions={
          <>
            <button onClick={() => flash("Exportado a Excel")} className="btn-outline"><FileSpreadsheet size={16} /> Excel</button>
            <button onClick={() => flash("Exportado a PDF")} className="btn-primary"><Download size={16} /> Exportar PDF</button>
          </>
        }
      />

      {/* Filtros */}
      <Card className="p-4 mb-6">
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-ink-700"><Filter size={16} /> Filtros:</div>
          <div><label className="label">País</label><select className="input min-w-[140px]"><option>Todos</option>{countries.map((c) => <option key={c.code}>{c.name}</option>)}</select></div>
          <div><label className="label">Desde</label><input type="date" className="input" defaultValue="2026-01-01" /></div>
          <div><label className="label">Hasta</label><input type="date" className="input" defaultValue="2026-06-30" /></div>
          <div><label className="label">Vendedor</label><select className="input min-w-[160px]"><option>Todos</option>{sellers.map((s) => <option key={s.id}>{s.nombre}</option>)}</select></div>
          <button onClick={() => flash("Filtros aplicados")} className="btn-primary">Aplicar</button>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Ventas acumuladas" value={usd(countries.reduce((a, c) => a + c.ventasMes, 0) * 6)} tone="blue" icon={<TrendingUp size={18} />} />
        <Stat label="Ticket promedio" value={usd(4820)} tone="green" icon={<BarChart3 size={18} />} />
        <Stat label="Reportes generados" value="148" tone="violet" icon={<FileText size={18} />} />
        <Stat label="Países activos" value={`${countries.length}`} tone="cyan" icon={<BarChart3 size={18} />} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2"><CardHeader title="Ventas por país" subtitle="Evolución 6 meses (miles US$)" /><div className="px-3 pb-4"><SalesAreaChart data={ventasMensuales} keys={countries.map((c) => ({ key: c.code, label: c.name }))} /></div></Card>
        <Card><CardHeader title="Mix de productos" subtitle="Participación" /><div className="px-3 pb-4"><DonutChart data={ventasPorCategoria} /></div></Card>
      </div>

      <Card className="mt-6">
        <CardHeader title="Generador de reportes" subtitle="Selecciona un reporte para generarlo visualmente" />
        <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2 xl:grid-cols-4">
          {REPORTS.map((r) => (
            <button key={r.id} onClick={() => setGen(r.id)} className="flex flex-col items-start gap-2.5 rounded-xl border border-ink-100 p-4 text-left hover:border-brand-200 hover:shadow-soft transition">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${r.tone}`}><r.icon size={18} /></span>
              <div><div className="text-sm font-semibold text-ink-900">{r.n}</div><div className="mt-0.5 text-xs text-ink-500">{r.d}</div></div>
              <span className="mt-1 text-xs font-semibold text-brand-600">Generar reporte →</span>
            </button>
          ))}
        </div>
      </Card>

      <Modal open={!!gen} onClose={() => setGen(null)} title={`Reporte: ${report?.n ?? ""}`} subtitle="Vista previa generada · Ene–Jun 2026" size="lg"
        footer={<><button onClick={() => { setGen(null); flash("Reporte exportado a Excel"); }} className="btn-outline"><FileSpreadsheet size={15} /> Excel</button><button onClick={() => { setGen(null); flash("Reporte exportado a PDF"); }} className="btn-primary"><Download size={15} /> Exportar PDF</button></>}>
        <div className="space-y-4">
          <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700"><CheckCircle2 size={16} /> Reporte generado correctamente con los filtros aplicados.</div>
          <div className="rounded-xl border border-ink-100 p-3"><BarsChart data={countries.map((c) => ({ name: c.flag, v: Math.round(c.ventasMes / 1000) }))} dataKey="v" label="Miles US$" height={200} /></div>
          <Table head={["País", "Ventas", "Meta", "Cumpl.", "Crecim."]}>
            {countries.map((c) => (
              <Tr key={c.code}>
                <Td className="font-medium">{c.flag} {c.name}</Td>
                <Td>{usd(c.ventasMes)}</Td>
                <Td className="text-ink-500">{usd(c.metaMes)}</Td>
                <Td>{Math.round((c.ventasMes / c.metaMes) * 100)}%</Td>
                <Td><Badge tone="green">+{c.crecimiento}%</Badge></Td>
              </Tr>
            ))}
          </Table>
        </div>
      </Modal>
      <Toast show={!!toast} message={toast} />
    </div>
  );
}
