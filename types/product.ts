/**
 * ============================================================
 * TIPOS - FarmaStock
 * ============================================================
 * Refleja la estructura exacta de la hoja 'Productos' en Sheets.
 */

export interface Product {
  ID: number;
  Nombre: string;
  Categoria: string;
  Lote: string;
  Vencimiento: string; // ISO 8601
  Laboratorio: string;
  TipoReceta: string; // "Con receta" | "Sin receta"
  Stock: number;
  Precio: number;
  Ubicacion: string;
  Actualizado: string; // ISO 8601
}

/**
 * Respuesta estándar del endpoint GAS (doGet)
 */
export interface GasResponse<T> {
  success: boolean;
  data?: T;
  count?: number;
  error?: string;
}

/**
 * Utilidades de formato para UI
 */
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

/**
 * Días hasta vencimiento (negativo = ya vencido)
 */
export const daysUntilExpiry = (iso: string): number => {
  if (!iso) return Infinity;
  const exp = new Date(iso).getTime();
  const today = Date.now();
  return Math.ceil((exp - today) / (1000 * 60 * 60 * 24));
};

/**
 * Movimiento de inventario (hoja 'Movimientos' en Sheets)
 */
export interface Movement {
  ID: number;
  Fecha: string;
  ProductoID: number;
  Tipo: "entrada" | "salida" | "ajuste";
  Cantidad: number;
  Usuario: string;
  Nota: string;
}