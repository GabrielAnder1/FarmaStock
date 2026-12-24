/**
 * ============================================================
 * PÁGINA REPORTES - FarmaStock
 * ============================================================
 * 3 secciones: Rotación (30d), Valor por categoría, Vencimientos por mes.
 */
import { getAllProducts, getMovements } from "@/lib/gas";
import type { Product, Movement } from "@/types/product";
import { formatCurrency, daysUntilExpiry } from "@/types/product";
import ReportCard from "@/components/ReportCard";
import { TrendingUp, DollarSign, CalendarClock } from "lucide-react";

export const instant = false;
export const metadata = { title: "Reportes | FarmaStock" };

export default async function ReportesPage() {
  let products: Product[] = [];
  let movements: Movement[] = [];
  let error: string | null = null;

  try {
    const [prodResult, movResult] = await Promise.all([getAllProducts(), getMovements()]);
    if (prodResult.success && prodResult.data) products = prodResult.data;
    if (movResult.success && movResult.data) movements = movResult.data;
    else error = prodResult.error || "Respuesta inesperada";
  } catch (e) {
    error = e instanceof Error ? e.message : "Error de conexión";
  }

  // ---- Rotación: productos con más movimientos en últimos 30 días ----
  const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
  const recentMovements = movements.filter((m) => new Date(m.Fecha).getTime() >= thirtyDaysAgo);
  const rotationMap = new Map<number, number>();
  recentMovements.forEach((m) => {
    const pid = Number(m.ProductoID);
    rotationMap.set(pid, (rotationMap.get(pid) || 0) + Number(m.Cantidad));
  });
  const rotation = Array.from(rotationMap.entries())
    .map(([pid, qty]) => {
      const product = products.find((p) => Number(p.ID) === pid);
      return { product, qty };
    })
    .filter((r) => r.product)
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 10);

  // ---- Valor por categoría ----
  const categoryValueMap = new Map<string, number>();
  products.forEach((p) => {
    const cat = p.Categoria || "Sin categoría";
    const value = (Number(p.Stock) || 0) * (Number(p.Precio) || 0);
    categoryValueMap.set(cat, (categoryValueMap.get(cat) || 0) + value);
  });
  const categoryValue = Array.from(categoryValueMap.entries())
    .map(([categoria, valor]) => ({ categoria, valor }))
    .sort((a, b) => b.valor - a.valor);

  // ---- Vencimientos por mes ----
  const monthMap = new Map<string, Product[]>();
  products.forEach((p) => {
    if (!p.Vencimiento) return;
    const days = daysUntilExpiry(p.Vencimiento);
    if (days < 0) return; // ya vencidos no cuentan aquí
    const d = new Date(p.Vencimiento);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    if (!monthMap.has(key)) monthMap.set(key, []);
    monthMap.get(key)!.push(p);
  });
  const expirationsByMonth = Array.from(monthMap.entries())
    .map(([mes, prods]) => ({ mes, productos: prods }))
    .sort((a, b) => a.mes.localeCompare(b.mes));

  return (
    <section aria-label="Reportes de inventario">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-marino">Reportes</h2>
        <p className="text-xs text-marino/60">Análisis de rotación, valor y vencimientos</p>
      </div>

      {error && (
        <div role="alert" className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      {/* Rotación */}
      <ReportCard
        icon={<TrendingUp size={18} strokeWidth={2} />}
        title="Top 10 - Rotación (30 días)"
        subtitle="Productos con más movimientos"
      >
        {rotation.length === 0 ? (
          <p className="text-xs text-marino/50 text-center py-4">Sin movimientos en los últimos 30 días</p>
        ) : (
          <ul className="space-y-2">
            {rotation.map((r, i) => (
              <li key={r.product!.ID} className="flex items-center justify-between text-xs">
                <span className="text-marino/60 w-6 font-bold">{i + 1}.</span>
                <span className="flex-1 text-marino truncate">{r.product!.Nombre}</span>
                <span className="text-marino font-semibold ml-2">{r.qty} uds</span>
              </li>
            ))}
          </ul>
        )}
      </ReportCard>

      {/* Valor por categoría */}
      <ReportCard
        icon={<DollarSign size={18} strokeWidth={2} />}
        title="Valor del inventario por categoría"
        subtitle="Precio × Stock"
      >
        {categoryValue.length === 0 ? (
          <p className="text-xs text-marino/50 text-center py-4">Sin productos</p>
        ) : (
          <ul className="space-y-2">
            {categoryValue.map((c) => (
              <li key={c.categoria} className="flex items-center justify-between text-xs">
                <span className="flex-1 text-marino truncate">{c.categoria}</span>
                <span className="text-marino font-semibold ml-2">{formatCurrency(c.valor)}</span>
              </li>
            ))}
          </ul>
        )}
      </ReportCard>

      {/* Vencimientos por mes */}
      <ReportCard
        icon={<CalendarClock size={18} strokeWidth={2} />}
        title="Vencimientos por mes"
        subtitle="Próximos 12 meses"
      >
        {expirationsByMonth.length === 0 ? (
          <p className="text-xs text-marino/50 text-center py-4">Sin vencimientos próximos</p>
        ) : (
          <ul className="space-y-3">
            {expirationsByMonth.map((m) => (
              <li key={m.mes}>
                <p className="text-xs font-semibold text-marino mb-1">{m.mes} ({m.productos.length})</p>
                <ul className="space-y-1 pl-3">
                  {m.productos.slice(0, 5).map((p) => (
                    <li key={p.ID} className="text-[11px] text-marino/70 truncate">• {p.Nombre}</li>
                  ))}
                  {m.productos.length > 5 && (
                    <li className="text-[11px] text-marino/50">+ {m.productos.length - 5} más</li>
                  )}
                </ul>
              </li>
            ))}
          </ul>
        )}
      </ReportCard>
    </section>
  );
}