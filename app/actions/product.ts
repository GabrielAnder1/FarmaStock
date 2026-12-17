"use server";

/**
 * ============================================================
 * SERVER ACTIONS - FarmaStock (CRUD de productos)
 * ============================================================
 * Se ejecutan SOLO en el servidor. Llaman a GAS y luego
 * redirigen. Como fetch usa cache:no-store, los datos ya son
 * frescos tras la redirección (no hace falta revalidatePath).
 */
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createProduct, updateProduct, deleteProduct } from "@/lib/gas";
import type { Product } from "@/types/product";

/**
 * Convierte FormData en el objeto plano que espera GAS.
 * Normaliza números y vacíos.
 */
function parseProductForm(formData: FormData): Partial<Product> {
  const num = (v: FormDataEntryValue | null) =>
    v === null || v === "" ? 0 : Number(v);

  return {
    Nombre: String(formData.get("Nombre") || "").trim(),
    Categoria: String(formData.get("Categoria") || "").trim(),
    Lote: String(formData.get("Lote") || "").trim(),
    Vencimiento: String(formData.get("Vencimiento") || ""),
    Laboratorio: String(formData.get("Laboratorio") || "").trim(),
    TipoReceta: String(formData.get("TipoReceta") || "Sin receta"),
    Stock: num(formData.get("Stock")),
    Precio: num(formData.get("Precio")),
    Ubicacion: String(formData.get("Ubicacion") || "").trim(),
  };
}

/**
 * Crear producto nuevo.
 */
export async function createProductAction(formData: FormData) {
  const data = parseProductForm(formData);

  // Validación mínima en servidor (no confiamos solo en el cliente)
  if (!data.Nombre) {
    throw new Error("El nombre es obligatorio");
  }

  const result = await createProduct(data);
  if (!result.success) {
    throw new Error(result.error || "No se pudo crear el producto");
  }

  revalidatePath("/inventario");
  redirect("/inventario");
}

/**
 * Actualizar producto existente.
 */
export async function updateProductAction(formData: FormData) {
  const id = Number(formData.get("ID"));
  const data = parseProductForm(formData);

  if (!id || isNaN(id)) {
    throw new Error("ID de producto inválido");
  }

  const result = await updateProduct({ ...data, ID: id });
  if (!result.success) {
    throw new Error(result.error || "No se pudo actualizar el producto");
  }

  revalidatePath("/inventario");
  revalidatePath(`/inventario/${id}`);
  redirect("/inventario");
}

/**
 * Eliminar producto por ID.
 */
export async function deleteProductAction(formData: FormData) {
  const id = Number(formData.get("ID"));

  if (!id || isNaN(id)) {
    throw new Error("ID de producto inválido");
  }

  const result = await deleteProduct(id);
  if (!result.success) {
    throw new Error(result.error || "No se pudo eliminar el producto");
  }

  revalidatePath("/inventario");
  redirect("/inventario");
}