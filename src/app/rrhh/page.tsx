"use client";
import { useState } from "react";
import { Card, CardHeader, Stat, Table, Td, Tr, StatusBadge, Badge, PageHeader, Avatar, Segmented, Progress } from "@/components/ui";
import { Modal, Toast } from "@/components/Modal";
import { usd, dateFmt, num } from "@/lib/format";
import { employees, countries } from "@/lib/data";
import { Briefcase, Users, DollarSign, CalendarCheck, Plus, FileText, Receipt } from "lucide-react";

export default function RRHHPage() {
  const [tab, setTab] = useState("Colaboradores");
  const [modal, setModal] = useState<null | "nuevo" | "planilla" | string>(null);
  const [toast, setToast] = useState("");
  const flash = (m: string) => { setModal(null); setToast(m); setTimeout(() => setToast(""), 2500); };

  const totalPlanilla = employees.reduce((a, e) => a + e.salario + e.comisiones, 0);
  const sel = typeof modal === "string" && modal.startsWith("E-") ? employees.find((e) => e.id === modal) : null;

  return (
    <div>
      <PageHeader
        title="Recursos Humanos"
        subtitle="Colaboradores, planillas, asistencia y comisiones"
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "RRHH" }]}
        actions={
          <>
            <button onClick={() => setModal("planilla")} className="btn-outline"><Receipt size={16} /> Generar planilla</button>
            <button onClick={() => setModal("nuevo")} className="btn-primary"><Plus size={16} /> Nuevo colaborador</button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Colaboradores" value={`${employees.length}`} tone="blue" icon={<Users size={18} />} />
        <Stat label="Planilla mensual" value={usd(totalPlanilla)} tone="green" icon={<DollarSign size={18} />} />
        <Stat label="Comisiones del mes" value={usd(employees.reduce((a, e) => a + e.comisiones, 0))} tone="violet" icon={<Briefcase size={18} />} />
        <Stat label="Asistencia promedio" value={`${Math.round(employees.reduce((a, e) => a + e.asistencia, 0) / employees.length)}%`} tone="cyan" icon={<CalendarCheck size={18} />} />
      </div>

      <div className="mt-6"><Segmented options={["Colaboradores", "Planilla", "Asistencia"]} value={tab} onChange={setTab} /></div>

      {tab === "Colaboradores" && (
        <Card className="mt-4">
          <CardHeader title="Listado de colaboradores" subtitle="Ficha y datos laborales" />
          <Table head={["Colaborador", "Cargo", "Área", "País", "Ingreso", "Salario", "Estado", ""]}>
            {employees.map((e) => (
              <Tr key={e.id} onClick={() => setModal(e.id)}>
                <Td><div className="flex items-center gap-2.5"><Avatar name={e.nombre} size={34} /><div><div className="font-semibold text-ink-900">{e.nombre}</div><div className="text-xs text-ink-400">{e.id}</div></div></div></Td>
                <Td className="text-ink-700">{e.cargo}</Td>
                <Td><Badge tone="gray">{e.area}</Badge></Td>
                <Td>{countries.find((c) => c.code === e.pais)?.flag} {e.pais}</Td>
                <Td className="text-ink-500">{dateFmt(e.ingreso)}</Td>
                <Td className="font-semibold">{usd(e.salario)}</Td>
                <Td><StatusBadge value={e.estado} /></Td>
                <Td><button className="text-brand-600 text-sm font-semibold">Ver liquidación</button></Td>
              </Tr>
            ))}
          </Table>
        </Card>
      )}

      {tab === "Planilla" && (
        <Card className="mt-4">
          <CardHeader title="Gestión de planillas" subtitle="Cálculo de remuneraciones · Junio 2026" action={<Badge tone="green">Total: {usd(totalPlanilla)}</Badge>} />
          <Table head={["Colaborador", "Salario base", "Comisiones", "Descuentos", "Beneficios", "Neto a pagar"]}>
            {employees.map((e) => {
              const desc = Math.round(e.salario * 0.13);
              const benef = Math.round(e.salario * 0.09);
              const neto = e.salario + e.comisiones - desc + benef;
              return (
                <Tr key={e.id}>
                  <Td><div className="flex items-center gap-2.5"><Avatar name={e.nombre} size={30} /><span className="font-medium">{e.nombre}</span></div></Td>
                  <Td>{usd(e.salario)}</Td>
                  <Td className="text-emerald-600 font-medium">{e.comisiones ? `+${usd(e.comisiones)}` : "—"}</Td>
                  <Td className="text-rose-600">-{usd(desc)}</Td>
                  <Td className="text-brand-600">+{usd(benef)}</Td>
                  <Td className="font-bold text-ink-900">{usd(neto)}</Td>
                </Tr>
              );
            })}
          </Table>
        </Card>
      )}

      {tab === "Asistencia" && (
        <Card className="mt-4">
          <CardHeader title="Control de asistencia" subtitle="Junio 2026" />
          <div className="space-y-3 p-5">
            {employees.map((e) => (
              <div key={e.id} className="flex items-center gap-4">
                <Avatar name={e.nombre} size={34} />
                <div className="w-48 min-w-0"><div className="text-sm font-medium text-ink-900 truncate">{e.nombre}</div><div className="text-xs text-ink-400">{e.cargo}</div></div>
                <div className="flex-1"><Progress value={e.asistencia} tone={e.asistencia >= 95 ? "emerald" : e.asistencia >= 90 ? "amber" : "rose"} /></div>
                <span className="w-12 text-right text-sm font-semibold">{e.asistencia}%</span>
                {e.estado === "licencia" && <Badge tone="amber">Licencia</Badge>}
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Modales */}
      <Modal open={modal === "nuevo"} onClose={() => setModal(null)} title="Nuevo colaborador" subtitle="Registro de personal"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Colaborador registrado")} className="btn-primary">Registrar</button></>}>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="label">Nombre completo</label><input className="input" /></div>
          <div><label className="label">Cargo</label><input className="input" placeholder="Ejecutivo Comercial" /></div>
          <div><label className="label">Área</label><select className="input"><option>Comercial</option><option>Logística</option><option>Finanzas</option><option>Administración</option></select></div>
          <div><label className="label">País</label><select className="input">{countries.map((c) => <option key={c.code}>{c.name}</option>)}</select></div>
          <div><label className="label">Salario (US$)</label><input className="input" placeholder="3000" /></div>
        </div>
      </Modal>

      <Modal open={modal === "planilla"} onClose={() => setModal(null)} title="Generar planilla" subtitle="Cálculo automático de remuneraciones"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Planilla generada · lista para aprobación")} className="btn-primary"><Receipt size={15} /> Generar planilla</button></>}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4"><div><label className="label">Período</label><select className="input"><option>Junio 2026</option><option>Mayo 2026</option></select></div><div><label className="label">País</label><select className="input"><option>Todos</option>{countries.map((c) => <option key={c.code}>{c.name}</option>)}</select></div></div>
          <div className="rounded-xl border border-ink-100 bg-ink-50 p-4 text-sm"><div className="flex justify-between"><span className="text-ink-500">Colaboradores</span><span className="font-semibold">{employees.length}</span></div><div className="flex justify-between mt-1"><span className="text-ink-500">Total estimado</span><span className="font-bold text-brand-700">{usd(totalPlanilla)}</span></div></div>
        </div>
      </Modal>

      <Modal open={!!sel} onClose={() => setModal(null)} title={sel?.nombre ?? ""} subtitle={`${sel?.cargo} · Liquidación Junio 2026`}
        footer={<button onClick={() => setModal(null)} className="btn-primary">Cerrar</button>}>
        {sel && (
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3"><Avatar name={sel.nombre} size={48} /><div><div className="font-semibold text-ink-900">{sel.nombre}</div><div className="text-ink-500">{sel.area} · Ingreso {dateFmt(sel.ingreso)}</div></div></div>
            <div className="rounded-xl border border-ink-100 divide-y divide-ink-50">
              <div className="flex justify-between px-4 py-2.5"><span className="text-ink-500">Salario base</span><span className="font-medium">{usd(sel.salario)}</span></div>
              <div className="flex justify-between px-4 py-2.5"><span className="text-ink-500">Comisiones</span><span className="font-medium text-emerald-600">+{usd(sel.comisiones)}</span></div>
              <div className="flex justify-between px-4 py-2.5"><span className="text-ink-500">Descuentos (13%)</span><span className="text-rose-600">-{usd(Math.round(sel.salario * 0.13))}</span></div>
              <div className="flex justify-between px-4 py-2.5"><span className="text-ink-500">Beneficios (9%)</span><span className="text-brand-600">+{usd(Math.round(sel.salario * 0.09))}</span></div>
              <div className="flex justify-between px-4 py-3 bg-ink-50"><span className="font-semibold text-ink-900">Neto a pagar</span><span className="font-bold text-ink-900">{usd(sel.salario + sel.comisiones - Math.round(sel.salario * 0.13) + Math.round(sel.salario * 0.09))}</span></div>
            </div>
          </div>
        )}
      </Modal>
      <Toast show={!!toast} message={toast} />
    </div>
  );
}
