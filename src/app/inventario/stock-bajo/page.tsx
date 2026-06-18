"use client";
import { useState } from "react";
import { Card, CardHeader, Table, Td, Tr, Badge, PageHeader, Progress } from "@/components/ui";
import { Modal, Toast } from "@/components/Modal";
import { usd } from "@/lib/format";
import { products } from "@/lib/data";
import { PackageX, ShoppingCart } from "lucide-react";

export default function StockBajoPage() {
  const [modal, setModal] = useState<string | null>(null);
  const [toast, setToast] = useState("");
  const low = products.filter((p) => p.stock < p.stockMin).sort((a, b) => a.stock / a.stockMin - b.stock / b.stockMin);
  const flash = (m: string) => { setModal(null); setToast(m); setTimeout(() => setToast(""), 2400); };

  return (
    <div>
      <PageHeader title="Productos con stock bajo" subtitle={`${low.length} productos por debajo del mínimo · requieren reposición`} breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Inventario", href: "/inventario" }, { label: "Stock bajo" }]} />
      <Card>
        <CardHeader title="Reposición urgente" subtitle="Ordenado por nivel de criticidad" action={<Badge tone="red">{low.length} críticos</Badge>} />
        <Table head={["Producto", "Categoría", "Stock actual", "Mínimo", "Cobertura", "Sugerido", "Acción"]}>
          {low.map((p) => {
            const sugerido = p.stockMin * 2 - p.stock;
            return (
              <Tr key={p.id}>
                <Td><div className="font-semibold text-ink-900 max-w-[240px] truncate">{p.nombre}</div><div className="text-xs text-ink-400">{p.sku} · {p.marca}</div></Td>
                <Td><Badge tone="gray">{p.categoria}</Badge></Td>
                <Td><span className="text-lg font-bold text-rose-600">{p.stock}</span></Td>
                <Td className="text-ink-500">{p.stockMin}</Td>
                <Td><div className="w-24"><Progress value={(p.stock / p.stockMin) * 100} tone="rose" /></div></Td>
                <Td className="font-semibold text-brand-700">+{sugerido} und</Td>
                <Td><button onClick={() => setModal(p.id)} className="btn-primary !py-1.5 !px-3 text-xs"><ShoppingCart size={14} /> Reponer</button></Td>
              </Tr>
            );
          })}
        </Table>
      </Card>
      <Modal open={!!modal} onClose={() => setModal(null)} title="Generar reposición" subtitle={products.find((p) => p.id === modal)?.nombre}
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Orden de compra generada")} className="btn-primary">Crear orden de compra</button></>}>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Proveedor</label><select className="input"><option>{products.find((p) => p.id === modal)?.marca}</option></select></div>
          <div><label className="label">Cantidad</label><input className="input" defaultValue={(products.find((p) => p.id === modal)?.stockMin ?? 0) * 2} /></div>
          <div className="col-span-2"><label className="label">Almacén destino</label><select className="input"><option>Lima Central</option></select></div>
        </div>
      </Modal>
      <Toast show={!!toast} message={toast} />
    </div>
  );
}
