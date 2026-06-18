// ============================================================================
// Lúmina ERP — Capa de datos mock (100% visual, sin backend)
// Droguería / importadora de dispositivos médicos oftalmológicos · Multipaís
// ============================================================================

export type CountryCode = "PE" | "CL" | "CO" | "MX" | "PY";

export interface Country {
  code: CountryCode;
  name: string;
  flag: string;
  currency: string;
  sede: string;
  ventasMes: number; // USD
  metaMes: number;
  clientes: number;
  vendedores: number;
  porCobrar: number;
  crecimiento: number;
  estado: "operativo" | "expansión" | "piloto";
}

export const countries: Country[] = [
  { code: "PE", name: "Perú", flag: "🇵🇪", currency: "PEN", sede: "Lima — Av. Javier Prado 4200", ventasMes: 842000, metaMes: 900000, clientes: 184, vendedores: 12, porCobrar: 412000, crecimiento: 12.4, estado: "operativo" },
  { code: "CL", name: "Chile", flag: "🇨🇱", currency: "CLP", sede: "Santiago — Las Condes 1100", ventasMes: 531000, metaMes: 560000, clientes: 96, vendedores: 7, porCobrar: 238000, crecimiento: 8.1, estado: "operativo" },
  { code: "CO", name: "Colombia", flag: "🇨🇴", currency: "COP", sede: "Bogotá — Calle 100 #8-60", ventasMes: 468000, metaMes: 520000, clientes: 88, vendedores: 6, porCobrar: 196000, crecimiento: 15.7, estado: "expansión" },
  { code: "MX", name: "México", flag: "🇲🇽", currency: "MXN", sede: "CDMX — Polanco 240", ventasMes: 612000, metaMes: 700000, clientes: 71, vendedores: 8, porCobrar: 301000, crecimiento: 22.3, estado: "expansión" },
  { code: "PY", name: "Paraguay", flag: "🇵🇾", currency: "PYG", sede: "Asunción — Av. Mcal. López 990", ventasMes: 158000, metaMes: 180000, clientes: 34, vendedores: 3, porCobrar: 74000, crecimiento: 31.0, estado: "piloto" },
];

// ----------------------------------------------------------------------------
// Productos oftalmológicos
// ----------------------------------------------------------------------------
export interface Lote {
  id: string;
  numero: string;
  cantidad: number;
  vencimiento: string; // ISO
  almacen: string;
  ingreso: string;
  costoUnit: number;
}

export interface Product {
  id: string;
  sku: string;
  nombre: string;
  categoria: "Lentes intraoculares" | "Implantes" | "Cuchilletas" | "Viscoelásticos" | "Suturas" | "Insumos";
  marca: string;
  registroSanitario: string;
  unidad: string;
  precio: number; // USD
  costo: number;
  stock: number;
  stockMin: number;
  consignacion: boolean;
  lotes: Lote[];
}

