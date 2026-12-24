"use client";

/**
 * ============================================================
 * MOVEMENT FILTERS - FarmaStock
 * ============================================================
 * Filtros RETRÁCTILES en todos los dispositivos (toggle siempre
 * visible, panel animado con grid-rows). Incluye paginación.
 */
import { useState, useMemo, useEffect } from "react";
import type { Movement, Product } from "@/types/product";
import MovementCard from "@/components/MovementCard";
import Pagination from "@/components/Pagination";
import { SlidersHorizontal, X } from "lucide-react";

const ITEMS_PER_PAGE = 20;

interface MovementFiltersProps {
  movements: Movement[];
  products: Product[];
  productMap: Map<number, string>;
  initialFilters?: {
    productId?: string;
    type?: "entrada" | "salida" | "ajuste";
  };
}

export default function MovementFilters({ movements, products, productMap, initialFilters }: MovementFiltersProps) {
  const [productId, setProductId] = useState("");
  const [type, setType] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // Resetear página cuando cambian filtros
  useEffect(() => {
    setCurrentPage(1);
  }, [productId, type, dateFrom, dateTo]);

  // Aplicar filtros iniciales (desde URL)
  useEffect(() => {
    if (initialFilters?.productId) { setProductId(initialFilters.productId); setShowFilters(true); }
    if (initialFilters?.type) { setType(initialFilters.type); setShowFilters(true); }
  }, [initialFilters]);

  const filtered = useMemo(() => {
    return movements.filter((m) => {
      if (productId && String(m.ProductoID) !== productId) return false;
      if (type && m.Tipo !== type) return false;
      if (dateFrom) {
        const from = new Date(dateFrom).getTime();
        if (new Date(m.Fecha).getTime() < from) return false;
      }
      if (dateTo) {
        const to = new Date(dateTo).getTime();
        const toEnd = to + 24 * 60 * 60 * 1000 - 1;
        if (new Date(m.Fecha).getTime() > toEnd) return false;
      }
      return true;
    });
  }, [movements, productId, type, dateFrom, dateTo]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
  const hasActiveFilters = productId || type || dateFrom || dateTo;

  const clearAll = () => {
    setProductId(""); setType(""); setDateFrom(""); setDateTo(""); setCurrentPage(1);
  };

  return (
    <div>
      {/* Fila de controles */}
      <div className="flex items-center justify-between mb-3">
        {/* Toggle Filtros: VISIBLE EN TODOS los dispositivos */}
        <button
          type="button" onClick={() => setShowFilters((v) => !v)}
          className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${hasActiveFilters ? "text-ambar" : "text-marino/60 hover:text-marino"}`}
          aria-expanded={showFilters}
        >
          <SlidersHorizontal size={14} strokeWidth={2.5} aria-hidden="true" />
          <span>Filtros</span>
          {hasActiveFilters && <span className="w-1.5 h-1.5 rounded-full bg-ambar" />}
        </button>

        {hasActiveFilters && (
          <button type="button" onClick={clearAll} className="text-xs text-marino/60 hover:text-marino underline flex items-center gap-1">
            <X size={12} strokeWidth={2.5} aria-hidden="true" />
            Limpiar
          </button>
        )}
      </div>

      {/* Panel RETRÁCTIL animado (todos los dispositivos) */}
      <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${showFilters ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden min-h-0">
          <div className="card space-y-3 mb-4">
            <div>
              <label htmlFor="filter-product" className="block text-xs font-medium text-marino/70 mb-1">Producto</label>
              <select id="filter-product" value={productId} onChange={(e) => setProductId(e.target.value)} className="input-field">
                <option value="">Todos</option>
                {products.map((p) => <option key={p.ID} value={p.ID}>{p.Nombre}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="filter-type" className="block text-xs font-medium text-marino/70 mb-1">Tipo</label>
              <select id="filter-type" value={type} onChange={(e) => setType(e.target.value)} className="input-field">
                <option value="">Todos</option>
                <option value="entrada">Entrada</option>
                <option value="salida">Salida</option>
                <option value="ajuste">Ajuste</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="filter-date-from" className="block text-xs font-medium text-marino/70 mb-1">Desde</label>
                <input id="filter-date-from" type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="input-field" />
              </div>
              <div>
                <label htmlFor="filter-date-to" className="block text-xs font-medium text-marino/70 mb-1">Hasta</label>
                <input id="filter-date-to" type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="input-field" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contador */}
      {hasActiveFilters && (
        <p className="text-xs text-marino/60 mb-3">{filtered.length} de {movements.length} movimientos</p>
      )}

      {/* Lista */}
      {paginated.length === 0 ? (
        <p className="text-center text-marino/50 text-sm py-8">
          {hasActiveFilters ? "No hay movimientos que coincidan con los filtros." : "No hay movimientos registrados."}
        </p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          {paginated.map((mov) => (
            <MovementCard key={mov.ID} movement={mov} productName={productMap.get(Number(mov.ProductoID))} />
          ))}
        </div>
      )}

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
    </div>
  );
}