/**
 * ============================================================
 * GLOBAL LOADING - FarmaStock
 * ============================================================
 * Skeleton global que se muestra mientras cualquier ruta
 * carga sus datos. Mejora la UX percibida de navegación.
 */
export default function Loading() {
  return (
    <div className="space-y-4 animate-pulse">
      {/* Header skeleton */}
      <div className="h-8 bg-marino/10 rounded w-1/3" />
      <div className="h-4 bg-marino/10 rounded w-1/4" />

      {/* Métricas skeleton (2x2) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="card flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-marino/10" />
            <div className="flex-1">
              <div className="h-2 bg-marino/10 rounded w-12 mb-2" />
              <div className="h-6 bg-marino/10 rounded w-16 mb-1" />
              <div className="h-2 bg-marino/10 rounded w-20" />
            </div>
          </div>
        ))}
      </div>

      {/* Contenido skeleton */}
      <div className="h-4 bg-marino/10 rounded w-1/4 mt-6" />
      <div className="space-y-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 bg-marino/10 rounded" />
        ))}
      </div>
    </div>
  );
}