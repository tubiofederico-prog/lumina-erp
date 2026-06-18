"use client";
import Link from "next/link";
import { useCountry } from "@/components/CountryContext";
import { Card, CardHeader, Stat, Table, Td, Tr, StatusBadge, Badge, PageHeader, Avatar, Progress } from "@/components/ui";
import { SalesAreaChart, BarsChart, DonutChart } from "@/components/charts";
import { money, usd, num, dateFmt, daysUntil } from "@/lib/format";
import {
  countries, ventasMensuales, ventasPorCategoria, sellers, products, orders, invoices, alerts, clients,
} from "@/lib/data";
import {
  DollarSign, Wallet, AlertTriangle, Clock, Users, ShoppingCart, TrendingUp, ArrowRight, PackageX, ChevronRight,
} from "lucide-react";

export default function DashboardPage() {
  const { country } = useCountry();
  const cFilter = (c: string) => country === "ALL" || c === country;

  const fSellers = sellers.filter((s) => cFilter(s.pais));
  const fProducts = products; // catálogo compartido
  const fOrders = orders.filter((o) => cFilter(o.pais));
  const fInvoices = invoices.filter((i) => cFilter(i.pais));
  const fClients = clients.filter((c) => cFilter(c.pais));

  const totalVentas = countries.filter((c) => cFilter(c.code)).reduce((a, c) => a + c.ventasMes, 0);
  const porCobrar = countries.filter((c) => cFilter(c.code)).reduce((a, c) => a + c.porCobrar, 0);
  const stockCritico = fProducts.filter((p) => p.stock < p.stockMin);
  const porVencer = fProducts.flatMap((p) => p.lotes.map((l) => ({ p, l }))).filter((x) => daysUntil(x.l.vencimiento) <= 45 && daysUntil(x.l.vencimiento) >= 0);
  const pedidosPendientes = fOrders.filter((o) => ["pendiente", "confirmado"].includes(o.estado));
  const vencidas = fInvoices.filter((i) => i.estado === "vencida");

  const salesKeys = country === "ALL"
    ? countries.map((c) => ({ key: c.code, label: c.name }))
    : [{ key: country, label: countries.find((c) => c.code === country)?.name ?? country }];

  return (
    <div>
      <PageHeader
        title="Dashboard Gerencial"
        subtitle={`Resumen ejecutivo · ${country === "ALL" ? "Operación consolidada (5 países)" : countries.find((c) => c.code === country)?.name} · Junio 2026`}
        actions={
          <>
            <Link href="/reportes" className="btn-outline">Ver reportes</Link>
            <Link href="/pedidos/nuevo" className="btn-primary"><ShoppingCart size={16} /> Nuevo pedido</Link>
          </>
        }
      />

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Ventas del mes" value={usd(totalVentas)} delta="+12.4%" tone="blue" icon={<DollarSign size={18} />} href="/reportes" />
        <Stat label="Cuentas por cobrar" value={usd(porCobrar)} delta="-3.1%" tone="amber" icon={<Wallet size={18} />} href="/cobranzas" />
        <Stat label="Stock crítico" value={`${stockCritico.length} productos`} tone="red" icon={<PackageX size={18} />} href="/inventario/stock-bajo" />
        <Stat label="Próximos a vencer" value={`${porVencer.length} lotes`} tone="violet" icon={<Clock size={18} />} href="/inventario/vencimientos" />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Clientes activos" value={num(fClients.filter((c) => c.estado === "activo").length)} delta="+5.0%" tone="cyan" icon={<Users size={18} />} href="/crm" />
        <Stat label="Pedidos pendientes" value={`${pedidosPendientes.length}`} tone="amber" icon={<ShoppingCart size={18} />} href="/pedidos" />
        <Stat label="Facturas vencidas" value={usd(vencidas.reduce((a, i) => a + (i.total - i.pagado), 0))} tone="red" icon={<AlertTriangle size={18} />} href="/cobranzas" />
        <Stat label="Cumplimiento meta" value={`${Math.round((totalVentas / countries.filter((c) => cFilter(c.code)).reduce((a, c) => a + c.metaMes, 0)) * 100)}%`} delta="+2.2%" tone="green" icon={<TrendingUp size={18} />} href="/multipais" />
      </div>

      {/* Charts row */}
      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Evolución de ventas" subtitle="Miles de US$ · últimos 6 meses" action={<Badge tone="green" dot>+12.4% YoY</Badge>} />
          <div className="px-3 pb-4"><SalesAreaChart data={ventasMensuales} keys={salesKeys} /></div>
        </Card>
        <Card>
          <CardHeader title="Mix por categoría" subtitle="Participación en ventas" />
          <div className="px-3 pb-4"><DonutChart data={ventasPorCategoria} /></div>
        </Card>
      </div>

      {/* Ventas por país / vendedor */}
      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader title="Ventas por país" subtitle="Mes en curso" action={<Link href="/multipais" className="text-sm font-semibold text-brand-600 hover:underline">Comparativo →</Link>} />
          <div className="px-3 pb-4">
            <BarsChart data={countries.map((c) => ({ name: c.flag + " " + c.code, ventas: Math.round(c.ventasMes / 1000) }))} dataKey="ventas" label="Ventas (miles US$)" />
          </div>
        </Card>
        <Card>
          <CardHeader title="Ranking de vendedores" subtitle="Cumplimiento de cuota" action={<Link href="/vendedores" className="text-sm font-semibold text-brand-600 hover:underline">Ver todos →</Link>} />
          <div className="divide-y divide-ink-50">
            {fSellers.slice().sort((a, b) => b.ventasMes - a.ventasMes).slice(0, 5).map((s, i) => (
              <Link key={s.id} href={`/vendedores/${s.id}`} className="flex items-center gap-3 px-5 py-3 hover:bg-brand-50/40">
                <span className="w-5 text-sm font-bold text-ink-400">{i + 1}</span>
                <Avatar name={s.nombre} size={34} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-ink-900">{s.nombre}</div>
                  <div className="text-xs text-ink-500">{s.zona} · {usd(s.ventasMes)}</div>
                </div>
                <div className="w-24">
                  <div className="mb-1 text-right text-xs font-semibold text-ink-600">{Math.round((s.ventasMes / s.meta) * 100)}%</div>
                  <Progress value={(s.ventasMes / s.meta) * 100} tone={s.ventasMes >= s.meta ? "emerald" : "amber"} />
                </div>
              </Link>
            ))}
          </div>
        </Card>
      </div>

      {/* Alertas + accesos rápidos */}
      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Alertas operativas" subtitle="Eventos que requieren atención" action={<Badge tone="red">{alerts.length} activas</Badge>} />
          <div className="divide-y divide-ink-50">
            {alerts.map((a) => (
              <Link key={a.id} href={a.link} className="flex items-center gap-3 px-5 py-3 hover:bg-brand-50/40">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${a.nivel === "crítico" ? "bg-rose-50 text-rose-600" : a.nivel === "alto" ? "bg-amber-50 text-amber-600" : "bg-brand-50 text-brand-600"}`}>
                  <AlertTriangle size={17} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-ink-900">{a.titulo}</div>
                  <div className="truncate text-xs text-ink-500">{a.detalle}</div>
                </div>
                <Badge tone={a.nivel === "crítico" ? "red" : a.nivel === "alto" ? "amber" : "blue"}>{a.nivel}</Badge>
                <ChevronRight size={16} className="text-ink-300" />
              </Link>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Accesos rápidos" />
          <div className="grid grid-cols-2 gap-3 px-5 pb-5">
            {[
              { label: "Reportes", href: "/reportes", icon: TrendingUp, tone: "bg-brand-50 text-brand-600" },
              { label: "Cobranzas", href: "/cobranzas", icon: Wallet, tone: "bg-amber-50 text-amber-600" },
              { label: "Inventario", href: "/inventario", icon: PackageX, tone: "bg-violet-50 text-violet-600" },
              { label: "Ventas", href: "/pedidos", icon: ShoppingCart, tone: "bg-emerald-50 text-emerald-600" },
              { label: "Vendedores", href: "/vendedores", icon: Users, tone: "bg-cyan-50 text-cyan-600" },
              { label: "Consignaciones", href: "/consignaciones", icon: TrendingUp, tone: "bg-rose-50 text-rose-600" },
            ].map((q) => (
              <Link key={q.href} href={q.href} className="flex flex-col items-start gap-2 rounded-xl border border-ink-100 p-3.5 hover:border-brand-200 hover:shadow-soft transition">
                <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${q.tone}`}><q.icon size={17} /></span>
                <span className="text-sm font-semibold text-ink-800">{q.label}</span>
              </Link>
            ))}
          </div>
        </Card>
      </div>

      {/* Pedidos recientes + Stock crítico */}
      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader title="Pedidos recientes" action={<Link href="/pedidos" className="text-sm font-semibold text-brand-600 hover:underline">Ver todos →</Link>} />
          <Table head={["Pedido", "Cliente", "Total", "Estado"]}>
            {fOrders.slice(0, 5).map((o) => (
              <Tr key={o.id} href={`/pedidos/${o.id}`}>
                <Td className="font-semibold text-brand-700">{o.id}</Td>
                <Td className="max-w-[180px] truncate">{o.cliente}</Td>
                <Td className="font-medium">{usd(o.total)}</Td>
                <Td><StatusBadge value={o.estado} /></Td>
              </Tr>
            ))}
          </Table>
        </Card>
        <Card>
          <CardHeader title="Stock crítico" subtitle="Por debajo del mínimo" action={<Link href="/inventario/stock-bajo" className="text-sm font-semibold text-brand-600 hover:underline">Gestionar →</Link>} />
          <Table head={["Producto", "Stock", "Mínimo", ""]}>
            {stockCritico.map((p) => (
              <Tr key={p.id} href={`/inventario/${p.id}`}>
                <Td className="max-w-[200px] truncate font-medium text-ink-800">{p.nombre}</Td>
                <Td><span className="font-bold text-rose-600">{p.stock}</span></Td>
                <Td className="text-ink-400">{p.stockMin}</Td>
                <Td><Badge tone="red">Reponer</Badge></Td>
              </Tr>
            ))}
          </Table>
        </Card>
      </div>
    </div>
  );
}
