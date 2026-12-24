/**
 * ============================================================
 * TIPOS - Usuario (FarmaStock)
 * ============================================================
 */
export interface User {
  ID: number;
  Nombre: string;
  Rol: string;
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

/**
 * ============================================================
 * AVATAR COLOR - Hash consistente por nombre
 * ============================================================
 * Genera un color HSL basado en el nombre. Mismo nombre = mismo color.
 * Saturation y Lightness fijos para mantener consistencia visual.
 */
const AVATAR_COLORS = [
  { bg: "bg-rose-500", text: "text-white" },
  { bg: "bg-amber-500", text: "text-marino" },
  { bg: "bg-emerald-500", text: "text-white" },
  { bg: "bg-sky-500", text: "text-white" },
  { bg: "bg-violet-500", text: "text-white" },
  { bg: "bg-pink-500", text: "text-white" },
  { bg: "bg-teal-500", text: "text-white" },
  { bg: "bg-orange-500", text: "text-marino" },
  { bg: "bg-indigo-500", text: "text-white" },
  { bg: "bg-lime-500", text: "text-marino" },
];

/**
 * Hash simple (djb2) para distribuir nombres en el array de colores.
 */
function hashName(name: string): number {
  let hash = 5381;
  for (let i = 0; i < name.length; i++) {
    hash = ((hash << 5) + hash + name.charCodeAt(i)) & 0xffffffff;
  }
  return Math.abs(hash);
}

export const getAvatarColor = (name: string): { bg: string; text: string } => {
  if (!name) return { bg: "bg-ambar", text: "text-marino" };
  const idx = hashName(name) % AVATAR_COLORS.length;
  return AVATAR_COLORS[idx];
};