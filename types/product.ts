/**
 * ============================================================
 * TIPOS - FarmaStock
 * ============================================================
 * Columnas: ID | Codigo | Nombre | Categoria | Lote | Vencimiento |
 *           Laboratorio | TipoReceta | Stock | StockMin | StockMax | Precio | Ubicacion | Actualizado
 */

export interface Product {
  ID: number;
  Codigo: string;
  Nombre: string;
  Categoria: string;
  Lote: string;
  Vencimiento: string;
  Laboratorio: string;
  TipoReceta: string;
  Stock: number;
  StockMin: number; // nuevo: umbral mínimo personalizado
  StockMax: number; // nuevo: umbral máximo personalizado
  Precio: number;
  Ubicacion: string;
  Actualizado: string;
}

export interface Movement {
  ID: number;
  Fecha: string;
  ProductoID: number;
  Tipo: "entrada" | "salida" | "ajuste";
  Cantidad: number;
  Usuario: string;
  Nota: string;
}

export interface GasResponse<T> {
  success: boolean;
  data?: T;
  count?: number;
  error?: string;
}

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatDate = (iso: string): string => {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString("es-CO", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const daysUntilExpiry = (iso: string): number => {
  if (!iso) return Infinity;
  const exp = new Date(iso).getTime();
  const today = Date.now();
  return Math.ceil((exp - today) / (1000 * 60 * 60 * 24));
};

/**
 * Determina si un producto tiene stock bajo según su StockMin personalizado.
 * Fallback a 20 si StockMin no está definido.
 */
export const isLowStock = (product: Product): boolean => {
  const stock = Number(product.Stock) || 0;
  const min = Number(product.StockMin);
  if (isNaN(min) || min === 0) return stock <= 20;
  return stock < min;
};

/**
 * Convierte array de productos a string CSV.
 * Incluye headers y escapa comillas/comas.
 */
export const productsToCSV = (products: Product[]): string => {
  const headers = [
    'ID', 'Codigo', 'Nombre', 'Categoria', 'Lote', 'Vencimiento',
    'Laboratorio', 'TipoReceta', 'Stock', 'StockMin', 'StockMax',
    'Precio', 'Ubicacion', 'Actualizado'
  ];

  const escape = (v: unknown): string => {
    const s = String(v ?? '');
    if (s.includes(',') || s.includes('"') || s.includes('\n')) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  };

  const rows = products.map(p =>
    headers.map(h => escape((p as any)[h] ?? '')).join(',')
  );

  return [headers.join(','), ...rows].join('\n');
};