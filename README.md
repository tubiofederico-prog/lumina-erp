# Lúmina ERP

ERP B2B **ultra premium multipaís** para droguería / importadora de **dispositivos médicos oftalmológicos** (lentes intraoculares, implantes, cuchilletas, viscoelásticos, suturas). Prototipo **100% visual** — sin backend, sin base de datos, sin APIs externas. Todos los datos son mock realistas.

## Stack
- Next.js 14 (App Router) · React 18 · TypeScript
- TailwindCSS (tema premium azul profundo / violeta / cian / verde)
- Recharts (gráficos) · lucide-react (iconografía)

## Cómo ejecutar
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
```

## Operación multipaís
Selector de país en el topbar (🌎 consolidado · Perú · Chile · Colombia · México · Paraguay).
Filtra dashboards, ventas, cobranzas y carteras en tiempo real.

## Módulos (22 rutas)
1. **Dashboard Gerencial** (`/`) — KPIs, ventas por país/vendedor, alertas, accesos rápidos
2. **Gestión Multipaís** (`/multipais`) — comparativo, consolidado, configuración de sedes
3. **CRM y Clientes** (`/crm`, `/crm/[id]`) — clientes, pipeline kanban, oportunidades, visitas, comisiones
4. **Control de Vendedores** (`/vendedores`, `/vendedores/[id]`) — panel, ranking, mapa de visitas, alertas
5. **Pedidos** (`/pedidos`, `/pedidos/nuevo`, `/pedidos/[id]`) — wizard 4 pasos, validación de stock, timeline de estados
6. **Inventario y Almacenes** (`/inventario`, `/inventario/[id]`, `/stock-bajo`, `/vencimientos`) — lotes, trazabilidad, FEFO
7. **Compras e Importaciones** (`/compras`) — proveedores, OC, tracking de importaciones
8. **Logística y Despachos** (`/logistica`) — preparación, guías, entregas
9. **Facturación y Cobranzas** (`/cobranzas`) — aging, por cliente/vendedor, registro de pagos
10. **Consignaciones** (`/consignaciones`) — consumo, facturación parcial, reposición
11. **Recursos Humanos** (`/rrhh`) — colaboradores, planilla, asistencia, liquidaciones
12. **Finanzas y Contabilidad** (`/finanzas`) — flujo de caja, presupuestos, consolidación
13. **Business Intelligence** (`/reportes`) — generador de reportes, filtros, exportación visual
14. **Administración** (`/admin`, `/usuarios`, `/notificaciones`) — usuarios, roles, auditoría, parámetros

## Interactividad
- Buscador global (clientes, productos, pedidos, vendedores)
- Acciones rápidas en topbar + botones en cada módulo abren **modales funcionales** con toasts de confirmación
- Tablas, cards y filas navegan a fichas de detalle
- Todos los datos viven en [`src/lib/data.ts`](src/lib/data.ts)
