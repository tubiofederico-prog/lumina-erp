"use client";
import { useState } from "react";
import { Card, CardHeader, Table, Td, Tr, StatusBadge, Badge, PageHeader, Avatar } from "@/components/ui";
import { Modal, Toast } from "@/components/Modal";
import { sysUsers, roles, countries } from "@/lib/data";
import { Shield, Plus } from "lucide-react";

export default function UsuariosPage() {
  const [modal, setModal] = useState(false);
  const [toast, setToast] = useState("");
  const flash = (m: string) => { setModal(false); setToast(m); setTimeout(() => setToast(""), 2500); };

  return (
    <div>
      <PageHeader title="Usuarios y permisos" subtitle="Gestión de accesos al sistema" breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Administración", href: "/admin" }, { label: "Usuarios" }]}
        actions={<button onClick={() => setModal(true)} className="btn-primary"><Plus size={16} /> Nuevo usuario</button>} />
      <Card>
        <CardHeader title="Usuarios del sistema" subtitle={`${sysUsers.length} usuarios registrados`} />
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
      <Modal open={modal} onClose={() => setModal(false)} title="Nuevo usuario" subtitle="Crear acceso al sistema"
        footer={<><button onClick={() => setModal(false)} className="btn-ghost">Cancelar</button><button onClick={() => flash("Usuario creado")} className="btn-primary">Crear usuario</button></>}>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Nombre</label><input className="input" /></div>
          <div><label className="label">Email</label><input className="input" /></div>
          <div><label className="label">Rol</label><select className="input">{roles.map((r) => <option key={r.id}>{r.nombre}</option>)}</select></div>
          <div><label className="label">País</label><select className="input"><option>Regional</option>{countries.map((c) => <option key={c.code}>{c.name}</option>)}</select></div>
        </div>
      </Modal>
      <Toast show={!!toast} message={toast} />
    </div>
  );
}
