/**
 * ============================================================
 * PÁGINA INVENTARIO - FarmaStock
 * ============================================================
 * Server Component: carga productos. Los filtros se aplican
 * en cliente (InventoryFilters) sin refetch.
 */
import { getAllProducts } from "@/lib/gas";
import ProductCard from "@/components/ProductCard";
import InventoryFilters from "@/components/InventoryFilters";
import type { Product } from "@/types/product";
import Link from "next/link";
import { Plus } from "lucide-react";

export const instant = false;

export const metadata = {
  title: "Inventario | FarmaStock",
};

export default async function InventarioPage() {
  let products: Product[] = [];
  let error: string | null = null;

  try {
    const result = await getAllProducts();
    if (result.success && result.data) {
      products = result.data;
    } else {
      error = result.error || "Respuesta inesperada del servidor";
    }
  } catch (e) {
    error = e instanceof Error ? e.message : "Error de conexión";
  }

  return (
    <section aria-label="Lista de inventario">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-marino">Inventario</h2>
          <span className="text-xs font-medium text-marino/60">
            {products.length} productos
          </span>
        </div>
        <Link
          href="/inventario/nuevo"
          className="btn-primary text-sm py-2 px-4 flex items-center gap-2"
          aria-label="Crear nuevo producto"
        >
          <Plus size={16} strokeWidth={2.5} aria-hidden="true" />
          <span>Nuevo</span>
        </Link>
      </div>

      {error && (
        <div
          role="alert"
          className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg mb-4"
        >
          No se pudo cargar el inventario: {error}
        </div>
      )}

      {/* Filtros en cliente (incluye búsqueda + lista filtrada) */}
      <InventoryFilters products={products} />
    </section>
  );
}