"use client";
import { useState } from "react";
import Link from "next/link";
import { Card, CardHeader, Table, Td, Tr, StatusBadge, Badge, PageHeader, Avatar, Segmented } from "@/components/ui";
import { Modal, Toast } from "@/components/Modal";
import { sysUsers, roles, auditLog, countries } from "@/lib/data";
import { Settings, Users, Shield, ScrollText, Bell, SlidersHorizontal, Percent, Globe, Warehouse, Boxes, Plus } from "lucide-react";

export default function AdminPage() {
  const [tab, setTab] = useState("Usuarios");
  const [modal, setModal] = useState<null | "usuario" | "rol">(null);
  const [toast, setToast] = useState("");
  const flash = (m: string) => { setModal(null); setToast(m); setTimeout(() => setToast(""), 2500); };

  return (
    <div>
      <PageHeader
        title="Administración y Configuración"
        subtitle="Usuarios, roles, auditoría y parámetros del sistema"
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Administración" }]}
        actions={<Link href="/admin/notificaciones" className="btn-outline"><Bell size={16} /> Centro de notificaciones</Link>}
      />

      <div className="mt-1"><Segmented options={["Usuarios", "Roles y permisos", "Auditoría", "Parámetros"]} value={tab} onChange={setTab} /></div>

      {tab === "Usuarios" && (
        <Card className="mt-4">
          <CardHeader title="Usuarios del sistema" subtitle="Acceso y permisos por país" action={<button onClick={() => setModal("usuario")} className="btn-primary !py-1.5 !px-3 text-xs"><Plus size={14} /> Nuevo usuario</button>} />
          <Table head={["Usuario", "Email", "Rol", "País", "Estado", "Último acceso"]}>
            {sysUsers.map((u) => (
              <Tr key={u.id}>
                <Td><div className="flex items-center gap-2.5"><Avatar name={u.nombre} size={32} /><span className="font-semibold text-ink-900">{u.nombre}</span></div></Td>
                <Td className="text-ink-500">{u.email}</Td>
                <Td><span className="flex items-center gap-1.5 text-ink-700"><Shield size={14} className="text-ink-400" />{u.rol}</span></Td>
                <Td>{u.pais === "ALL" ? "🌎 Regional" : `${countries.find((c) => c.code === u.pais)?.flag} ${u.pais}`}</Td>
                <Td><StatusBadge value={u.estado} /></Td>
                <Td className="text-xs text-ink-500">{u.ultimoAcceso}</Td>
              </Tr>
            ))}
          </Table>
        </Card>
      )}

      {tab === "Roles y permisos" && (
        <Card className="mt-4">
          <CardHeader title="Roles y permisos" subtitle="Perfiles de acceso del sistema" action={<button onClick={() => setModal("rol")} className="btn-primary !py-1.5 !px-3 text-xs"><Plus size={14} /> Nuevo rol</button>} />
          <Table head={["Rol", "Usuarios", "Permisos"]}>
            {roles.map((r) => (
              <Tr key={r.id}>
                <Td><span className="flex items-center gap-2 font-semibold text-ink-900"><Shield size={15} className="text-brand-500" />{r.nombre}</span></Td>
                <Td><Badge tone="blue">{r.usuarios} usuarios</Badge></Td>
                <Td className="text-ink-600">{r.permisos}</Td>
              </Tr>
            ))}
          </Table>
        </Card>
      )}

      {tab === "Auditoría" && (
        <Card className="mt-4">
          <CardHeader title="Auditoría de acciones" subtitle="Registro de actividad del sistema" />
          <Table head={["Usuario", "Acción", "Módulo", "Fecha", "IP"]}>
            {auditLog.map((a) => (
              <Tr key={a.id}>
                <Td className="font-medium text-ink-800">{a.usuario}</Td>
                <Td className="text-ink-600">{a.accion}</Td>
                <Td><Badge tone="gray">{a.modulo}</Badge></Td>
                <Td className="text-xs text-ink-500">{a.fecha}</Td>
                <Td className="text-xs text-ink-400">{a.ip}</Td>
              </Tr>
            ))}
          </Table>
        </Card>
      )}

      {tab === "Parámetros" && (
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {[
            { n: "Configuración de comisiones", d: "Porcentajes base y bonos por cumplimiento", icon: Percent },
            { n: "Configuración de alertas", d: "Umbrales de stock, vencimiento y deuda", icon: Bell },
            { n: "Configuración de países", d: "Monedas, impuestos y facturación", icon: Globe },
            { n: "Configuración de almacenes", d: "Centros de distribución y capacidad", icon: Warehouse },
            { n: "Configuración de productos", d: "Categorías y registros sanitarios", icon: Boxes },
            { n: "Parámetros generales", d: "Datos de la empresa y preferencias", icon: SlidersHorizontal },
          ].map((p) => (
            <button key={p.n} onClick={() => flash(`Abriendo ${p.n}…`)} className="card flex flex-col items-start gap-3 p-5 text-left hover:shadow-pop transition">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><p.icon size={20} /></span>
              <div><div className="font-semibold text-ink-900">{p.n}</div><div className="mt-0.5 text-sm text-ink-500">{p.d}</div></div>
              <span className="mt-1 text-xs font-semibold text-brand-600">Configurar →</span>
            </button>
          ))}
        </div>
      )}

      <Modal open={modal === "usuario"} onClose={() => setModal(null)} title="Nuevo usuario" subtitle="Crear acceso al sistema"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Usuario creado e invitación enviada")} className="btn-primary">Crear usuario</button></>}>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Nombre</label><input className="input" /></div>
          <div><label className="label">Email</label><input className="input" placeholder="usuario@lumina.med" /></div>
          <div><label className="label">Rol</label><select className="input">{roles.map((r) => <option key={r.id}>{r.nombre}</option>)}</select></div>
          <div><label className="label">País</label><select className="input"><option>Regional (todos)</option>{countries.map((c) => <option key={c.code}>{c.name}</option>)}</select></div>
        </div>
      </Modal>
      <Modal open={modal === "rol"} onClose={() => setModal(null)} title="Nuevo rol" subtitle="Definir perfil de permisos"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Rol creado")} className="btn-primary">Crear rol</button></>}>
        <div className="space-y-3">
          <div><label className="label">Nombre del rol</label><input className="input" /></div>
          <div><label className="label">Módulos con acceso</label>
            <div className="grid grid-cols-2 gap-2 mt-1">
              {["Dashboard", "CRM", "Pedidos", "Inventario", "Compras", "Cobranzas", "RRHH", "Finanzas", "Reportes", "Admin"].map((m) => (
                <label key={m} className="flex items-center gap-2 text-sm"><input type="checkbox" defaultChecked className="rounded" /> {m}</label>
              ))}
            </div>
          </div>
        </div>
      </Modal>
      <Toast show={!!toast} message={toast} />
    </div>
  );
}
