"use client";
import Link from "next/link";
import { Card, CardHeader, Stat, Table, Td, Tr, Badge, PageHeader } from "@/components/ui";
import { usd, dateFmt, daysUntil } from "@/lib/format";
import { products } from "@/lib/data";
import { Clock, AlertTriangle, TrendingDown } from "lucide-react";

export default function VencimientosPage() {
  const lotes = products.flatMap((p) => p.lotes.map((l) => ({ p, l, dias: daysUntil(l.vencimiento) })))
    .filter((x) => x.dias <= 120).sort((a, b) => a.dias - b.dias);
  const criticos = lotes.filter((x) => x.dias <= 15);
  const valorRiesgo = lotes.filter((x) => x.dias <= 45).reduce((a, x) => a + x.l.cantidad * x.p.costo, 0);

  return (
    <div>
      <PageHeader title="Alertas de vencimiento" subtitle="Control FEFO · lotes próximos a vencer" breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Inventario", href: "/inventario" }, { label: "Vencimientos" }]} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Stat label="Lotes ≤ 120 días" value={`${lotes.length}`} tone="amber" icon={<Clock size={18} />} />
        <Stat label="Críticos ≤ 15 días" value={`${criticos.length}`} tone="red" icon={<AlertTriangle size={18} />} />
        <Stat label="Valor en riesgo (≤45d)" value={usd(valorRiesgo)} tone="violet" icon={<TrendingDown size={18} />} />
      </div>
      <Card className="mt-6">
        <CardHeader title="Lotes por vencer" subtitle="Ordenado por proximidad de vencimiento" />
        <Table head={["Producto", "Lote", "Almacén", "Cantidad", "Vence", "Días restantes", "Valor", "Nivel"]}>
          {lotes.map((x, i) => (
            <Tr key={i} href={`/inventario/${x.p.id}`}>
              <Td className="font-medium text-ink-800 max-w-[220px] truncate">{x.p.nombre}</Td>
              <Td><Badge tone="gray">{x.l.numero}</Badge></Td>
              <Td className="text-ink-600">{x.l.almacen}</Td>
              <Td>{x.l.cantidad}</Td>
              <Td className="text-ink-500">{dateFmt(x.l.vencimiento)}</Td>
              <Td><span className={`font-bold ${x.dias <= 15 ? "text-rose-600" : x.dias <= 45 ? "text-amber-600" : "text-ink-700"}`}>{x.dias} días</span></Td>
              <Td className="font-medium">{usd(x.l.cantidad * x.p.costo)}</Td>
              <Td>{x.dias <= 15 ? <Badge tone="red">Crítico</Badge> : x.dias <= 45 ? <Badge tone="amber">Alto</Badge> : <Badge tone="blue">Medio</Badge>}</Td>
            </Tr>
          ))}
        </Table>
      </Card>
    </div>
  );
}
