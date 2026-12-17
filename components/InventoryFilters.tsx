"use client";

/**
 * ============================================================
 * INVENTORY FILTERS - FarmaStock
 * ============================================================
 * Filtros en cliente (sin refetch) + renderizado de la lista.
 * Combina: búsqueda por texto + categoría + stock bajo + vencimiento.
 * Usa useMemo para no recalcular en cada render.
 */
import { useState, useMemo } from "react";
import type { Product } from "@/types/product";
import { daysUntilExpiry } from "@/types/product";
import ProductCard from "@/components/ProductCard";
import { Search, SlidersHorizontal, X } from "lucide-react";

interface InventoryFiltersProps {
  products: Product[];
}

export default function InventoryFilters({ products }: InventoryFiltersProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [lowStock, setLowStock] = useState(false);
  const [expiringSoon, setExpiringSoon] = useState(false);
  const [expired, setExpired] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const categories = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.Categoria) set.add(p.Categoria);
    });
    return Array.from(set).sort();
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return products.filter((p) => {
      if (q) {
        const matches = [p.Nombre, p.Lote, p.Categoria, p.Laboratorio, p.Ubicacion]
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
  }, [products, query, category, lowStock, expiringSoon, expired]);

  const hasActiveFilters = query || category || lowStock || expiringSoon || expired;

  const clearAll = () => {
    setQuery("");
    setCategory("");
    setLowStock(false);
    setExpiringSoon(false);
    setExpired(false);
  };

  return (
    <div>
      {/* Barra de búsqueda */}
      <div className="relative mb-3">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-marino/40"
          aria-hidden="true"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por nombre, lote, categoría…"
          className="input-field pl-9 pr-9"
          aria-label="Buscar productos"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-marino/40 hover:text-marino"
            aria-label="Limpiar búsqueda"
          >
            <X size={16} strokeWidth={2.5} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Toggle de filtros avanzados */}
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={() => setShowFilters((v) => !v)}
          className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${
            hasActiveFilters ? "text-ambar" : "text-marino/60 hover:text-marino"
          }`}
          aria-expanded={showFilters}
        >
          <SlidersHorizontal size={14} strokeWidth={2.5} aria-hidden="true" />
          <span>Filtros</span>
          {hasActiveFilters && <span className="w-1.5 h-1.5 rounded-full bg-ambar" />}
        </button>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="text-xs text-marino/60 hover:text-marino underline"
          >
            Limpiar
          </button>
        )}
      </div>

      {/* Panel de filtros (colapsable) */}
      {showFilters && (
        <div className="card space-y-3 mb-4">
          <div>
            <label htmlFor="filter-category" className="block text-xs font-medium text-marino/70 mb-1">
              Categoría
            </label>
            <select
              id="filter-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input-field"
            >
              <option value="">Todas</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Toggle label="Stock bajo (≤20)" checked={lowStock} onChange={setLowStock} />
            <Toggle label="Por vencer (≤90 días)" checked={expiringSoon} onChange={setExpiringSoon} />
            <Toggle label="Vencidos" checked={expired} onChange={setExpired} />
          </div>
        </div>
      )}

      {/* Contador de resultados */}
      {hasActiveFilters && (
        <p className="text-xs text-marino/60 mb-3">
          {filtered.length} de {products.length} productos
        </p>
      )}

      {/* Lista filtrada */}
      {filtered.length === 0 ? (
        <p className="text-center text-marino/50 text-sm py-8">
          {hasActiveFilters ? "No hay productos que coincidan con los filtros." : "No hay productos registrados."}
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.map((product) => (
            <ProductCard key={product.ID} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  const id = `toggle-${label.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <label htmlFor={id} className="flex items-center gap-2 cursor-pointer select-none">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 rounded border-marino/30 text-ambar focus:ring-ambar"
      />
      <span className="text-xs text-marino">{label}</span>
    </label>
  );
}