export const products: Product[] = [
  {
    id: "P-1001", sku: "LIO-AC-220", nombre: "Lente intraocular acrílico plegable AcrySof IQ", categoria: "Lentes intraoculares",
    marca: "Alcon", registroSanitario: "DM-PE-2391", unidad: "Unidad", precio: 320, costo: 168, stock: 8, stockMin: 25, consignacion: true,
    lotes: [
      { id: "L1", numero: "ALC-2024-A19", cantidad: 5, vencimiento: "2026-08-12", almacen: "Lima Central", ingreso: "2025-09-01", costoUnit: 168 },
      { id: "L2", numero: "ALC-2024-A33", cantidad: 3, vencimiento: "2027-02-20", almacen: "Lima Central", ingreso: "2025-11-14", costoUnit: 171 },
    ],
  },
  {
    id: "P-1002", sku: "LIO-TF-410", nombre: "Lente intraocular tórico TECNIS Toric II", categoria: "Lentes intraoculares",
    marca: "Johnson & Johnson", registroSanitario: "DM-PE-2412", unidad: "Unidad", precio: 540, costo: 295, stock: 42, stockMin: 20, consignacion: true,
    lotes: [
      { id: "L1", numero: "JJ-TF-7781", cantidad: 22, vencimiento: "2027-05-30", almacen: "Lima Central", ingreso: "2026-01-10", costoUnit: 295 },
      { id: "L2", numero: "JJ-TF-7790", cantidad: 20, vencimiento: "2026-07-05", almacen: "Arequipa", ingreso: "2025-08-22", costoUnit: 290 },
    ],
  },
  {
    id: "P-1003", sku: "CUC-SLT-15", nombre: "Cuchillete oftálmico 15° desechable", categoria: "Cuchilletas",
    marca: "Beaver-Visitec", registroSanitario: "DM-PE-1188", unidad: "Caja x6", precio: 48, costo: 19, stock: 310, stockMin: 80, consignacion: false,
    lotes: [
      { id: "L1", numero: "BV-15-2025-Q2", cantidad: 180, vencimiento: "2028-03-15", almacen: "Lima Central", ingreso: "2025-12-01", costoUnit: 19 },
      { id: "L2", numero: "BV-15-2025-Q1", cantidad: 130, vencimiento: "2026-06-29", almacen: "Trujillo", ingreso: "2025-06-10", costoUnit: 18 },
    ],
  },
  {
    id: "P-1004", sku: "CUC-CRE-27", nombre: "Cuchillete creciente 2.7mm angulado", categoria: "Cuchilletas",
    marca: "Beaver-Visitec", registroSanitario: "DM-PE-1190", unidad: "Caja x6", precio: 54, costo: 22, stock: 14, stockMin: 60, consignacion: false,
    lotes: [{ id: "L1", numero: "BV-27-2025-A", cantidad: 14, vencimiento: "2026-07-22", almacen: "Lima Central", ingreso: "2025-07-30", costoUnit: 22 }],
  },
  {
    id: "P-1005", sku: "VIS-HPMC-2", nombre: "Viscoelástico HPMC 2% 2ml", categoria: "Viscoelásticos",
    marca: "Croma", registroSanitario: "DM-PE-2055", unidad: "Jeringa", precio: 28, costo: 11, stock: 520, stockMin: 150, consignacion: false,
    lotes: [
      { id: "L1", numero: "CR-HP-9921", cantidad: 320, vencimiento: "2027-09-10", almacen: "Lima Central", ingreso: "2026-02-01", costoUnit: 11 },
      { id: "L2", numero: "CR-HP-9810", cantidad: 200, vencimiento: "2026-06-25", almacen: "Bogotá", ingreso: "2025-09-15", costoUnit: 10 },
    ],
  },
  {
    id: "P-1006", sku: "IMP-VLV-AH", nombre: "Implante valvular Ahmed FP7 glaucoma", categoria: "Implantes",
    marca: "New World Medical", registroSanitario: "DM-PE-3001", unidad: "Unidad", precio: 890, costo: 510, stock: 6, stockMin: 10, consignacion: true,
    lotes: [{ id: "L1", numero: "NW-FP7-220", cantidad: 6, vencimiento: "2028-11-01", almacen: "Lima Central", ingreso: "2026-03-12", costoUnit: 510 }],
  },
  {
    id: "P-1007", sku: "IMP-ANI-CTR", nombre: "Anillo de tensión capsular CTR 12mm", categoria: "Implantes",
    marca: "Morcher", registroSanitario: "DM-PE-3014", unidad: "Unidad", precio: 210, costo: 96, stock: 38, stockMin: 15, consignacion: true,
    lotes: [{ id: "L1", numero: "MO-CTR-551", cantidad: 38, vencimiento: "2029-01-20", almacen: "Santiago", ingreso: "2026-04-02", costoUnit: 96 }],
  },
  {
    id: "P-1008", sku: "SUT-NYL-10", nombre: "Sutura nylon 10-0 aguja espatulada", categoria: "Suturas",
    marca: "Aurolab", registroSanitario: "DM-PE-1750", unidad: "Caja x12", precio: 72, costo: 31, stock: 96, stockMin: 40, consignacion: false,
    lotes: [{ id: "L1", numero: "AU-10-0-3320", cantidad: 96, vencimiento: "2027-12-05", almacen: "Lima Central", ingreso: "2026-01-28", costoUnit: 31 }],
  },
  {
    id: "P-1009", sku: "LIO-MF-PAN", nombre: "Lente intraocular multifocal PanOptix", categoria: "Lentes intraoculares",
    marca: "Alcon", registroSanitario: "DM-PE-2440", unidad: "Unidad", precio: 980, costo: 560, stock: 19, stockMin: 12, consignacion: true,
    lotes: [{ id: "L1", numero: "ALC-PAN-118", cantidad: 19, vencimiento: "2027-08-30", almacen: "CDMX", ingreso: "2026-02-18", costoUnit: 560 }],
  },
  {
    id: "P-1010", sku: "INS-CANU-23", nombre: "Cánula de irrigación/aspiración 23G", categoria: "Insumos",
    marca: "MedOne", registroSanitario: "DM-PE-0992", unidad: "Caja x10", precio: 36, costo: 14, stock: 240, stockMin: 70, consignacion: false,
    lotes: [{ id: "L1", numero: "MO-23G-7711", cantidad: 240, vencimiento: "2028-05-18", almacen: "Lima Central", ingreso: "2026-03-01", costoUnit: 14 }],
  },
  {
    id: "P-1011", sku: "VIS-COH-1", nombre: "Viscoelástico cohesivo hialuronato 1%", categoria: "Viscoelásticos",
    marca: "Croma", registroSanitario: "DM-PE-2061", unidad: "Jeringa", precio: 42, costo: 18, stock: 11, stockMin: 90, consignacion: false,
    lotes: [{ id: "L1", numero: "CR-CO-4410", cantidad: 11, vencimiento: "2026-06-21", almacen: "Asunción", ingreso: "2025-08-01", costoUnit: 18 }],
  },
  {
    id: "P-1012", sku: "LIO-PRE-EDOF", nombre: "Lente intraocular EDOF Vivity", categoria: "Lentes intraoculares",
    marca: "Alcon", registroSanitario: "DM-PE-2455", unidad: "Unidad", precio: 760, costo: 430, stock: 27, stockMin: 15, consignacion: true,
    lotes: [{ id: "L1", numero: "ALC-VIV-204", cantidad: 27, vencimiento: "2027-10-12", almacen: "Lima Central", ingreso: "2026-04-20", costoUnit: 430 }],
  },
];

export const almacenes = [
  { id: "AL-LIM", nombre: "Lima Central", pais: "PE", capacidad: 92, items: 6240, responsable: "Carla Núñez" },
  { id: "AL-ARE", nombre: "Arequipa", pais: "PE", capacidad: 61, items: 1880, responsable: "Hugo Salas" },
  { id: "AL-TRU", nombre: "Trujillo", pais: "PE", capacidad: 47, items: 1120, responsable: "Lucía Vega" },
  { id: "AL-SCL", nombre: "Santiago", pais: "CL", capacidad: 78, items: 3410, responsable: "Pablo Reyes" },
  { id: "AL-BOG", nombre: "Bogotá", pais: "CO", capacidad: 55, items: 2210, responsable: "Andrés Gómez" },
  { id: "AL-MEX", nombre: "CDMX", pais: "MX", capacidad: 70, items: 2980, responsable: "Mariana Cruz" },
  { id: "AL-ASU", nombre: "Asunción", pais: "PY", capacidad: 34, items: 740, responsable: "Diego Benítez" },
];

// ----------------------------------------------------------------------------
// Vendedores
// ----------------------------------------------------------------------------
export interface Seller {
  id: string;
  nombre: string;
  pais: CountryCode;
  zona: string;
  ventasMes: number;
  meta: number;
  clientes: number;
  nuevosClientes: number;
  visitasMes: number;
  visitasHoy: number;
  cierreRate: number;
  actividad: "alta" | "media" | "baja";
  porCobrar: number;
  email: string;
  telefono: string;
}

