/**
 * ============================================================
 * CLIENTE API - Google Apps Script (FarmaStock)
 * ============================================================
 * Envía token Bearer en cada POST para autenticación.
 */
import type { GasResponse, Product, Movement } from "@/types/product";
import type { User } from "@/types/user";

const GAS_URL = process.env.GAS_URL;
const GAS_AUTH_TOKEN = process.env.GAS_AUTH_TOKEN;

if (!GAS_URL) throw new Error("Falta GAS_URL en .env.local");
const BASE_URL: string = GAS_URL;

if (!GAS_URL) throw new Error("Falta GAS_URL en .env.local");

// Headers base para POST (con token si está configurado)
function postHeaders(): Record<string, string> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (GAS_AUTH_TOKEN) headers["Authorization"] = `Bearer ${GAS_AUTH_TOKEN}`;
  return headers;
}

async function gasGet<T>(action: string, params?: Record<string, string>): Promise<GasResponse<T>> {
  const query = new URLSearchParams({ action, ...params });
  const url = `${BASE_URL}?${query.toString()}`;
  const res = await fetch(url, { cache: "no-store", next: { revalidate: 30 } });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  return res.json() as Promise<GasResponse<T>>;
}

async function gasPost<T>(action: string, data: Record<string, unknown>): Promise<GasResponse<T>> {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, data, authToken: GAS_AUTH_TOKEN }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  return res.json() as Promise<GasResponse<T>>;
}

// Productos
export const getAllProducts = () => gasGet<Product[]>("getAll");
export const getProductsByCategory = (category: string) => gasGet<Product[]>("getByCategory", { category });
export const getExpiringProducts = (days?: number) => gasGet<Product[]>("getExpiring", days ? { days: String(days) } : undefined);
export const getLowStockProducts = () => gasGet<Product[]>("getLowStock");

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