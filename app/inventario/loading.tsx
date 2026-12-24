/**
 * ============================================================
 * INVENTARIO LOADING - FarmaStock
 * ============================================================
 * Skeleton específico para la página de inventario.
 */
import SkeletonCard from "@/components/SkeletonCard";

export default function InventarioLoading() {
  return (
    <div className="space-y-4 animate-pulse">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="h-6 bg-marino/10 rounded w-32 mb-2" />
          <div className="h-3 bg-marino/10 rounded w-20" />
        </div>
        <div className="h-9 bg-marino/10 rounded w-24" />
      </div>

      {/* Búsqueda */}
      <div className="h-10 bg-marino/10 rounded" />

      {/* Filtros */}
      <div className="h-8 bg-marino/10 rounded w-20" />

      {/* Grid de cards skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  );
}