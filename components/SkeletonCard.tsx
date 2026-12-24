/**
 * ============================================================
 * SKELETON CARD - FarmaStock
 * ============================================================
 * Placeholder animado mientras carga ProductCard.
 * Mejora la UX percibida (el usuario ve "algo cargando").
 */
export default function SkeletonCard() {
  return (
    <div className="card animate-pulse">
      {/* Nombre */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="h-4 bg-marino/10 rounded w-3/4" />
        <div className="h-4 bg-marino/10 rounded w-6" />
      </div>
      {/* Categoría */}
      <div className="h-3 bg-marino/10 rounded w-1/2 mb-3" />
      {/* Stock + Precio */}
      <div className="flex items-end justify-between gap-3 mb-3">
        <div>
          <div className="h-2 bg-marino/10 rounded w-10 mb-1" />
          <div className="h-6 bg-marino/10 rounded w-12" />
        </div>
        <div className="text-right">
          <div className="h-2 bg-marino/10 rounded w-10 mb-1 ml-auto" />
          <div className="h-5 bg-marino/10 rounded w-16 ml-auto" />
        </div>
      </div>
      {/* Lote + Vencimiento */}
      <div className="flex items-center justify-between pt-2 border-t border-marino/10">
        <div className="h-3 bg-marino/10 rounded w-20" />
        <div className="h-3 bg-marino/10 rounded w-16" />
      </div>
    </div>
  );
}