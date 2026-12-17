/**
 * ============================================================
 * CLIENTE API - Google Apps Script (FarmaStock)
 * ============================================================
 */
import type { GasResponse, Product, Movement } from "@/types/product";
import type { User } from "@/types/user";

const GAS_URL = process.env.GAS_URL;

if (!GAS_URL) {
  throw new Error("Falta la variable de entorno GAS_URL en .env.local");
}

async function gasGet<T>(action: string, params?: Record<string, string>): Promise<GasResponse<T>> {
  const query = new URLSearchParams({ action, ...params });
  const url = `${GAS_URL}?${query.toString()}`;
  const res = await fetch(url, { cache: "no-store", next: { revalidate: 0 } });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  return res.json() as Promise<GasResponse<T>>;
}

async function gasPost<T>(action: string, data: Record<string, unknown>): Promise<GasResponse<T>> {
  const res = await fetch(GAS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, data }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  return res.json() as Promise<GasResponse<T>>;
}

// Productos
export const getAllProducts = () => gasGet<Product[]>("getAll");
export const getProductsByCategory = (category: string) => gasGet<Product[]>("getByCategory", { category });
export const getExpiringProducts = (days?: number) => gasGet<Product[]>("getExpiring", days ? { days: String(days) } : undefined);
export const getLowStockProducts = (threshold?: number) => gasGet<Product[]>("getLowStock", threshold ? { threshold: String(threshold) } : undefined);

// Movimientos
export const getMovements = (productId?: string) => gasGet<Movement[]>("getMovements", productId ? { productId } : undefined);

// Usuarios
export const getUsers = () => gasGet<User[]>("getUsers");
export const getActiveUsers = () => gasGet<User[]>("getActiveUsers");

// Escritura
export const createProduct = (data: Partial<Product>) => gasPost<{ ID: number }>("create", data);
export const updateProduct = (data: Partial<Product> & { ID: number }) => gasPost<null>("update", data);
export const deleteProduct = (id: number) => gasPost<null>("delete", { id });
export const adjustStock = (id: number, quantity: number, type: "in" | "out" | "set") => gasPost<{ newStock: number }>("adjustStock", { id, quantity, type });
export const registerMovement = (data: { ProductoID: number; Tipo: "entrada" | "salida" | "ajuste"; Cantidad: number; Usuario?: string; Nota?: string }) => gasPost<{ ID: number; newStock: number }>("registerMovement", data);

// Usuarios escritura
export const createUser = (data: Partial<User>) => gasPost<{ ID: number }>("createUser", data);
export const updateUser = (data: Partial<User> & { ID: number }) => gasPost<null>("updateUser", data);
export const deleteUser = (id: number) => gasPost<null>("deleteUser", { id });