export const sellers: Seller[] = [
  { id: "V-01", nombre: "Rodrigo Paredes", pais: "PE", zona: "Lima Norte", ventasMes: 142000, meta: 130000, clientes: 28, nuevosClientes: 3, visitasMes: 64, visitasHoy: 4, cierreRate: 38, actividad: "alta", porCobrar: 64000, email: "rparedes@lumina.med", telefono: "+51 998 221 540" },
  { id: "V-02", nombre: "Daniela Quispe", pais: "PE", zona: "Lima Sur", ventasMes: 118000, meta: 120000, clientes: 24, nuevosClientes: 2, visitasMes: 58, visitasHoy: 3, cierreRate: 33, actividad: "alta", porCobrar: 51000, email: "dquispe@lumina.med", telefono: "+51 987 110 220" },
  { id: "V-03", nombre: "Martín Cáceres", pais: "PE", zona: "Arequipa", ventasMes: 76000, meta: 95000, clientes: 19, nuevosClientes: 1, visitasMes: 31, visitasHoy: 1, cierreRate: 24, actividad: "baja", porCobrar: 38000, email: "mcaceres@lumina.med", telefono: "+51 954 332 118" },
  { id: "V-04", nombre: "Camila Torres", pais: "CL", zona: "Santiago RM", ventasMes: 131000, meta: 125000, clientes: 22, nuevosClientes: 4, visitasMes: 60, visitasHoy: 5, cierreRate: 41, actividad: "alta", porCobrar: 58000, email: "ctorres@lumina.med", telefono: "+56 9 7711 2204" },
  { id: "V-05", nombre: "Felipe Maldonado", pais: "CL", zona: "Valparaíso", ventasMes: 64000, meta: 90000, clientes: 16, nuevosClientes: 0, visitasMes: 22, visitasHoy: 0, cierreRate: 19, actividad: "baja", porCobrar: 41000, email: "fmaldonado@lumina.med", telefono: "+56 9 6620 4411" },
  { id: "V-06", nombre: "Valentina Ríos", pais: "CO", zona: "Bogotá", ventasMes: 108000, meta: 100000, clientes: 21, nuevosClientes: 3, visitasMes: 49, visitasHoy: 3, cierreRate: 36, actividad: "alta", porCobrar: 44000, email: "vrios@lumina.med", telefono: "+57 311 220 5588" },
  { id: "V-07", nombre: "Sebastián Gil", pais: "MX", zona: "CDMX Norte", ventasMes: 156000, meta: 140000, clientes: 19, nuevosClientes: 5, visitasMes: 55, visitasHoy: 4, cierreRate: 44, actividad: "alta", porCobrar: 72000, email: "sgil@lumina.med", telefono: "+52 55 4120 9087" },
  { id: "V-08", nombre: "Lucía Fernández", pais: "PY", zona: "Asunción", ventasMes: 58000, meta: 60000, clientes: 14, nuevosClientes: 2, visitasMes: 28, visitasHoy: 2, cierreRate: 31, actividad: "media", porCobrar: 26000, email: "lfernandez@lumina.med", telefono: "+595 981 442 110" },
];

// ----------------------------------------------------------------------------
// Clientes
// ----------------------------------------------------------------------------
export interface Client {
  id: string;
  nombre: string;
  tipo: "Clínica" | "Hospital" | "Centro oftalmológico" | "Distribuidor" | "Óptica";
  pais: CountryCode;
  ciudad: string;
  ruc: string;
  contacto: string;
  email: string;
  telefono: string;
  vendedor: string;
  estado: "activo" | "potencial" | "inactivo" | "moroso";
  lineaCredito: number;
  saldo: number;
  comprasYTD: number;
  ultimaCompra: string;
  consignacion: boolean;
}

export const clients: Client[] = [
  { id: "C-2001", nombre: "Clínica Oftálmica del Pacífico", tipo: "Clínica", pais: "PE", ciudad: "Lima", ruc: "20512334451", contacto: "Dr. Esteban Loayza", email: "compras@oftalpacifico.pe", telefono: "+51 1 442 8890", vendedor: "Rodrigo Paredes", estado: "activo", lineaCredito: 120000, saldo: 64200, comprasYTD: 412000, ultimaCompra: "2026-06-14", consignacion: true },
  { id: "C-2002", nombre: "Instituto de la Visión Lima", tipo: "Centro oftalmológico", pais: "PE", ciudad: "Lima", ruc: "20488112209", contacto: "Lic. María Tafur", email: "logistica@ivlima.pe", telefono: "+51 1 221 7765", vendedor: "Daniela Quispe", estado: "activo", lineaCredito: 90000, saldo: 51000, comprasYTD: 288000, ultimaCompra: "2026-06-10", consignacion: true },
  { id: "C-2003", nombre: "Hospital Regional Arequipa", tipo: "Hospital", pais: "PE", ciudad: "Arequipa", ruc: "20119087345", contacto: "Dra. Patricia Quiroz", email: "abastecimiento@hra.gob.pe", telefono: "+51 54 220 110", vendedor: "Martín Cáceres", estado: "moroso", lineaCredito: 60000, saldo: 58800, comprasYTD: 142000, ultimaCompra: "2026-04-30", consignacion: false },
  { id: "C-2004", nombre: "Centro Láser Visión Santiago", tipo: "Centro oftalmológico", pais: "CL", ciudad: "Santiago", ruc: "76.221.880-4", contacto: "Dr. Cristián Vera", email: "compras@laservision.cl", telefono: "+56 2 2887 4410", vendedor: "Camila Torres", estado: "activo", lineaCredito: 110000, saldo: 58000, comprasYTD: 356000, ultimaCompra: "2026-06-12", consignacion: true },
  { id: "C-2005", nombre: "Clínica Los Andes Oftalmología", tipo: "Clínica", pais: "CL", ciudad: "Valparaíso", ruc: "77.554.120-9", contacto: "Lic. Rosa Núñez", email: "rosa.nunez@losandes.cl", telefono: "+56 32 245 9981", vendedor: "Felipe Maldonado", estado: "activo", lineaCredito: 70000, saldo: 41000, comprasYTD: 188000, ultimaCompra: "2026-05-28", consignacion: false },
  { id: "C-2006", nombre: "Fundación Oftalmológica Bogotá", tipo: "Hospital", pais: "CO", ciudad: "Bogotá", ruc: "900.221.554-1", contacto: "Dra. Lina Restrepo", email: "compras@fob.org.co", telefono: "+57 1 644 2200", vendedor: "Valentina Ríos", estado: "activo", lineaCredito: 95000, saldo: 44000, comprasYTD: 274000, ultimaCompra: "2026-06-09", consignacion: true },
  { id: "C-2007", nombre: "Asociación Visión Sana CDMX", tipo: "Centro oftalmológico", pais: "MX", ciudad: "Ciudad de México", ruc: "AVS-220914-7K3", contacto: "Dr. Joaquín Méndez", email: "joaquin@visionsana.mx", telefono: "+52 55 5512 8800", vendedor: "Sebastián Gil", estado: "activo", lineaCredito: 140000, saldo: 72000, comprasYTD: 398000, ultimaCompra: "2026-06-15", consignacion: true },
  { id: "C-2008", nombre: "Óptica & Cirugía Polanco", tipo: "Óptica", pais: "MX", ciudad: "Ciudad de México", ruc: "OCP-180322-2A1", contacto: "Lic. Sofía Beltrán", email: "sofia@ocpolanco.mx", telefono: "+52 55 4477 1120", vendedor: "Sebastián Gil", estado: "potencial", lineaCredito: 40000, saldo: 0, comprasYTD: 38000, ultimaCompra: "2026-05-19", consignacion: false },
  { id: "C-2009", nombre: "Centro Oftalmológico Asunción", tipo: "Centro oftalmológico", pais: "PY", ciudad: "Asunción", ruc: "80012445-7", contacto: "Dra. Carmen Ayala", email: "compras@coasuncion.py", telefono: "+595 21 445 220", vendedor: "Lucía Fernández", estado: "activo", lineaCredito: 50000, saldo: 26000, comprasYTD: 124000, ultimaCompra: "2026-06-08", consignacion: true },
  { id: "C-2010", nombre: "Distribuidora MediOftal SAC", tipo: "Distribuidor", pais: "PE", ciudad: "Lima", ruc: "20600334127", contacto: "Sr. Walter Ríos", email: "ventas@medioftal.pe", telefono: "+51 1 330 4412", vendedor: "Rodrigo Paredes", estado: "inactivo", lineaCredito: 80000, saldo: 0, comprasYTD: 64000, ultimaCompra: "2026-02-11", consignacion: false },
  { id: "C-2011", nombre: "Clínica Visión 20/20 Trujillo", tipo: "Clínica", pais: "PE", ciudad: "Trujillo", ruc: "20477120993", contacto: "Dr. Iván Castro", email: "ivan@vision2020.pe", telefono: "+51 44 221 098", vendedor: "Daniela Quispe", estado: "activo", lineaCredito: 55000, saldo: 22400, comprasYTD: 96000, ultimaCompra: "2026-06-05", consignacion: false },
  { id: "C-2012", nombre: "Hospital Universitario Bogotá", tipo: "Hospital", pais: "CO", ciudad: "Bogotá", ruc: "899.999.123-4", contacto: "Dra. Paula Cárdenas", email: "compras@hub.edu.co", telefono: "+57 1 587 9900", vendedor: "Valentina Ríos", estado: "activo", lineaCredito: 100000, saldo: 31000, comprasYTD: 210000, ultimaCompra: "2026-06-11", consignacion: true },
];

