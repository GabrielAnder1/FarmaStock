/**
 * ============================================================
 * DASHBOARD (Home) - FarmaStock
 * ============================================================
 * Server Component: carga productos + usuarios. El saludo y el
 * banner se delegan a <Greeting> (Client Component) porque
 * dependen de localStorage.
 */
import { getAllProducts, getUsers } from "@/lib/gas";
import { formatCurrency, daysUntilExpiry } from "@/types/product";
import type { Product } from "@/types/product";
import type { User } from "@/types/user";
import Link from "next/link";
import Greeting from "@/components/Greeting";
import { Package, Boxes, DollarSign, AlertTriangle, ArrowRight } from "lucide-react";

export const instant = false;

export const metadata = {
  title: "FarmaStock | Dashboard",
  description: "Resumen del inventario farmacéutico",
};

export default async function DashboardPage() {
  let products: Product[] = [];
  let users: User[] = [];
  let error: string | null = null;

  try {
    const [prodResult, userResult] = await Promise.all([
      getAllProducts(),
      getUsers(),
    ]);
    if (prodResult.success && prodResult.data) products = prodResult.data;
    if (userResult.success && userResult.data) users = userResult.data;
    else error = prodResult.error || "Respuesta inesperada";
  } catch (e) {
    error = e instanceof Error ? e.message : "Error de conexión";
  }

  // ---- Métricas ----
  const totalSkus = products.length;
  const totalUnits = products.reduce((acc, p) => acc + (Number(p.Stock) || 0), 0);
  const totalValue = products.reduce(
    (acc, p) => acc + (Number(p.Stock) || 0) * (Number(p.Precio) || 0),
    0
  );
  const expiring30 = products.filter((p) => {
    const d = daysUntilExpiry(p.Vencimiento);
    return d >= 0 && d <= 30;
  });
  const expired = products.filter((p) => daysUntilExpiry(p.Vencimiento) < 0);
  const lowStock = products.filter((p) => (Number(p.Stock) || 0) <= 20);
  const totalAlerts = expired.length + expiring30.length + lowStock.length;

  return (
    <section aria-label="Dashboard de inventario">
      {/* Saludo + banner dinámicos según usuario activo */}
      <Greeting users={users} />

      {error && (
        <div
          role="alert"
          className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg mb-4"
        >
          No se pudo cargar el dashboard: {error}
        </div>
      )}

      {/* Grid de métricas */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="card flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-marino/5 flex items-center justify-center shrink-0">
            <Package size={18} className="text-marino" strokeWidth={2} />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wide text-marino/50">
              Productos
            </p>
            <p className="text-2xl font-bold text-marino leading-none">
              {totalSkus}
            </p>
            <p className="text-[10px] text-marino/50 mt-1">SKUs activos</p>
          </div>
        </div>

        <div className="card flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-marino/5 flex items-center justify-center shrink-0">
            <Boxes size={18} className="text-marino" strokeWidth={2} />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wide text-marino/50">
              Unidades
            </p>
            <p className="text-2xl font-bold text-marino leading-none">
              {totalUnits.toLocaleString("es-CO")}
            </p>
            <p className="text-[10px] text-marino/50 mt-1">En stock</p>
          </div>
        </div>

        <div className="card flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-marino/5 flex items-center justify-center shrink-0">
            <DollarSign size={18} className="text-marino" strokeWidth={2} />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wide text-marino/50">
              Valor inv.
            </p>
            <p className="text-xl font-bold text-marino leading-none">
              {formatCurrency(totalValue)}
            </p>
            <p className="text-[10px] text-marino/50 mt-1">Precio × stock</p>
          </div>
        </div>

        <div className="card flex items-start gap-3 border-ambar/40">
          <div className="w-9 h-9 rounded-lg bg-ambar/10 flex items-center justify-center shrink-0">
            <AlertTriangle size={18} className="text-ambar" strokeWidth={2} />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wide text-ambar">
              Alertas
            </p>
            <p className="text-2xl font-bold text-ambar leading-none">
              {totalAlerts}
            </p>
            <p className="text-[10px] text-marino/50 mt-1">Requieren acción</p>
          </div>
        </div>
      </div>

      {/* Alertas */}
      <h3 className="text-sm font-bold text-marino mb-2">Alertas</h3>
      <div className="space-y-2 mb-5">
        {expired.length > 0 && (
          <AlertRow
            color="red"
            label={`${expired.length} vencido(s)`}
            names={expired.map((p) => p.Nombre).slice(0, 3)}
          />
        )}
        {expiring30.length > 0 && (
          <AlertRow
            color="amber"
            label={`${expiring30.length} por vencer (≤30d)`}
            names={expiring30.map((p) => p.Nombre).slice(0, 3)}
          />
        )}
        {lowStock.length > 0 && (
          <AlertRow
            color="amber"
            label={`${lowStock.length} con stock bajo (≤20)`}
            names={lowStock.map((p) => p.Nombre).slice(0, 3)}
          />
        )}
        {totalAlerts === 0 && !error && (
          <p className="text-xs text-marino/50 text-center py-4">
            Sin alertas. Inventario en orden. ✓
          </p>
        )}
      </div>

      {/* Accesos rápidos */}
      <div className="grid grid-cols-2 gap-3">
        <Link
          href="/inventario"
          className="btn-primary text-sm py-3 px-6 flex items-center justify-center gap-2"
        >
          <Package size={16} strokeWidth={2.5} aria-hidden="true" />
          <span>Inventario</span>
        </Link>
        <Link
          href="/movimientos"
          className="bg-marino text-lino text-sm font-semibold py-3 px-6 rounded-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
          <span>Movimientos</span>
        </Link>
      </div>
    </section>
  );
}

function AlertRow({
  color,
  label,
  names,
}: {
  color: "red" | "amber";
  label: string;
  names: string[];
}) {
  const colorClass =
    color === "red"
      ? "border-red-200 bg-red-50 text-red-700"
      : "border-ambar/30 bg-ambar/10 text-marino";
  return (
    <div className={`border rounded-lg p-3 ${colorClass}`}>
      <p className="text-xs font-semibold mb-1">{label}</p>
      <p className="text-[11px] opacity-80 truncate">
        {names.join(" · ")}
        {names.length > 3 ? "…" : ""}
      </p>
    </div>
  );
}