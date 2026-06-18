"use client";
import { useState } from "react";
import Link from "next/link";
import { Card, CardHeader, Stat, Table, Td, Tr, StatusBadge, Badge, PageHeader, Progress, Segmented } from "@/components/ui";
import { BarsChart, SalesAreaChart } from "@/components/charts";
import { Modal, Toast } from "@/components/Modal";
import { usd, num, pct } from "@/lib/format";
import { countries, ventasMensuales, almacenes, sysUsers } from "@/lib/data";
import { Globe2, DollarSign, Users, Wallet, Building2, Settings2, Shield } from "lucide-react";

export default function MultipaisPage() {
  const [view, setView] = useState("Comparativo");
  const [cfgOpen, setCfgOpen] = useState<string | null>(null);
  const [toast, setToast] = useState(false);

  const totalV = countries.reduce((a, c) => a + c.ventasMes, 0);
  const totalMeta = countries.reduce((a, c) => a + c.metaMes, 0);
  const totalCob = countries.reduce((a, c) => a + c.porCobrar, 0);
  const totalCli = countries.reduce((a, c) => a + c.clientes, 0);

  return (
    <div>
      <PageHeader
        title="Gestión Multipaís"
        subtitle="Operación regional consolidada · Perú · Chile · Colombia · México · Paraguay"
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Multipaís" }]}
        actions={<Segmented options={["Comparativo", "Consolidado", "Configuración"]} value={view} onChange={setView} />}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Ventas regionales" value={usd(totalV)} delta="+13.8%" tone="blue" icon={<DollarSign size={18} />} />
        <Stat label="Cumplimiento meta" value={`${Math.round((totalV / totalMeta) * 100)}%`} delta="+2.1%" tone="green" icon={<Globe2 size={18} />} />
        <Stat label="Por cobrar regional" value={usd(totalCob)} tone="amber" icon={<Wallet size={18} />} />
        <Stat label="Clientes totales" value={num(totalCli)} delta="+6.0%" tone="cyan" icon={<Users size={18} />} />
      </div>

      {view === "Comparativo" && (
        <>
          <Card className="mt-6">
            <CardHeader title="Comparativo por país" subtitle="Ventas, meta y cumplimiento del mes" />
            <Table head={["País", "Sede", "Estado", "Ventas", "Meta", "Cumplimiento", "Crecimiento", "Vendedores"]}>
              {countries.map((c) => (
                <Tr key={c.code}>
                  <Td><span className="flex items-center gap-2 font-semibold text-ink-900"><span className="text-lg">{c.flag}</span> {c.name}</span></Td>
                  <Td className="max-w-[200px] truncate text-xs text-ink-500">{c.sede}</Td>
                  <Td><StatusBadge value={c.estado} /></Td>
                  <Td className="font-semibold">{usd(c.ventasMes)}</Td>
                  <Td className="text-ink-500">{usd(c.metaMes)}</Td>
                  <Td>
                    <div className="w-28">
                      <div className="mb-1 text-xs font-semibold">{Math.round((c.ventasMes / c.metaMes) * 100)}%</div>
                      <Progress value={(c.ventasMes / c.metaMes) * 100} tone={c.ventasMes >= c.metaMes ? "emerald" : "amber"} />
                    </div>
                  </Td>
                  <Td><Badge tone={c.crecimiento > 15 ? "green" : "blue"}>{pct(c.crecimiento)}</Badge></Td>
                  <Td>{c.vendedores}</Td>
                </Tr>
              ))}
            </Table>
          </Card>

          <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
            <Card>
              <CardHeader title="Ventas por país" subtitle="Miles de US$" />
              <div className="px-3 pb-4"><BarsChart data={countries.map((c) => ({ name: c.flag, ventas: Math.round(c.ventasMes / 1000) }))} dataKey="ventas" label="Ventas (miles US$)" /></div>
            </Card>
            <Card>
              <CardHeader title="Por cobrar por país" subtitle="Miles de US$" />
              <div className="px-3 pb-4"><BarsChart data={countries.map((c) => ({ name: c.flag, cobrar: Math.round(c.porCobrar / 1000) }))} dataKey="cobrar" label="Por cobrar (miles US$)" color="#f59e0b" /></div>
            </Card>
          </div>
        </>
      )}

      {view === "Consolidado" && (
        <>
          <Card className="mt-6">
            <CardHeader title="Dashboard consolidado regional" subtitle="Evolución de ventas por país (miles US$)" />
            <div className="px-3 pb-4"><SalesAreaChart data={ventasMensuales} keys={countries.map((c) => ({ key: c.code, label: c.name }))} /></div>
          </Card>
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader title="Almacenes regionales" subtitle="Catálogo compartido · 7 centros de distribución" action={<Link href="/inventario" className="text-sm font-semibold text-brand-600 hover:underline">Inventario →</Link>} />
              <Table head={["Almacén", "País", "Ocupación", "Items"]}>
                {almacenes.map((a) => (
                  <Tr key={a.id}>
                    <Td className="font-medium text-ink-800"><span className="flex items-center gap-2"><Building2 size={15} className="text-ink-400" />{a.nombre}</span></Td>
                    <Td>{countries.find((c) => c.code === a.pais)?.flag} {a.pais}</Td>
                    <Td><div className="w-24"><Progress value={a.capacidad} tone={a.capacidad > 85 ? "rose" : "brand"} /></div></Td>
                    <Td>{num(a.items)}</Td>
                  </Tr>
                ))}
              </Table>
            </Card>
            <Card>
              <CardHeader title="Reportes consolidados" subtitle="Generación regional" />
              <div className="grid grid-cols-1 gap-2 px-5 pb-5">
                {["Ventas consolidadas por país", "Cobranzas regional", "Inventario y vencimientos global", "Comisiones comerciales regional", "Estados financieros consolidados"].map((r) => (
                  <Link key={r} href="/reportes" className="flex items-center justify-between rounded-xl border border-ink-100 px-4 py-3 text-sm font-medium text-ink-700 hover:border-brand-200 hover:bg-brand-50/40">
                    {r} <span className="text-brand-600">Generar →</span>
                  </Link>
                ))}
              </div>
            </Card>
          </div>
        </>
      )}

      {view === "Configuración" && (
        <>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {countries.map((c) => (
              <Card key={c.code} className="p-5">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-base font-semibold text-ink-900"><span className="text-2xl">{c.flag}</span> {c.name}</span>
                  <StatusBadge value={c.estado} />
                </div>
                <div className="mt-3 space-y-1.5 text-sm">
                  <div className="flex justify-between"><span className="text-ink-500">Moneda</span><span className="font-medium">{c.currency}</span></div>
                  <div className="flex justify-between"><span className="text-ink-500">Sede</span><span className="font-medium text-right max-w-[60%] truncate">{c.sede.split("—")[0]}</span></div>
                  <div className="flex justify-between"><span className="text-ink-500">Usuarios</span><span className="font-medium">{c.vendedores + 4}</span></div>
                  <div className="flex justify-between"><span className="text-ink-500">Clientes</span><span className="font-medium">{c.clientes}</span></div>
                </div>
                <button onClick={() => setCfgOpen(c.code)} className="btn-outline mt-4 w-full"><Settings2 size={15} /> Configurar sede</button>
              </Card>
            ))}
          </div>

          <Card className="mt-6">
            <CardHeader title="Usuarios y permisos por país" subtitle="Acceso segmentado por sede" action={<Link href="/admin/usuarios" className="text-sm font-semibold text-brand-600 hover:underline">Administrar →</Link>} />
            <Table head={["Usuario", "Rol", "País", "Estado", "Último acceso"]}>
              {sysUsers.map((u) => (
                <Tr key={u.id}>
                  <Td className="font-medium text-ink-800">{u.nombre}</Td>
                  <Td><span className="flex items-center gap-1.5 text-ink-600"><Shield size={14} className="text-ink-400" />{u.rol}</span></Td>
                  <Td>{u.pais === "ALL" ? "🌎 Regional" : `${countries.find((c) => c.code === u.pais)?.flag} ${u.pais}`}</Td>
                  <Td><StatusBadge value={u.estado} /></Td>
                  <Td className="text-xs text-ink-500">{u.ultimoAcceso}</Td>
                </Tr>
              ))}
            </Table>
          </Card>
        </>
      )}

      <Modal open={!!cfgOpen} onClose={() => setCfgOpen(null)} title={`Configuración de sede · ${countries.find((c) => c.code === cfgOpen)?.name ?? ""}`} subtitle="Parámetros operativos del país"
        footer={<><button onClick={() => setCfgOpen(null)} className="btn-ghost">Cancelar</button><button onClick={() => { setCfgOpen(null); setToast(true); setTimeout(() => setToast(false), 2500); }} className="btn-primary">Guardar cambios</button></>}>
        <div className="space-y-4">
          <div><label className="label">Moneda local</label><input className="input" defaultValue={countries.find((c) => c.code === cfgOpen)?.currency} /></div>
          <div><label className="label">Dirección de la sede</label><input className="input" defaultValue={countries.find((c) => c.code === cfgOpen)?.sede} /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">IGV / IVA (%)</label><input className="input" defaultValue="18" /></div>
            <div><label className="label">Comisión base (%)</label><input className="input" defaultValue="4.5" /></div>
          </div>
          <div><label className="label">Facturación electrónica</label>
            <select className="input"><option>Habilitada (SUNAT / SII / DIAN)</option><option>En implementación</option></select>
          </div>
        </div>
      </Modal>
      <Toast show={toast} message="Configuración de sede guardada correctamente" />
    </div>
  );
}