// ----------------------------------------------------------------------------
// Pedidos
// ----------------------------------------------------------------------------
export type OrderStatus = "pendiente" | "confirmado" | "preparado" | "despachado" | "entregado" | "facturado";
export interface OrderLine { productId: string; nombre: string; cantidad: number; precio: number; lote: string }
export interface Order {
  id: string;
  cliente: string;
  clienteId: string;
  pais: CountryCode;
  vendedor: string;
  fecha: string;
  estado: OrderStatus;
  condicion: "Contado" | "Crédito 30 días" | "Consignación";
  total: number;
  lineas: OrderLine[];
}

export const orders: Order[] = [
  { id: "PED-9001", cliente: "Clínica Oftálmica del Pacífico", clienteId: "C-2001", pais: "PE", vendedor: "Rodrigo Paredes", fecha: "2026-06-16", estado: "pendiente", condicion: "Crédito 30 días", total: 5840,
    lineas: [{ productId: "P-1002", nombre: "Lente intraocular tórico TECNIS Toric II", cantidad: 8, precio: 540, lote: "JJ-TF-7781" }, { productId: "P-1005", nombre: "Viscoelástico HPMC 2% 2ml", cantidad: 52, precio: 28, lote: "CR-HP-9921" }] },
  { id: "PED-9002", cliente: "Asociación Visión Sana CDMX", clienteId: "C-2007", pais: "MX", vendedor: "Sebastián Gil", fecha: "2026-06-16", estado: "confirmado", condicion: "Consignación", total: 9800,
    lineas: [{ productId: "P-1009", nombre: "Lente intraocular multifocal PanOptix", cantidad: 10, precio: 980, lote: "ALC-PAN-118" }] },
  { id: "PED-9003", cliente: "Centro Láser Visión Santiago", clienteId: "C-2004", pais: "CL", vendedor: "Camila Torres", fecha: "2026-06-15", estado: "preparado", condicion: "Crédito 30 días", total: 4260,
    lineas: [{ productId: "P-1007", nombre: "Anillo de tensión capsular CTR 12mm", cantidad: 12, precio: 210, lote: "MO-CTR-551" }, { productId: "P-1008", nombre: "Sutura nylon 10-0 aguja espatulada", cantidad: 24, precio: 72, lote: "AU-10-0-3320" }] },
  { id: "PED-9004", cliente: "Fundación Oftalmológica Bogotá", clienteId: "C-2006", pais: "CO", vendedor: "Valentina Ríos", fecha: "2026-06-14", estado: "despachado", condicion: "Contado", total: 3420,
    lineas: [{ productId: "P-1012", nombre: "Lente intraocular EDOF Vivity", cantidad: 4, precio: 760, lote: "ALC-VIV-204" }, { productId: "P-1003", nombre: "Cuchillete oftálmico 15° desechable", cantidad: 8, precio: 48, lote: "BV-15-2025-Q2" }] },
  { id: "PED-9005", cliente: "Instituto de la Visión Lima", clienteId: "C-2002", pais: "PE", vendedor: "Daniela Quispe", fecha: "2026-06-12", estado: "entregado", condicion: "Crédito 30 días", total: 6720,
    lineas: [{ productId: "P-1001", nombre: "Lente intraocular acrílico plegable AcrySof IQ", cantidad: 18, precio: 320, lote: "ALC-2024-A33" }, { productId: "P-1010", nombre: "Cánula de irrigación/aspiración 23G", cantidad: 27, precio: 36, lote: "MO-23G-7711" }] },
  { id: "PED-9006", cliente: "Centro Oftalmológico Asunción", clienteId: "C-2009", pais: "PY", vendedor: "Lucía Fernández", fecha: "2026-06-10", estado: "facturado", condicion: "Contado", total: 2890,
    lineas: [{ productId: "P-1006", nombre: "Implante valvular Ahmed FP7 glaucoma", cantidad: 3, precio: 890, lote: "NW-FP7-220" }] },
  { id: "PED-9007", cliente: "Clínica Visión 20/20 Trujillo", clienteId: "C-2011", pais: "PE", vendedor: "Daniela Quispe", fecha: "2026-06-09", estado: "facturado", condicion: "Crédito 30 días", total: 1980,
    lineas: [{ productId: "P-1008", nombre: "Sutura nylon 10-0 aguja espatulada", cantidad: 12, precio: 72, lote: "AU-10-0-3320" }, { productId: "P-1005", nombre: "Viscoelástico HPMC 2% 2ml", cantidad: 40, precio: 28, lote: "CR-HP-9921" }] },
  { id: "PED-9008", cliente: "Hospital Universitario Bogotá", clienteId: "C-2012", pais: "CO", vendedor: "Valentina Ríos", fecha: "2026-06-08", estado: "pendiente", condicion: "Crédito 30 días", total: 7600,
    lineas: [{ productId: "P-1012", nombre: "Lente intraocular EDOF Vivity", cantidad: 10, precio: 760, lote: "ALC-VIV-204" }] },
];

