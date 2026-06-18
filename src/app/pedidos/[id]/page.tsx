"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { Card, CardHeader, Table, Td, Tr, StatusBadge, Badge, PageHeader, Avatar } from "@/components/ui";
import { Toast } from "@/components/Modal";
import { usd, dateFmt } from "@/lib/format";
import { orders, clients, countries } from "@/lib/data";
import { Check, Warehouse, FileText, Truck, Package, Printer } from "lucide-react";

const FLOW = ["pendiente", "confirmado", "preparado", "despachado", "entregado", "facturado"];

export default function OrderDetail() {
  const { id } = useParams<{ id: string }>();
  const order = orders.find((o) => o.id === id);
  const [toast, setToast] = useState("");
  if (!order) return notFound();

  const client = clients.find((c) => c.id === order.clienteId);
  const currentStep = FLOW.indexOf(order.estado);
  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(""), 2400); };

  return (
    <div>
      <PageHeader
        title={`Pedido ${order.id}`}
        subtitle={`${order.cliente} · ${dateFmt(order.fecha)}`}
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Pedidos", href: "/pedidos" }, { label: order.id }]}
        actions={
          <>
            <button onClick={() => flash("Pedido enviado a almacén")} className="btn-outline"><Warehouse size={16} /> Enviar a almacén</button>
            <button onClick={() => flash("Factura generada correctamente")} className="btn-primary"><FileText size={16} /> Generar factura</button>
          </>
        }
      />

      {/* Estado / timeline */}
      <Card className="p-5 mb-6">
        <div className="flex items-center overflow-x-auto">
          {FLOW.map((st, i) => (
            <div key={st} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-1.5 px-2">
                <span className={`flex h-9 w-9 items-center justify-center rounded-full ${i <= currentStep ? "bg-brand-600 text-white" : "bg-ink-100 text-ink-400"}`}>
                  {i < currentStep ? <Check size={16} /> : i === 0 ? <FileText size={15} /> : i === 2 ? <Package size={15} /> : i === 3 ? <Truck size={15} /> : i + 1}
                </span>
                <span className={`text-[11px] font-semibold capitalize whitespace-nowrap ${i <= currentStep ? "text-ink-900" : "text-ink-400"}`}>{st}</span>
              </div>
              {i < FLOW.length - 1 && <div className={`mx-1 h-0.5 flex-1 ${i < currentStep ? "bg-brand-500" : "bg-ink-100"}`} />}
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader title="Detalle del pedido" subtitle={`${order.lineas.length} líneas · ${order.condicion}`} action={<button onClick={() => flash("Generando PDF…")} className="btn-ghost !py-1.5"><Printer size={15} /> Imprimir</button>} />
            <Table head={["Producto", "Lote", "Cantidad", "Precio", "Subtotal"]}>
              {order.lineas.map((l, i) => (
                <Tr key={i} href={`/inventario/${l.productId}`}>
                  <Td className="font-medium text-ink-800 max-w-[260px] truncate">{l.nombre}</Td>
                  <Td><Badge tone="gray">{l.lote}</Badge></Td>
                  <Td>{l.cantidad}</Td>
                  <Td>{usd(l.precio)}</Td>
                  <Td className="font-semibold">{usd(l.precio * l.cantidad)}</Td>
                </Tr>
              ))}
            </Table>
            <div className="flex justify-end border-t border-ink-100 px-5 py-4">
              <div className="w-64 space-y-1.5 text-sm">
                <div className="flex justify-between text-ink-500"><span>Subtotal</span><span>{usd(order.total / 1.18)}</span></div>
                <div className="flex justify-between text-ink-500"><span>IGV (18%)</span><span>{usd(order.total - order.total / 1.18)}</span></div>
                <div className="flex justify-between border-t border-ink-100 pt-1.5 text-base font-bold text-ink-900"><span>Total</span><span className="text-brand-700">{usd(order.total)}</span></div>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink-400">Cliente</h3>
            {client && (
              <Link href={`/crm/${client.id}`} className="flex items-center gap-3 hover:opacity-80">
                <Avatar name={client.nombre} size={42} />
                <div><div className="font-semibold text-ink-900">{client.nombre}</div><div className="text-xs text-ink-500">{client.ciudad} · {client.contacto}</div></div>
              </Link>
            )}
            <div className="mt-4 space-y-2 border-t border-ink-100 pt-4 text-sm">
              <div className="flex justify-between"><span className="text-ink-500">País</span><span className="font-medium">{countries.find((c) => c.code === order.pais)?.flag} {countries.find((c) => c.code === order.pais)?.name}</span></div>
              <div className="flex justify-between"><span className="text-ink-500">Vendedor</span><span className="font-medium">{order.vendedor}</span></div>
              <div className="flex justify-between"><span className="text-ink-500">Condición</span><Badge tone="violet">{order.condicion}</Badge></div>
              <div className="flex justify-between"><span className="text-ink-500">Estado</span><StatusBadge value={order.estado} /></div>
            </div>
          </Card>
          <Card className="p-5">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink-400">Acciones</h3>
            <div className="space-y-2">
              <Link href="/logistica" className="btn-outline w-full justify-start"><Truck size={15} /> Ver despacho</Link>
              <Link href="/cobranzas" className="btn-outline w-full justify-start"><FileText size={15} /> Ver facturación</Link>
              <button onClick={() => flash("Pedido marcado como entregado")} className="btn-outline w-full justify-start"><Check size={15} /> Marcar entregado</button>
            </div>
          </Card>
        </div>
      </div>
      <Toast show={!!toast} message={toast} />
    </div>
  );
}
