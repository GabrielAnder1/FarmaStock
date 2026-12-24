"use server";

/**
 * ============================================================
 * SERVER ACTIONS - Movimientos (FarmaStock)
 * ============================================================
 * - createMovementAction: 1 movimiento (modo simple)
 * - createMovementsBatchAction: N movimientos (modo masivo)
 */
import { revalidatePath } from "next/cache";
import { registerMovement } from "@/lib/gas";

interface MovementRow {
  id: string;
  productoId: string;
  tipo: "entrada" | "salida" | "ajuste";
  cantidad: string;
  nota: string;
}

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
  
  return { success: true, message: "Movimiento registrado" };
}

/**
 * Procesa N movimientos en paralelo. Reporta cuántos fallaron.
 */
export async function createMovementsBatchAction(rows: MovementRow[], usuarioId: string) {
  const usuario = usuarioId ? `Usuario_${usuarioId}` : "Admin";
  let updated = 0;
  let failed = 0;

  // Procesar secuencialmente para evitar rate limits de GAS
  for (const row of rows) {
    try {
      const productoId = Number(row.productoId);
      const cantidad = Number(row.cantidad);
      if (!productoId || isNaN(cantidad) || cantidad < 0) {
        failed++;
        continue;
      }

      const result = await registerMovement({
        ProductoID: productoId,
        Tipo: row.tipo,
        Cantidad: cantidad,
        Usuario: usuario,
        Nota: row.nota || "Edición masiva",
      });

      if (result.success) updated++;
      else failed++;
    } catch {
      failed++;
    }
  }

  revalidatePath("/movimientos");
  revalidatePath("/inventario");
  revalidatePath("/");

  return { success: true, updated, failed };
}