// ----------------------------------------------------------------------------
// Facturas / Cobranzas
// ----------------------------------------------------------------------------
export type InvoiceStatus = "pagada" | "pendiente" | "vencida" | "parcial";
export interface Invoice {
  id: string;
  pedido: string;
  cliente: string;
  clienteId: string;
  pais: CountryCode;
  vendedor: string;
  emision: string;
  vencimiento: string;
  total: number;
  pagado: number;
  estado: InvoiceStatus;
}

export const invoices: Invoice[] = [
  { id: "F001-0451", pedido: "PED-9006", cliente: "Centro Oftalmológico Asunción", clienteId: "C-2009", pais: "PY", vendedor: "Lucía Fernández", emision: "2026-06-10", vencimiento: "2026-06-10", total: 2890, pagado: 2890, estado: "pagada" },
  { id: "F001-0452", pedido: "PED-9007", cliente: "Clínica Visión 20/20 Trujillo", clienteId: "C-2011", pais: "PE", vendedor: "Daniela Quispe", emision: "2026-06-09", vencimiento: "2026-07-09", total: 1980, pagado: 0, estado: "pendiente" },
  { id: "F001-0438", pedido: "PED-8920", cliente: "Hospital Regional Arequipa", clienteId: "C-2003", pais: "PE", vendedor: "Martín Cáceres", emision: "2026-04-15", vencimiento: "2026-05-15", total: 58800, pagado: 0, estado: "vencida" },
  { id: "F001-0441", pedido: "PED-8955", cliente: "Clínica Oftálmica del Pacífico", clienteId: "C-2001", pais: "PE", vendedor: "Rodrigo Paredes", emision: "2026-05-20", vencimiento: "2026-06-19", total: 32000, pagado: 16000, estado: "parcial" },
  { id: "F002-0210", pedido: "PED-8901", cliente: "Centro Láser Visión Santiago", clienteId: "C-2004", pais: "CL", vendedor: "Camila Torres", emision: "2026-05-12", vencimiento: "2026-06-11", total: 28000, pagado: 0, estado: "vencida" },
  { id: "F003-0119", pedido: "PED-8888", cliente: "Asociación Visión Sana CDMX", clienteId: "C-2007", pais: "MX", vendedor: "Sebastián Gil", emision: "2026-05-25", vencimiento: "2026-06-24", total: 41000, pagado: 0, estado: "pendiente" },
  { id: "F004-0077", pedido: "PED-8870", cliente: "Fundación Oftalmológica Bogotá", clienteId: "C-2006", pais: "CO", vendedor: "Valentina Ríos", emision: "2026-05-30", vencimiento: "2026-06-29", total: 22000, pagado: 0, estado: "pendiente" },
  { id: "F001-0420", pedido: "PED-8800", cliente: "Instituto de la Visión Lima", clienteId: "C-2002", pais: "PE", vendedor: "Daniela Quispe", emision: "2026-04-28", vencimiento: "2026-05-28", total: 51000, pagado: 20000, estado: "vencida" },
];

// ----------------------------------------------------------------------------
// Consignaciones
// ----------------------------------------------------------------------------
export interface Consignment {
  id: string;
  cliente: string;
  clienteId: string;
  pais: CountryCode;
  producto: string;
  productId: string;
  entregado: number;
  consumido: number;
  pendiente: number;
  valorUnit: number;
  ultimoConsumo: string;
  reposicion: "ok" | "baja" | "crítica";
}

export const consignments: Consignment[] = [
  { id: "CS-301", cliente: "Clínica Oftálmica del Pacífico", clienteId: "C-2001", pais: "PE", producto: "Lente intraocular tórico TECNIS Toric II", productId: "P-1002", entregado: 30, consumido: 22, pendiente: 8, valorUnit: 540, ultimoConsumo: "2026-06-15", reposicion: "baja" },
  { id: "CS-302", cliente: "Asociación Visión Sana CDMX", clienteId: "C-2007", pais: "MX", producto: "Lente intraocular multifocal PanOptix", productId: "P-1009", entregado: 25, consumido: 19, pendiente: 6, valorUnit: 980, ultimoConsumo: "2026-06-16", reposicion: "crítica" },
  { id: "CS-303", cliente: "Centro Láser Visión Santiago", clienteId: "C-2004", pais: "CL", producto: "Anillo de tensión capsular CTR 12mm", productId: "P-1007", entregado: 20, consumido: 8, pendiente: 12, valorUnit: 210, ultimoConsumo: "2026-06-14", reposicion: "ok" },
  { id: "CS-304", cliente: "Fundación Oftalmológica Bogotá", clienteId: "C-2006", pais: "CO", producto: "Lente intraocular EDOF Vivity", productId: "P-1012", entregado: 15, consumido: 11, pendiente: 4, valorUnit: 760, ultimoConsumo: "2026-06-12", reposicion: "baja" },
  { id: "CS-305", cliente: "Centro Oftalmológico Asunción", clienteId: "C-2009", pais: "PY", producto: "Implante valvular Ahmed FP7 glaucoma", productId: "P-1006", entregado: 8, consumido: 3, pendiente: 5, valorUnit: 890, ultimoConsumo: "2026-06-08", reposicion: "ok" },
  { id: "CS-306", cliente: "Instituto de la Visión Lima", clienteId: "C-2002", pais: "PE", producto: "Lente intraocular acrílico plegable AcrySof IQ", productId: "P-1001", entregado: 40, consumido: 35, pendiente: 5, valorUnit: 320, ultimoConsumo: "2026-06-13", reposicion: "crítica" },
];

