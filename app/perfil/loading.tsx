/**
 * ============================================================
 * PERFIL LOADING - FarmaStock
 * ============================================================
 * Skeleton específico para la página de perfil.
 */
export default function PerfilLoading() {
  return (
    <div className="space-y-4 animate-pulse">
      {/* Header */}
      <div className="h-6 bg-marino/10 rounded w-24 mb-2" />
      <div className="h-3 bg-marino/10 rounded w-48" />

      {/* Lista de usuarios skeleton */}
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="card flex items-center justify-between">
            <div className="flex-1">
              <div className="h-4 bg-marino/10 rounded w-32 mb-2" />
              <div className="h-3 bg-marino/10 rounded w-24" />
            </div>
            <div className="h-8 bg-marino/10 rounded w-20" />
          </div>
        ))}
      </div>

      {/* Formulario skeleton */}
      <div className="card space-y-3">
        <div className="h-4 bg-marino/10 rounded w-32" />
        <div className="h-10 bg-marino/10 rounded" />
        <div className="grid grid-cols-2 gap-3">
          <div className="h-10 bg-marino/10 rounded" />
          <div className="h-10 bg-marino/10 rounded" />
        </div>
        <div className="h-10 bg-marino/10 rounded w-1/3" />
      </div>
    </div>
  );
}