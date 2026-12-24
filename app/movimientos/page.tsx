/**
 * ============================================================
 * PÁGINA MOVIMIENTOS - FarmaStock
 * ============================================================
 * Con filtros: producto, tipo, rango de fechas.
 */
import { getMovements, getAllProducts } from "@/lib/gas";
import type { Movement, Product } from "@/types/product";
import MovementFilters from "@/components/MovementFilters";
import Link from "next/link";
import { Plus } from "lucide-react";

export const instant = false;
export const metadata = { title: "Movimientos | FarmaStock" };

interface PageProps {
  searchParams: Promise<{ productId?: string; type?: string }>;
}

export default async function MovimientosPage({ searchParams }: PageProps) {
  const { productId, type } = await searchParams;

  let movements: Movement[] = [];
  let products: Product[] = [];
  let productMap = new Map<number, string>();
  let error: string | null = null;
  let productsError: string | null = null;

  try {
    const [movResult, prodResult] = await Promise.all([getMovements(), getAllProducts()]);
    if (movResult.success && movResult.data) movements = movResult.data;
    else error = movResult.error || "No se pudieron cargar los movimientos";
    if (prodResult.success && prodResult.data) {
      products = prodResult.data;
      prodResult.data.forEach((p: Product) => productMap.set(Number(p.ID), p.Nombre));
    } else {
      productsError = prodResult.error || "No se pudieron cargar los productos";
    }
  } catch (e) {
    error = e instanceof Error ? e.message : "Error de conexión";
  }

  return (
    <section aria-label="Historial de movimientos">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-marino">Movimientos</h2>
          <span className="text-xs font-medium text-marino/60">{movements.length} registros</span>
        </div>
        <Link href="/movimientos/nuevo" className="btn-primary text-sm py-2 px-4 flex items-center gap-2" aria-label="Registrar nuevo movimiento">
          <Plus size={16} strokeWidth={2.5} aria-hidden="true" />
          <span>Nuevo</span>
        </Link>
      </div>

      {error && (
        <div role="alert" className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg mb-4">{error}</div>
      )}
      {productsError && (
        <div role="alert" className="bg-ambar/10 border border-ambar/30 text-marino text-sm p-3 rounded-lg mb-4">
          ⚠ {productsError}. Los movimientos mostrarán "Producto #ID".
        </div>
      )}

      {movements.length === 0 && !error && (
        <div className="text-center py-10">
          <p className="text-marino/50 text-sm">Aún no hay movimientos registrados.</p>
          <p className="text-marino/40 text-xs mt-1">Los movimientos se crean al ajustar stock o registrar entradas/salidas.</p>
        </div>
      )}

      <MovementFilters
        movements={movements}
        products={products}
        productMap={productMap}
        initialFilters={{ productId, type: type as "entrada" | "salida" | "ajuste" | undefined }}
      />
    </section>
  );
}