// ----------------------------------------------------------------------------
// Compras / Importaciones
// ----------------------------------------------------------------------------
export interface Supplier { id: string; nombre: string; pais: string; categoria: string; contacto: string; lead: number; estado: "activo" | "evaluación" }
export const suppliers: Supplier[] = [
  { id: "PRV-01", nombre: "Alcon Laboratories Inc.", pais: "Estados Unidos", categoria: "Lentes intraoculares", contacto: "import@alcon.com", lead: 45, estado: "activo" },
  { id: "PRV-02", nombre: "Johnson & Johnson Vision", pais: "Estados Unidos", categoria: "Lentes intraoculares", contacto: "orders@jjvision.com", lead: 50, estado: "activo" },
  { id: "PRV-03", nombre: "Beaver-Visitec International", pais: "Reino Unido", categoria: "Cuchilletas / Insumos", contacto: "sales@bvigroup.com", lead: 38, estado: "activo" },
  { id: "PRV-04", nombre: "Croma-Pharma GmbH", pais: "Austria", categoria: "Viscoelásticos", contacto: "export@croma.at", lead: 42, estado: "activo" },
  { id: "PRV-05", nombre: "New World Medical", pais: "Estados Unidos", categoria: "Implantes glaucoma", contacto: "intl@newworldmedical.com", lead: 55, estado: "evaluación" },
];

export type ImportStatus = "Orden emitida" | "En producción" | "En tránsito" | "Aduana" | "Recepcionado";
export interface PurchaseOrder {
  id: string; proveedor: string; proveedorId: string; fecha: string; eta: string; estado: ImportStatus; total: number; items: number; pais: CountryCode; incoterm: string;
}
export const purchaseOrders: PurchaseOrder[] = [
  { id: "OC-5501", proveedor: "Alcon Laboratories Inc.", proveedorId: "PRV-01", fecha: "2026-05-02", eta: "2026-06-25", estado: "Aduana", total: 142000, items: 320, pais: "PE", incoterm: "CIF Callao" },
  { id: "OC-5502", proveedor: "Croma-Pharma GmbH", proveedorId: "PRV-04", fecha: "2026-05-18", eta: "2026-07-02", estado: "En tránsito", total: 38000, items: 1200, pais: "PE", incoterm: "FCA Viena" },
  { id: "OC-5503", proveedor: "Johnson & Johnson Vision", proveedorId: "PRV-02", fecha: "2026-06-01", eta: "2026-07-20", estado: "En producción", total: 96000, items: 180, pais: "MX", incoterm: "CIF Veracruz" },
  { id: "OC-5504", proveedor: "Beaver-Visitec International", proveedorId: "PRV-03", fecha: "2026-06-10", eta: "2026-07-28", estado: "Orden emitida", total: 21000, items: 540, pais: "CL", incoterm: "CIF Valparaíso" },
  { id: "OC-5499", proveedor: "Alcon Laboratories Inc.", proveedorId: "PRV-01", fecha: "2026-03-15", eta: "2026-05-05", estado: "Recepcionado", total: 118000, items: 290, pais: "PE", incoterm: "CIF Callao" },
];

// ----------------------------------------------------------------------------
// Logística / Despachos
// ----------------------------------------------------------------------------
export interface Shipment {
  id: string; pedido: string; cliente: string; pais: CountryCode; transportista: string; guia: string; estado: "preparación" | "en ruta" | "entregado" | "incidencia"; fecha: string; items: number;
}
export const shipments: Shipment[] = [
  { id: "DSP-7001", pedido: "PED-9003", cliente: "Centro Láser Visión Santiago", pais: "CL", transportista: "Chilexpress Cargo", guia: "GU-88210", estado: "preparación", fecha: "2026-06-17", items: 36 },
  { id: "DSP-7002", pedido: "PED-9004", cliente: "Fundación Oftalmológica Bogotá", pais: "CO", transportista: "Servientrega", guia: "GU-44120", estado: "en ruta", fecha: "2026-06-16", items: 12 },
  { id: "DSP-7003", pedido: "PED-9005", cliente: "Instituto de la Visión Lima", pais: "PE", transportista: "Olva Courier", guia: "GU-10092", estado: "entregado", fecha: "2026-06-13", items: 45 },
  { id: "DSP-7004", pedido: "PED-9001", cliente: "Clínica Oftálmica del Pacífico", pais: "PE", transportista: "Olva Courier", guia: "—", estado: "preparación", fecha: "2026-06-17", items: 60 },
  { id: "DSP-6998", pedido: "PED-8970", cliente: "Hospital Regional Arequipa", pais: "PE", transportista: "Shalom Empresarial", guia: "GU-09981", estado: "incidencia", fecha: "2026-06-11", items: 18 },
];

