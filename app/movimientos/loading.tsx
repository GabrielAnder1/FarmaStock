/**
 * ============================================================
 * MOVIMIENTOS LOADING - FarmaStock
 * ============================================================
 * Skeleton específico para la página de movimientos.
 */
export default function MovimientosLoading() {
  return (
    <div className="space-y-4 animate-pulse">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="h-6 bg-marino/10 rounded w-40 mb-2" />
          <div className="h-3 bg-marino/10 rounded w-24" />
        </div>
        <div className="h-9 bg-marino/10 rounded w-24" />
      </div>

      {/* Lista de movimientos skeleton */}
      <div className="space-y-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="card flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-marino/10" />
            <div className="flex-1">
              <div className="h-4 bg-marino/10 rounded w-3/4 mb-2" />
              <div className="h-3 bg-marino/10 rounded w-1/2" />
            </div>
            <div className="text-right">
              <div className="h-6 bg-marino/10 rounded w-12 mb-1" />
              <div className="h-3 bg-marino/10 rounded w-16" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}