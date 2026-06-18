"use client";
import { useState } from "react";
import Link from "next/link";
import { Card, CardHeader, Stat, Table, Td, Tr, StatusBadge, PageHeader, Segmented, Toolbar } from "@/components/ui";
import { usd } from "@/lib/format";
import { useCountry } from "@/components/CountryContext";
import { orders, countries } from "@/lib/data";
import { ShoppingCart, Clock, CheckCircle2, Truck, Plus, Search } from "lucide-react";

const ESTADOS = ["Todos", "pendiente", "confirmado", "preparado", "despachado", "entregado", "facturado"];

export default function PedidosPage() {
  const { country } = useCountry();
  const [estado, setEstado] = useState("Todos");
  const [query, setQuery] = useState("");

  const cFilter = (c: string) => country === "ALL" || c === country;
  const fOrders = orders.filter((o) => cFilter(o.pais))
    .filter((o) => estado === "Todos" || o.estado === estado)
    .filter((o) => o.id.toLowerCase().includes(query.toLowerCase()) || o.cliente.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <PageHeader
        title="Pedidos Comerciales"
        subtitle="Gestión del ciclo de pedidos · de la captura a la facturación"
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Pedidos" }]}
        actions={<Link href="/pedidos/nuevo" className="btn-primary"><Plus size={16} /> Nuevo pedido</Link>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Pedidos del mes" value={`${orders.filter((o) => cFilter(o.pais)).length}`} tone="blue" icon={<ShoppingCart size={18} />} />
        <Stat label="Pendientes" value={`${orders.filter((o) => cFilter(o.pais) && o.estado === "pendiente").length}`} tone="amber" icon={<Clock size={18} />} />
        <Stat label="En despacho" value={`${orders.filter((o) => cFilter(o.pais) && ["preparado", "despachado"].includes(o.estado)).length}`} tone="violet" icon={<Truck size={18} />} />
        <Stat label="Monto total" value={usd(orders.filter((o) => cFilter(o.pais)).reduce((a, o) => a + o.total, 0))} tone="green" icon={<CheckCircle2 size={18} />} />
      </div>

      {/* Pipeline de estados */}
      <div className="mt-6 flex items-center gap-1 overflow-x-auto rounded-2xl border border-ink-100 bg-white p-3 shadow-card">
        {["pendiente", "confirmado", "preparado", "despachado", "entregado", "facturado"].map((st, i) => {
          const count = orders.filter((o) => cFilter(o.pais) && o.estado === st).length;
          return (
            <div key={st} className="flex items-center">
              <div className="flex flex-col items-center px-4">
                <span className="text-lg font-bold text-ink-900">{count}</span>
                <span className="text-xs capitalize text-ink-500">{st}</span>
              </div>
              {i < 5 && <span className="text-ink-200">→</span>}
            </div>
          );
        })}
      </div>

      <Card className="mt-6">
        <div className="p-4 border-b border-ink-50">
          <Toolbar>
            <div className="relative flex-1 min-w-[220px]">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar pedido o cliente…" className="input pl-9" />
            </div>
            <Segmented options={ESTADOS} value={estado} onChange={setEstado} />
          </Toolbar>
        </div>
        <Table head={["Pedido", "Cliente", "País", "Vendedor", "Condición", "Total", "Estado", "Fecha"]}>
          {fOrders.map((o) => (
            <Tr key={o.id} href={`/pedidos/${o.id}`}>
              <Td className="font-semibold text-brand-700">{o.id}</Td>
              <Td className="max-w-[200px] truncate font-medium text-ink-800">{o.cliente}</Td>
              <Td>{countries.find((c) => c.code === o.pais)?.flag} {o.pais}</Td>
              <Td className="text-ink-500">{o.vendedor}</Td>
              <Td>{o.condicion}</Td>
              <Td className="font-semibold">{usd(o.total)}</Td>
              <Td><StatusBadge value={o.estado} /></Td>
              <Td className="text-xs text-ink-500">{o.fecha}</Td>
            </Tr>
          ))}
        </Table>
      </Card>
    </div>
  );
}