// ----------------------------------------------------------------------------
// RRHH
// ----------------------------------------------------------------------------
export interface Employee {
  id: string; nombre: string; cargo: string; area: string; pais: CountryCode; ingreso: string; salario: number; estado: "activo" | "licencia"; asistencia: number; comisiones: number;
}
export const employees: Employee[] = [
  { id: "E-101", nombre: "Rodrigo Paredes", cargo: "Ejecutivo Comercial Sr.", area: "Comercial", pais: "PE", ingreso: "2021-03-01", salario: 4200, estado: "activo", asistencia: 98, comisiones: 2840 },
  { id: "E-102", nombre: "Daniela Quispe", cargo: "Ejecutiva Comercial", area: "Comercial", pais: "PE", ingreso: "2022-07-12", salario: 3600, estado: "activo", asistencia: 96, comisiones: 2360 },
  { id: "E-103", nombre: "Carla Núñez", cargo: "Jefa de Almacén", area: "Logística", pais: "PE", ingreso: "2020-01-20", salario: 3900, estado: "activo", asistencia: 99, comisiones: 0 },
  { id: "E-104", nombre: "Hugo Salas", cargo: "Analista de Inventario", area: "Logística", pais: "PE", ingreso: "2023-02-08", salario: 2600, estado: "licencia", asistencia: 88, comisiones: 0 },
  { id: "E-105", nombre: "Camila Torres", cargo: "Ejecutiva Comercial Sr.", area: "Comercial", pais: "CL", ingreso: "2021-09-15", salario: 4400, estado: "activo", asistencia: 97, comisiones: 2620 },
  { id: "E-106", nombre: "Sebastián Gil", cargo: "Key Account Manager", area: "Comercial", pais: "MX", ingreso: "2022-04-04", salario: 5100, estado: "activo", asistencia: 95, comisiones: 3120 },
  { id: "E-107", nombre: "Lucía Fernández", cargo: "Ejecutiva Comercial", area: "Comercial", pais: "PY", ingreso: "2023-11-01", salario: 2900, estado: "activo", asistencia: 94, comisiones: 1160 },
  { id: "E-108", nombre: "Andrea Salcedo", cargo: "Analista de Cobranzas", area: "Finanzas", pais: "PE", ingreso: "2022-06-20", salario: 3100, estado: "activo", asistencia: 98, comisiones: 0 },
  { id: "E-109", nombre: "Marco Delgado", cargo: "Contador General", area: "Finanzas", pais: "PE", ingreso: "2019-08-12", salario: 5600, estado: "activo", asistencia: 99, comisiones: 0 },
];

// ----------------------------------------------------------------------------
// Series de gráficos
// ----------------------------------------------------------------------------
export const ventasMensuales = [
  { mes: "Ene", PE: 720, CL: 480, CO: 390, MX: 510, PY: 120 },
  { mes: "Feb", PE: 690, CL: 460, CO: 410, MX: 530, PY: 128 },
  { mes: "Mar", PE: 760, CL: 500, CO: 430, MX: 560, PY: 135 },
  { mes: "Abr", PE: 740, CL: 490, CO: 420, MX: 580, PY: 142 },
  { mes: "May", PE: 800, CL: 520, CO: 450, MX: 600, PY: 150 },
  { mes: "Jun", PE: 842, CL: 531, CO: 468, MX: 612, PY: 158 },
];

export const flujoCaja = [
  { mes: "Ene", ingresos: 2210, egresos: 1680 },
  { mes: "Feb", ingresos: 2180, egresos: 1720 },
  { mes: "Mar", ingresos: 2380, egresos: 1810 },
  { mes: "Abr", ingresos: 2360, egresos: 1900 },
  { mes: "May", ingresos: 2580, egresos: 1950 },
  { mes: "Jun", ingresos: 2611, egresos: 2040 },
];

export const ventasPorCategoria = [
  { name: "Lentes intraoculares", value: 58 },
  { name: "Implantes", value: 16 },
  { name: "Viscoelásticos", value: 11 },
  { name: "Cuchilletas", value: 8 },
  { name: "Suturas / Insumos", value: 7 },
];

export interface Alert { id: string; tipo: "stock" | "vencimiento" | "cobranza" | "consignación" | "actividad"; nivel: "crítico" | "alto" | "medio"; titulo: string; detalle: string; fecha: string; link: string }
export const alerts: Alert[] = [
  { id: "A1", tipo: "vencimiento", nivel: "crítico", titulo: "Lote por vencer en 3 días", detalle: "Viscoelástico cohesivo 1% — Lote CR-CO-4410 (Asunción) vence 21 jun", fecha: "2026-06-18", link: "/inventario/vencimientos" },
  { id: "A2", tipo: "cobranza", nivel: "crítico", titulo: "Factura vencida US$ 58.800", detalle: "Hospital Regional Arequipa — F001-0438, 34 días de mora", fecha: "2026-06-18", link: "/cobranzas" },
  { id: "A3", tipo: "stock", nivel: "alto", titulo: "Stock crítico AcrySof IQ", detalle: "8 unidades vs. mínimo 25 — reposición urgente", fecha: "2026-06-17", link: "/inventario/stock-bajo" },
  { id: "A4", tipo: "consignación", nivel: "alto", titulo: "Consignación por reponer", detalle: "Visión Sana CDMX — PanOptix: 6 unidades restantes", fecha: "2026-06-17", link: "/consignaciones" },
  { id: "A5", tipo: "actividad", nivel: "medio", titulo: "Baja actividad comercial", detalle: "Felipe Maldonado (Valparaíso) — 22 visitas vs. meta 45", fecha: "2026-06-16", link: "/vendedores" },
  { id: "A6", tipo: "vencimiento", nivel: "alto", titulo: "3 lotes vencen este mes", detalle: "Total en riesgo: US$ 4.260 — revisar rotación", fecha: "2026-06-16", link: "/inventario/vencimientos" },
];

// ----------------------------------------------------------------------------
// Usuarios / Auditoría / Roles (Admin)
// ----------------------------------------------------------------------------
export interface SysUser { id: string; nombre: string; email: string; rol: string; pais: CountryCode | "ALL"; estado: "activo" | "suspendido"; ultimoAcceso: string }
export const sysUsers: SysUser[] = [
  { id: "U-01", nombre: "Federico Tubio", email: "ftubio@lumina.med", rol: "Super Administrador", pais: "ALL", estado: "activo", ultimoAcceso: "2026-06-18 09:12" },
  { id: "U-02", nombre: "Carla Núñez", email: "cnunez@lumina.med", rol: "Jefe de Logística", pais: "PE", estado: "activo", ultimoAcceso: "2026-06-18 08:40" },
  { id: "U-03", nombre: "Marco Delgado", email: "mdelgado@lumina.med", rol: "Contabilidad", pais: "PE", estado: "activo", ultimoAcceso: "2026-06-17 18:22" },
  { id: "U-04", nombre: "Camila Torres", email: "ctorres@lumina.med", rol: "Comercial", pais: "CL", estado: "activo", ultimoAcceso: "2026-06-18 07:55" },
  { id: "U-05", nombre: "Sebastián Gil", email: "sgil@lumina.med", rol: "Comercial", pais: "MX", estado: "activo", ultimoAcceso: "2026-06-18 09:01" },
  { id: "U-06", nombre: "Andrés Gómez", email: "agomez@lumina.med", rol: "Logística", pais: "CO", estado: "suspendido", ultimoAcceso: "2026-05-30 14:10" },
];

