"use client";

/**
 * ============================================================
 * INVENTORY FILTERS - FarmaStock
 * ============================================================
 * Filtros RETRÁCTILES en todos los dispositivos (toggle siempre
 * visible, panel animado con grid-rows). Incluye paginación.
 */
import { useState, useMemo, useEffect } from "react";
import type { Product } from "@/types/product";
import { daysUntilExpiry } from "@/types/product";
import ProductCard from "@/components/ProductCard";
import Pagination from "@/components/Pagination";
import { Search, SlidersHorizontal, X, ArrowUpDown } from "lucide-react";

const ITEMS_PER_PAGE = 20;

interface InventoryFiltersProps {
  products: Product[];
  initialFilters?: { filter?: "expired" | "expiring" | "lowstock" };
}

type SortKey = "name-az" | "name-za" | "stock-asc" | "stock-desc" | "expiry-asc" | "expiry-desc";

export default function InventoryFilters({ products, initialFilters }: InventoryFiltersProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [lowStock, setLowStock] = useState(false);
  const [expiringSoon, setExpiringSoon] = useState(false);
  const [expired, setExpired] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [sort, setSort] = useState<SortKey>("name-az");
  const [currentPage, setCurrentPage] = useState(1);

  // Resetear página cuando cambian filtros
  useEffect(() => {
    setCurrentPage(1);
  }, [query, category, lowStock, expiringSoon, expired, sort]);

  // Aplicar filtros desde URL (alertas del dashboard)
  useEffect(() => {
    if (initialFilters?.filter === "expired") { setExpired(true); setShowFilters(true); }
    if (initialFilters?.filter === "expiring") { setExpiringSoon(true); setShowFilters(true); }
    if (initialFilters?.filter === "lowstock") { setLowStock(true); setShowFilters(true); }
  }, [initialFilters]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => { if (p.Categoria) set.add(p.Categoria); });
    return Array.from(set).sort();
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    let result = products.filter((p) => {
      if (q) {
        const matches = [p.Nombre, p.Lote, p.Categoria, p.Laboratorio, p.Ubicacion, p.Codigo]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(q));
        if (!matches) return false;
      }
      if (category && p.Categoria !== category) return false;
      if (lowStock && Number(p.Stock) > 20) return false;
      const days = daysUntilExpiry(p.Vencimiento);
      if (expiringSoon && !(days >= 0 && days <= 90)) return false;
      if (expired && days >= 0) return false;
      return true;
    });

    result = [...result].sort((a, b) => {
      switch (sort) {
        case "name-az": return (a.Nombre || "").localeCompare(b.Nombre || "");
        case "name-za": return (b.Nombre || "").localeCompare(a.Nombre || "");
        case "stock-asc": return (Number(a.Stock) || 0) - (Number(b.Stock) || 0);
        case "stock-desc": return (Number(b.Stock) || 0) - (Number(a.Stock) || 0);
        case "expiry-asc": return daysUntilExpiry(a.Vencimiento) - daysUntilExpiry(b.Vencimiento);
        case "expiry-desc": return daysUntilExpiry(b.Vencimiento) - daysUntilExpiry(a.Vencimiento);
        default: return 0;
      }
    });
    return result;
  }, [products, query, category, lowStock, expiringSoon, expired, sort]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
  const hasActiveFilters = query || category || lowStock || expiringSoon || expired;

  const clearAll = () => {
    setQuery(""); setCategory(""); setLowStock(false); setExpiringSoon(false); setExpired(false);
    setSort("name-az"); setCurrentPage(1);
  };

  return (
    <div>
      {/* Búsqueda */}
      <div className="relative mb-3">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-marino/40" aria-hidden="true" />
        <input
          type="text" value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por nombre, código, lote, categoría…"
          className="input-field pl-9 pr-9" aria-label="Buscar productos"
        />
        {query && (
          <button type="button" onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-marino/40 hover:text-marino" aria-label="Limpiar búsqueda">
            <X size={16} strokeWidth={2.5} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Fila de controles */}
      <div className="flex items-center justify-between gap-2 mb-3">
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

        {/* Ordenamiento */}
        <div className="flex items-center gap-1.5 ml-auto md:ml-0">
          <ArrowUpDown size={14} strokeWidth={2.5} className="text-marino/40" aria-hidden="true" />
          <select
            value={sort} onChange={(e) => setSort(e.target.value as SortKey)}
            className="text-xs font-medium text-marino bg-transparent border-none focus:outline-none cursor-pointer"
            aria-label="Ordenar por"
          >
            <option value="name-az">Nombre A-Z</option>
            <option value="name-za">Nombre Z-A</option>
            <option value="stock-asc">Stock ↑</option>
            <option value="stock-desc">Stock ↓</option>
            <option value="expiry-asc">Vence pronto</option>
            <option value="expiry-desc">Vence tarde</option>
          </select>
        </div>

        {hasActiveFilters && (
          <button type="button" onClick={clearAll} className="text-xs text-marino/60 hover:text-marino underline">
            Limpiar
          </button>
        )}
      </div>

      {/* Panel RETRÁCTIL animado (todos los dispositivos) */}
      <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${showFilters ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden min-h-0">
          <div className="card space-y-3 mb-4">
            <div>
              <label htmlFor="filter-category" className="block text-xs font-medium text-marino/70 mb-1">Categoría</label>
              <select id="filter-category" value={category} onChange={(e) => setCategory(e.target.value)} className="input-field">
                <option value="">Todas</option>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <Toggle label="Stock bajo (≤20)" checked={lowStock} onChange={setLowStock} />
              <Toggle label="Por vencer (≤90 días)" checked={expiringSoon} onChange={setExpiringSoon} />
              <Toggle label="Vencidos" checked={expired} onChange={setExpired} />
            </div>
          </div>
        </div>
      </div>

      {/* Contador */}
      {hasActiveFilters && (
        <p className="text-xs text-marino/60 mb-3">{filtered.length} de {products.length} productos</p>
      )}

      {/* Grid responsivo de cards */}
      {paginated.length === 0 ? (
        <p className="text-center text-marino/50 text-sm py-8">
          {hasActiveFilters ? "No hay productos que coincidan con los filtros." : "No hay productos registrados."}
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {paginated.map((product) => <ProductCard key={product.ID} product={product} />)}
        </div>
      )}

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  const id = `toggle-${label.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <label htmlFor={id} className="flex items-center gap-2 cursor-pointer select-none">
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="w-4 h-4 rounded border-marino/30 text-ambar focus:ring-ambar" />
      <span className="text-xs text-marino">{label}</span>
    </label>
  );
}