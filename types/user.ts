/**
 * ============================================================
 * TIPOS - Usuario (FarmaStock)
 * ============================================================
 */
export interface User {
  ID: number;
  Nombre: string;
  Rol: string; // "Admin" | "Técnico" | "Farmacéutico"
  Email: string;
  Activo: boolean;
  Creado: string;
}

export interface GasResponse<T> {
  success: boolean;
  data?: T;
  count?: number;
  error?: string;
}