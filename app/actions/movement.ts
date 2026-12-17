"use server";

/**
 * ============================================================
 * SERVER ACTIONS - Movimientos (FarmaStock)
 * ============================================================
 * Registra entrada/salida/ajuste. GAS actualiza el stock
 * automáticamente. NO usa redirect() para evitar el error
 * NEXT_REDIRECT de Next.js 16 con useTransition.
 */
import { revalidatePath } from "next/cache";
import { registerMovement } from "@/lib/gas";

export async function createMovementAction(formData: FormData) {
  const productoId = Number(formData.get("ProductoID"));
  const tipo = String(formData.get("Tipo")) as "entrada" | "salida" | "ajuste";
  const cantidad = Number(formData.get("Cantidad"));
  const nota = String(formData.get("Nota") || "").trim();
  const usuario = String(formData.get("Usuario") || "Admin").trim();

  if (!productoId || isNaN(productoId)) throw new Error("Producto inválido");
  if (!["entrada", "salida", "ajuste"].includes(tipo)) throw new Error("Tipo inválido");
  if (isNaN(cantidad) || cantidad < 0) throw new Error("Cantidad inválida");

  const result = await registerMovement({
    ProductoID: productoId,
    Tipo: tipo,
    Cantidad: cantidad,
    Usuario: usuario,
    Nota: nota,
  });

  if (!result.success) throw new Error(result.error || "No se pudo registrar el movimiento");

  revalidatePath("/movimientos");
  revalidatePath("/inventario");
  revalidatePath("/");
  
  // Retornar resultado en vez de redirect() para evitar NEXT_REDIRECT
  return { success: true, message: "Movimiento registrado" };
}