import {
  LayoutDashboard, Globe2, Users, UserCheck, ShoppingCart, Boxes, Truck,
  Receipt, RefreshCw, Briefcase, Wallet, BarChart3, Settings, PackageSearch,
} from "lucide-react";

export interface NavItem { label: string; href: string; icon: any; badge?: string }
export interface NavGroup { title: string; items: NavItem[] }

export const navGroups: NavGroup[] = [
  {
    title: "General",
    items: [
      { label: "Dashboard Gerencial", href: "/", icon: LayoutDashboard },
      { label: "Gestión Multipaís", href: "/multipais", icon: Globe2 },
    ],
  },
  {
    title: "Comercial",
    items: [
      { label: "CRM y Clientes", href: "/crm", icon: Users },
      { label: "Control de Vendedores", href: "/vendedores", icon: UserCheck },
      { label: "Pedidos", href: "/pedidos", icon: ShoppingCart, badge: "2" },
    ],
  },
  {
    title: "Operaciones",
    items: [
      { label: "Inventario y Almacenes", href: "/inventario", icon: Boxes, badge: "!" },
      { label: "Compras e Importaciones", href: "/compras", icon: PackageSearch },
      { label: "Logística y Despachos", href: "/logistica", icon: Truck },
    ],
  },
  {
    title: "Finanzas",
    items: [
      { label: "Facturación y Cobranzas", href: "/cobranzas", icon: Receipt, badge: "3" },
      { label: "Consignaciones", href: "/consignaciones", icon: RefreshCw },
      { label: "Finanzas y Contabilidad", href: "/finanzas", icon: Wallet },
    ],
  },
  {
    title: "Gestión",
    items: [
      { label: "Recursos Humanos", href: "/rrhh", icon: Briefcase },
      { label: "Business Intelligence", href: "/reportes", icon: BarChart3 },
      { label: "Administración", href: "/admin", icon: Settings },
    ],
  },
];
