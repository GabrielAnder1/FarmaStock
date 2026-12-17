/**
 * ============================================================
 * PÁGINA MOVIMIENTOS - FarmaStock
 * ============================================================
 * Lista el historial de entradas/salidas/ajustes con iconos lucide.
 */
import { getMovements, getAllProducts } from "@/lib/gas";
import type { Movement, Product } from "@/types/product";
import { formatDate } from "@/types/product";
import Link from "next/link";
import { Plus, ArrowUp, ArrowDown, RefreshCw } from "lucide-react";

export const instant = false;

export const metadata = {
  title: "Movimientos | FarmaStock",
};

export default async function MovimientosPage() {
  let movements: Movement[] = [];
  let productMap = new Map<number, string>();
  let error: string | null = null;
  let productsError: string | null = null;

  try {
    const [movResult, prodResult] = await Promise.all([
      getMovements(),
      getAllProducts(),
    ]);
    
    if (movResult.success && movResult.data) {
      movements = movResult.data;
    } else {
      error = movResult.error || "No se pudieron cargar los movimientos";
    }
    
    if (prodResult.success && prodResult.data) {
      prodResult.data.forEach((p: Product) =>
        productMap.set(Number(p.ID), p.Nombre)
      );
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
          <span className="text-xs font-medium text-marino/60">
            {movements.length} registros
          </span>
        </div>
        <Link
          href="/movimientos/nuevo"
          className="btn-primary text-sm py-2 px-4 flex items-center gap-2"
          aria-label="Registrar nuevo movimiento"
        >
          <Plus size={16} strokeWidth={2.5} aria-hidden="true" />
          <span>Nuevo</span>
        </Link>
      </div>

      {error && (
        <div role="alert" className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg mb-4">
          {error}
        </div>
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

      <div className="space-y-2">
        {movements.map((mov) => {
          const productName = productMap.get(Number(mov.ProductoID));
          const isEntrada = mov.Tipo === "entrada";
          const isSalida = mov.Tipo === "salida";
          
          return (
            <article
              key={mov.ID}
              className="card flex items-center gap-3"
              aria-label={`Movimiento ${mov.Tipo} de ${productName || `Producto #${mov.ProductoID}`}`}
            >
              {/* Icono de tipo con fondo */}
              <span
                className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                  isEntrada
                    ? "bg-green-100 text-green-700"
                    : isSalida
                    ? "bg-red-100 text-red-700"
                    : "bg-ambar/20 text-ambar"
                }`}
                aria-hidden="true"
              >
                {isEntrada ? (
                  <ArrowUp size={20} strokeWidth={2.5} />
                ) : isSalida ? (
                  <ArrowDown size={20} strokeWidth={2.5} />
                ) : (
                  <RefreshCw size={18} strokeWidth={2.5} />
                )}
              </span>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-marino truncate">
                  {productName || `Producto #${mov.ProductoID}`}
                </p>
                <p className="text-[11px] text-marino/50">
                  {formatDate(mov.Fecha)} · {mov.Usuario}
                </p>
                {mov.Nota && (
                  <p className="text-[11px] text-marino/40 truncate">{mov.Nota}</p>
                )}
              </div>

              <div className="text-right shrink-0">
                <p
                  className={`text-lg font-bold leading-none ${
                    isEntrada
                      ? "text-green-700"
                      : isSalida
                      ? "text-red-700"
                      : "text-ambar"
                  }`}
                >
                  {isEntrada ? "+" : isSalida ? "−" : ""}
                  {mov.Cantidad}
                </p>
                <p className="text-[10px] uppercase text-marino/40">{mov.Tipo}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}