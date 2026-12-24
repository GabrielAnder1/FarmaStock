"use server";

/**
 * ============================================================
 * SERVER ACTIONS - FarmaStock (CRUD de productos)
 * ============================================================
 * deleteProductAction ahora devuelve resultado (no redirige)
 * para permitir undo desde el cliente.
 */
import { revalidatePath } from "next/cache";
import { createProduct, updateProduct, deleteProduct } from "@/lib/gas";
import type { Product } from "@/types/product";
import { redirect } from "next/navigation"

function parseProductForm(formData: FormData): Partial<Product> {
  const num = (v: FormDataEntryValue | null) => v === null || v === "" ? 0 : Number(v);
  return {
    Codigo: String(formData.get("Codigo") || "").trim(),
    Nombre: String(formData.get("Nombre") || "").trim(),
    Categoria: String(formData.get("Categoria") || "").trim(),
    Lote: String(formData.get("Lote") || "").trim(),
    Vencimiento: String(formData.get("Vencimiento") || ""),
    Laboratorio: String(formData.get("Laboratorio") || "").trim(),
    TipoReceta: String(formData.get("TipoReceta") || "Sin receta"),
    Stock: num(formData.get("Stock")),
    StockMin: num(formData.get("StockMin")),
    StockMax: num(formData.get("StockMax")),
    Precio: num(formData.get("Precio")),
    Ubicacion: String(formData.get("Ubicacion") || "").trim(),
  };
}

export async function createProductAction(formData: FormData) {
  const data = parseProductForm(formData);
  if (!data.Nombre) throw new Error("El nombre es obligatorio");
  const result = await createProduct(data);
  if (!result.success) throw new Error(result.error || "No se pudo crear el producto");
  revalidatePath("/inventario");
  return { success: true };
}

export async function updateProductAction(formData: FormData) {
  const id = Number(formData.get("ID"));
  const data = parseProductForm(formData);
  if (!id || isNaN(id)) throw new Error("ID de producto inválido");
  const result = await updateProduct({ ...data, ID: id });
  if (!result.success) throw new Error(result.error || "No se pudo actualizar el producto");
  revalidatePath("/inventario");
  revalidatePath(`/inventario/${id}`);
  return { success: true };
}

/**
 * Elimina producto. Devuelve resultado para permitir undo.
 */
export async function deleteProductAction(formData: FormData) {
  const id = Number(formData.get("ID"));
  if (!id || isNaN(id)) throw new Error("ID de producto inválido");
  const result = await deleteProduct(id);
  if (!result.success) throw new Error(result.error || "No se pudo eliminar el producto");
  revalidatePath("/inventario");
  redirect("/inventario");
}