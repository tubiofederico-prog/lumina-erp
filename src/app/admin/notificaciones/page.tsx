"use client";
import Link from "next/link";
import { Card, CardHeader, Stat, Badge, PageHeader } from "@/components/ui";
import { alerts } from "@/lib/data";
import { dateFmt } from "@/lib/format";
import { Bell, AlertTriangle, Package, Clock, Wallet, RefreshCw, UserCheck, ChevronRight } from "lucide-react";

const iconMap: Record<string, any> = { stock: Package, vencimiento: Clock, cobranza: Wallet, "consignación": RefreshCw, actividad: UserCheck };

export default function NotificacionesPage() {
  return (
    <div>
      <PageHeader title="Centro de notificaciones" subtitle="Alertas operativas y eventos del sistema" breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Administración", href: "/admin" }, { label: "Notificaciones" }]} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Stat label="Alertas activas" value={`${alerts.length}`} tone="red" icon={<Bell size={18} />} />
        <Stat label="Críticas" value={`${alerts.filter((a) => a.nivel === "crítico").length}`} tone="red" icon={<AlertTriangle size={18} />} />
        <Stat label="Altas" value={`${alerts.filter((a) => a.nivel === "alto").length}`} tone="amber" icon={<AlertTriangle size={18} />} />
      </div>
      <Card className="mt-6">
        <CardHeader title="Todas las notificaciones" subtitle="Ordenadas por prioridad" />
        <div className="divide-y divide-ink-50">
          {alerts.map((a) => {
            const Icon = iconMap[a.tipo] ?? Bell;
            return (
              <Link key={a.id} href={a.link} className="flex items-center gap-3 px-5 py-4 hover:bg-brand-50/40">
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${a.nivel === "crítico" ? "bg-rose-50 text-rose-600" : a.nivel === "alto" ? "bg-amber-50 text-amber-600" : "bg-brand-50 text-brand-600"}`}><Icon size={18} /></span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2"><span className="font-semibold text-ink-900">{a.titulo}</span><Badge tone="gray">{a.tipo}</Badge></div>
                  <div className="text-sm text-ink-500">{a.detalle}</div>
                  <div className="text-xs text-ink-400 mt-0.5">{dateFmt(a.fecha)}</div>
                </div>
                <Badge tone={a.nivel === "crítico" ? "red" : a.nivel === "alto" ? "amber" : "blue"}>{a.nivel}</Badge>
                <ChevronRight size={18} className="text-ink-300" />
              </Link>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
