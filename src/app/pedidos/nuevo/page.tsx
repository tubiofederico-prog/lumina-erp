"use client";
import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, CardHeader, Badge, PageHeader, Avatar, StatusBadge } from "@/components/ui";
import { Toast } from "@/components/Modal";
import { usd } from "@/lib/format";
import { clients, products } from "@/lib/data";
import { Check, ShoppingCart, AlertTriangle, Plus, Minus, Trash2, ArrowRight, ArrowLeft, Warehouse, FileText } from "lucide-react";

const STEPS = ["Cliente", "Productos", "Condiciones", "Resumen"];

function NuevoPedidoInner() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [clientId, setClientId] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cond, setCond] = useState("Crédito 30 días");
  const [toast, setToast] = useState("");

  const client = clients.find((c) => c.id === clientId);
  const lines = Object.entries(cart).filter(([, q]) => q > 0).map(([id, q]) => ({ p: products.find((x) => x.id === id)!, q }));
  const total = lines.reduce((a, l) => a + l.p.precio * l.q, 0);
  const hasStockIssue = lines.some((l) => l.q > l.p.stock);

  const setQty = (id: string, q: number) => setCart((c) => ({ ...c, [id]: Math.max(0, q) }));

  const next = () => setStep((s) => Math.min(STEPS.length - 1, s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));
  const confirm = () => { setToast("Pedido confirmado y enviado a almacén"); setTimeout(() => router.push("/pedidos"), 1600); };

  return (
    <div className="max-w-5xl">
      <PageHeader title="Nuevo pedido" subtitle="Captura de pedido comercial" breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Pedidos", href: "/pedidos" }, { label: "Nuevo" }]} />

      {/* Stepper */}
      <div className="mb-6 flex items-center">
        {STEPS.map((s, i) => (
          <div key={s} className="flex flex-1 items-center last:flex-none">
            <div className="flex items-center gap-2.5">
              <span className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition ${i < step ? "bg-emerald-500 text-white" : i === step ? "bg-brand-600 text-white" : "bg-ink-100 text-ink-400"}`}>{i < step ? <Check size={16} /> : i + 1}</span>
              <span className={`text-sm font-semibold ${i <= step ? "text-ink-900" : "text-ink-400"}`}>{s}</span>
            </div>
            {i < STEPS.length - 1 && <div className={`mx-3 h-0.5 flex-1 ${i < step ? "bg-emerald-500" : "bg-ink-100"}`} />}
          </div>
        ))}
      </div>

      <Card className="p-6">
        {step === 0 && (
          <div>
            <h3 className="mb-4 text-base font-semibold text-ink-900">Selecciona el cliente</h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {clients.filter((c) => c.estado !== "inactivo").map((c) => (
                <button key={c.id} onClick={() => setClientId(c.id)} className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${clientId === c.id ? "border-brand-400 bg-brand-50/60 ring-2 ring-brand-100" : "border-ink-100 hover:border-brand-200"}`}>
                  <Avatar name={c.nombre} size={38} />
                  <div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold text-ink-900">{c.nombre}</div><div className="text-xs text-ink-500">{c.ciudad} · Línea {usd(c.lineaCredito)}</div></div>
                  {clientId === c.id && <Check size={18} className="text-brand-600" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-semibold text-ink-900">Agrega productos</h3>
              <Badge tone="blue">{lines.length} productos · {usd(total)}</Badge>
            </div>
            <div className="space-y-2">
              {products.map((p) => {
                const q = cart[p.id] ?? 0;
                const low = q > p.stock;
                return (
                  <div key={p.id} className="flex items-center gap-3 rounded-xl border border-ink-100 p-3">
                    <div className="flex-1 min-w-0">
                      <div className="truncate text-sm font-semibold text-ink-900">{p.nombre}</div>
                      <div className="text-xs text-ink-500">{p.sku} · {p.marca} · {usd(p.precio)}</div>
                    </div>
                    <span className={`text-xs font-semibold ${p.stock < p.stockMin ? "text-rose-600" : "text-ink-500"}`}>Stock: {p.stock}</span>
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => setQty(p.id, q - 1)} className="rounded-lg border border-ink-200 p-1.5 hover:bg-ink-50"><Minus size={14} /></button>
                      <input value={q} onChange={(e) => setQty(p.id, parseInt(e.target.value) || 0)} className="w-14 rounded-lg border border-ink-200 py-1.5 text-center text-sm" />
                      <button onClick={() => setQty(p.id, q + 1)} className="rounded-lg border border-ink-200 p-1.5 hover:bg-ink-50"><Plus size={14} /></button>
                    </div>
                    {low && <span title="Stock insuficiente" className="text-rose-500"><AlertTriangle size={16} /></span>}
                  </div>
                );
              })}
            </div>
            {hasStockIssue && (
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700"><AlertTriangle size={16} /> Hay productos sin stock suficiente. Se generará un backorder al confirmar.</div>
            )}
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 className="mb-4 text-base font-semibold text-ink-900">Condición de pago</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { v: "Contado", d: "Pago inmediato al despacho" },
                { v: "Crédito 30 días", d: "Factura a 30 días fecha" },
                { v: "Consignación", d: "Factura según consumo" },
              ].map((c) => (
                <button key={c.v} onClick={() => setCond(c.v)} className={`rounded-xl border p-4 text-left transition ${cond === c.v ? "border-brand-400 bg-brand-50/60 ring-2 ring-brand-100" : "border-ink-100 hover:border-brand-200"}`}>
                  <div className="flex items-center justify-between"><span className="font-semibold text-ink-900">{c.v}</span>{cond === c.v && <Check size={16} className="text-brand-600" />}</div>
                  <div className="mt-1 text-xs text-ink-500">{c.d}</div>
                </button>
              ))}
            </div>
            {client && (
              <div className="mt-5 rounded-xl border border-ink-100 bg-ink-50 p-4">
                <div className="flex items-center justify-between text-sm"><span className="text-ink-500">Línea de crédito disponible</span><span className="font-semibold">{usd(client.lineaCredito - client.saldo)}</span></div>
                <div className="mt-1 flex items-center justify-between text-sm"><span className="text-ink-500">Total del pedido</span><span className={`font-semibold ${total > client.lineaCredito - client.saldo && cond !== "Contado" ? "text-rose-600" : "text-emerald-600"}`}>{usd(total)}</span></div>
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 className="mb-4 text-base font-semibold text-ink-900">Resumen del pedido</h3>
            <div className="rounded-xl border border-ink-100 p-4">
              <div className="flex items-center gap-3 border-b border-ink-50 pb-3">
                {client && <Avatar name={client.nombre} size={40} />}
                <div><div className="font-semibold text-ink-900">{client?.nombre ?? "—"}</div><div className="text-xs text-ink-500">{client?.ciudad} · {cond}</div></div>
                <Badge tone="violet" >{cond}</Badge>
              </div>
              <div className="divide-y divide-ink-50">
                {lines.map((l) => (
                  <div key={l.p.id} className="flex items-center justify-between py-2.5 text-sm">
                    <span className="text-ink-700">{l.q} × {l.p.nombre}</span>
                    <span className="font-medium">{usd(l.p.precio * l.q)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-ink-100 pt-3">
                <span className="font-semibold text-ink-900">Total</span>
                <span className="text-xl font-bold text-brand-700">{usd(total)}</span>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700"><Warehouse size={16} /> Al confirmar, el pedido se enviará automáticamente al almacén para preparación.</div>
          </div>
        )}

        {/* Footer nav */}
        <div className="mt-6 flex items-center justify-between border-t border-ink-100 pt-5">
          {step > 0 ? <button onClick={back} className="btn-outline"><ArrowLeft size={16} /> Atrás</button> : <Link href="/pedidos" className="btn-ghost">Cancelar</Link>}
          {step < STEPS.length - 1 ? (
            <button onClick={next} disabled={(step === 0 && !clientId) || (step === 1 && lines.length === 0)} className="btn-primary">Continuar <ArrowRight size={16} /></button>
          ) : (
            <div className="flex gap-2">
              <button onClick={() => { setToast("Pedido confirmado"); setTimeout(() => router.push("/pedidos"), 1400); }} className="btn-outline"><Check size={16} /> Confirmar pedido</button>
              <button onClick={confirm} className="btn-primary"><Warehouse size={16} /> Enviar a almacén</button>
            </div>
          )}
        </div>
      </Card>
      <Toast show={!!toast} message={toast} />
    </div>
  );
}

export default function NuevoPedidoPage() {
  return <Suspense><NuevoPedidoInner /></Suspense>;
}
