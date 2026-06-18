"use client";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { Card, CardHeader, Stat, Table, Td, Tr, StatusBadge, Badge, PageHeader, Avatar, Progress } from "@/components/ui";
import { BarsChart } from "@/components/charts";
import { usd, num } from "@/lib/format";
import { sellers, clients, orders, visits, countries } from "@/lib/data";
import { Mail, Phone, MapPin, Target, TrendingUp, Users, ShoppingCart } from "lucide-react";

export default function SellerDetail() {
  const { id } = useParams<{ id: string }>();
  const s = sellers.find((x) => x.id === id);
  if (!s) return notFound();

  const sClients = clients.filter((c) => c.vendedor === s.nombre);
  const sOrders = orders.filter((o) => o.vendedor === s.nombre);
  const sVisits = visits.filter((v) => v.vendedor === s.nombre);
  const trend = [
    { name: "Ene", v: Math.round(s.ventasMes * 0.82) }, { name: "Feb", v: Math.round(s.ventasMes * 0.86) },
    { name: "Mar", v: Math.round(s.ventasMes * 0.9) }, { name: "Abr", v: Math.round(s.ventasMes * 0.94) },
    { name: "May", v: Math.round(s.ventasMes * 0.97) }, { name: "Jun", v: s.ventasMes },
  ];

  return (
    <div>
      <PageHeader
        title={s.nombre}
        subtitle={`Ejecutivo comercial · ${s.zona} · ${countries.find((c) => c.code === s.pais)?.name}`}
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Vendedores", href: "/vendedores" }, { label: s.nombre }]}
        actions={<Badge tone={s.actividad === "alta" ? "green" : s.actividad === "media" ? "amber" : "red"} dot>Actividad {s.actividad}</Badge>}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="p-6 h-fit">
          <div className="flex items-center gap-4">
            <Avatar name={s.nombre} size={64} />
            <div><h2 className="text-lg font-bold text-ink-900">{s.nombre}</h2><div className="text-sm text-ink-500">{s.id}</div></div>
          </div>
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex items-center gap-3 text-ink-600"><Mail size={16} className="text-ink-400" /> {s.email}</div>
            <div className="flex items-center gap-3 text-ink-600"><Phone size={16} className="text-ink-400" /> {s.telefono}</div>
            <div className="flex items-center gap-3 text-ink-600"><MapPin size={16} className="text-ink-400" /> {s.zona}</div>
          </div>
          <div className="mt-6 border-t border-ink-100 pt-4">
            <div className="mb-1.5 flex justify-between text-sm"><span className="text-ink-500">Cumplimiento de cuota</span><span className="font-semibold">{Math.round((s.ventasMes / s.meta) * 100)}%</span></div>
            <Progress value={(s.ventasMes / s.meta) * 100} tone={s.ventasMes >= s.meta ? "emerald" : "amber"} />
            <div className="mt-1.5 flex justify-between text-xs text-ink-400"><span>{usd(s.ventasMes)}</span><span>Meta {usd(s.meta)}</span></div>
          </div>
        </Card>

        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Stat label="Ventas mes" value={usd(s.ventasMes)} tone="blue" icon={<TrendingUp size={16} />} />
            <Stat label="Clientes" value={`${s.clientes}`} tone="cyan" icon={<Users size={16} />} />
            <Stat label="Cierre" value={`${s.cierreRate}%`} tone="green" icon={<Target size={16} />} />
            <Stat label="Por cobrar" value={usd(s.porCobrar)} tone="amber" icon={<ShoppingCart size={16} />} />
          </div>
          <Card>
            <CardHeader title="Evolución de ventas" subtitle="Últimos 6 meses (US$)" />
            <div className="px-3 pb-4"><BarsChart data={trend} dataKey="v" label="Ventas (US$)" /></div>
          </Card>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader title="Cartera de clientes" subtitle={`${sClients.length} cuentas asignadas`} />
          <Table head={["Cliente", "Estado", "Saldo"]}>
            {sClients.map((c) => (
              <Tr key={c.id} href={`/crm/${c.id}`}>
                <Td className="font-medium text-ink-800 max-w-[220px] truncate">{c.nombre}</Td>
                <Td><StatusBadge value={c.estado} /></Td>
                <Td className={c.saldo > 0 ? "font-semibold text-amber-600" : "text-ink-400"}>{usd(c.saldo)}</Td>
              </Tr>
            ))}
          </Table>
        </Card>
        <Card>
          <CardHeader title="Visitas recientes" subtitle="Actividad de campo" />
          <div className="divide-y divide-ink-50">
            {sVisits.length ? sVisits.map((v) => (
              <div key={v.id} className="px-5 py-3">
                <div className="flex items-center justify-between"><span className="font-semibold text-sm text-ink-900">{v.cliente}</span><StatusBadge value={v.resultado === "venta" ? "Ganada" : v.resultado} /></div>
                <div className="mt-1 text-xs text-ink-500">{v.checkIn}–{v.checkOut} · {v.nota}</div>
              </div>
            )) : <div className="px-5 py-8 text-center text-sm text-ink-400">Sin visitas registradas</div>}
            {sOrders.length > 0 && (
              <div className="px-5 py-3 bg-ink-50/50">
                <div className="text-xs font-semibold uppercase tracking-wide text-ink-400">Pedidos cerrados ({sOrders.length})</div>
                {sOrders.map((o) => <Link key={o.id} href={`/pedidos/${o.id}`} className="mt-1 flex justify-between text-sm hover:text-brand-600"><span>{o.id} · {o.cliente}</span><span className="font-medium">{usd(o.total)}</span></Link>)}
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