export const roles = [
  { id: "R-1", nombre: "Super Administrador", usuarios: 1, permisos: "Acceso total a todos los módulos y países" },
  { id: "R-2", nombre: "Gerente Regional", usuarios: 3, permisos: "Dashboards, reportes y aprobaciones multipaís" },
  { id: "R-3", nombre: "Comercial", usuarios: 36, permisos: "CRM, pedidos, visitas y comisiones propias" },
  { id: "R-4", nombre: "Logística", usuarios: 9, permisos: "Inventario, almacenes y despachos" },
  { id: "R-5", nombre: "Contabilidad", usuarios: 5, permisos: "Facturación, cobranzas y finanzas" },
];

export const auditLog = [
  { id: "AU-1", usuario: "Federico Tubio", accion: "Aprobó orden de compra OC-5504", modulo: "Compras", fecha: "2026-06-18 09:14", ip: "190.232.x.x" },
  { id: "AU-2", usuario: "Carla Núñez", accion: "Registró ingreso de mercadería lote ALC-PAN-118", modulo: "Inventario", fecha: "2026-06-18 08:51", ip: "190.232.x.x" },
  { id: "AU-3", usuario: "Andrea Salcedo", accion: "Registró cobranza F001-0451 por US$ 2.890", modulo: "Cobranzas", fecha: "2026-06-17 17:30", ip: "200.48.x.x" },
  { id: "AU-4", usuario: "Sebastián Gil", accion: "Creó pedido PED-9002 (consignación)", modulo: "Pedidos", fecha: "2026-06-16 11:20", ip: "187.190.x.x" },
  { id: "AU-5", usuario: "Camila Torres", accion: "Registró visita a Centro Láser Visión Santiago", modulo: "Vendedores", fecha: "2026-06-16 10:05", ip: "190.95.x.x" },
];

// Visitas (control de vendedores)
export interface Visit { id: string; vendedor: string; cliente: string; pais: CountryCode; checkIn: string; checkOut: string; resultado: "venta" | "seguimiento" | "prospecto" | "sin interés"; lat: number; lng: number; nota: string }
export const visits: Visit[] = [
  { id: "VIS-01", vendedor: "Rodrigo Paredes", cliente: "Clínica Oftálmica del Pacífico", pais: "PE", checkIn: "08:40", checkOut: "09:25", resultado: "venta", lat: 28, lng: 34, nota: "Cerró pedido de tóricos + viscoelástico" },
  { id: "VIS-02", vendedor: "Rodrigo Paredes", cliente: "Distribuidora MediOftal SAC", pais: "PE", checkIn: "10:10", checkOut: "10:50", resultado: "seguimiento", lat: 52, lng: 60, nota: "Reactivación de cuenta inactiva" },
  { id: "VIS-03", vendedor: "Daniela Quispe", cliente: "Instituto de la Visión Lima", pais: "PE", checkIn: "09:00", checkOut: "09:40", resultado: "venta", lat: 41, lng: 22, nota: "Reposición de AcrySof IQ" },
  { id: "VIS-04", vendedor: "Camila Torres", cliente: "Centro Láser Visión Santiago", pais: "CL", checkIn: "11:15", checkOut: "12:00", resultado: "venta", lat: 66, lng: 48, nota: "Negociación de consignación CTR" },
  { id: "VIS-05", vendedor: "Sebastián Gil", cliente: "Óptica & Cirugía Polanco", pais: "MX", checkIn: "12:30", checkOut: "13:10", resultado: "prospecto", lat: 73, lng: 71, nota: "Demo de portafolio premium" },
];

export interface Opportunity { id: string; cliente: string; pais: CountryCode; vendedor: string; etapa: "Prospecto" | "Calificación" | "Propuesta" | "Negociación" | "Ganada" | "Perdida"; valor: number; prob: number; cierre: string }
export const opportunities: Opportunity[] = [
  { id: "OP-01", cliente: "Óptica & Cirugía Polanco", pais: "MX", vendedor: "Sebastián Gil", etapa: "Negociación", valor: 48000, prob: 70, cierre: "2026-07-10" },
  { id: "OP-02", cliente: "Hospital Universitario Bogotá", pais: "CO", vendedor: "Valentina Ríos", etapa: "Propuesta", valor: 62000, prob: 55, cierre: "2026-07-20" },
  { id: "OP-03", cliente: "Clínica Los Andes Oftalmología", pais: "CL", vendedor: "Felipe Maldonado", etapa: "Calificación", valor: 34000, prob: 35, cierre: "2026-08-01" },
  { id: "OP-04", cliente: "Distribuidora MediOftal SAC", pais: "PE", vendedor: "Rodrigo Paredes", etapa: "Prospecto", valor: 28000, prob: 20, cierre: "2026-08-15" },
  { id: "OP-05", cliente: "Centro Oftalmológico Asunción", pais: "PY", vendedor: "Lucía Fernández", etapa: "Negociación", valor: 22000, prob: 65, cierre: "2026-07-05" },
  { id: "OP-06", cliente: "Asociación Visión Sana CDMX", pais: "MX", vendedor: "Sebastián Gil", etapa: "Ganada", valor: 41000, prob: 100, cierre: "2026-06-10" },
];

// Helpers de búsqueda
export const findClient = (id: string) => clients.find((c) => c.id === id);
export const findSeller = (id: string) => sellers.find((s) => s.id === id);
export const findProduct = (id: string) => products.find((p) => p.id === id);
export const findOrder = (id: string) => orders.find((o) => o.id === id);
