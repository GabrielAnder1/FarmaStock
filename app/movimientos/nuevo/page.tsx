/**
 * ============================================================
 * PÁGINA NUEVO MOVIMIENTO - FarmaStock
 * ============================================================
 */
import { getAllProducts, getUsers } from "@/lib/gas";
import MovementForm from "@/components/MovementForm";
import Link from "next/link";
import type { Product } from "@/types/product";
import type { User } from "@/types/user";
import { ArrowLeft } from "lucide-react";

export const instant = false;

export const metadata = {
  title: "Nuevo movimiento | FarmaStock",
};

export default async function NuevoMovimientoPage() {
  let products: Product[] = [];
  let users: User[] = [];
  let error: string | null = null;

  try {
    const [prodResult, userResult] = await Promise.all([getAllProducts(), getUsers()]);
    if (prodResult.success && prodResult.data) products = prodResult.data;
    if (userResult.success && userResult.data) users = userResult.data;
    else error = prodResult.error || userResult.error || "Respuesta inesperada";
  } catch (e) {
    error = e instanceof Error ? e.message : "Error de conexión";
  }

  return (
    <section aria-label="Registrar movimiento">
      <div className="mb-4 flex items-center gap-2">
        <Link href="/movimientos" className="text-marino/60 hover:text-marino text-sm flex items-center gap-1" aria-label="Volver a movimientos">
          <ArrowLeft size={14} strokeWidth={2.5} aria-hidden="true" />
          <span>Volver</span>
        </Link>
        <h2 className="text-lg font-bold text-marino">Nuevo movimiento</h2>
      </div>

      {error && (
        <div role="alert" className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg mb-4">{error}</div>
      )}

      <div className="card">
        <MovementForm products={products} users={users} />
      </div>
    </section>
  );
}