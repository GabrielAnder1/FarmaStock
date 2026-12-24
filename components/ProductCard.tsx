/**
 * ============================================================
 * PRODUCT CARD - FarmaStock
 * ============================================================
 * Card compacta mobile-first con iconos lucide.
 * Ahora incluye UBICACIÓN (fila adicional).
 */
import Link from "next/link";
import type { Product } from "@/types/product";
import { formatCurrency, formatDate, daysUntilExpiry } from "@/types/product";
import { AlertTriangle, CalendarClock, MapPin } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const daysToExpiry = daysUntilExpiry(product.Vencimiento);
  const isExpiringSoon = daysToExpiry <= 90;
  const isExpired = daysToExpiry < 0;
  const isLowStock = product.Stock <= 20;

  return (
    <Link href={`/inventario/${product.ID}`} className="card block" aria-label={`Ver producto: ${product.Nombre}`}>
      {/* Fila 1: Nombre + badge Rx */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-semibold text-marino leading-tight text-sm">{product.Nombre}</h3>
        {product.TipoReceta === "Con receta" && (
          <span className="shrink-0 text-[10px] font-bold uppercase tracking-wide bg-marino text-lino px-2 py-0.5 rounded">Rx</span>
        )}
      </div>

      <p className="text-xs text-marino/60 mb-3">{product.Categoria} · {product.Laboratorio}</p>

      {/* Fila 2: Stock + Precio */}
      <div className="flex items-end justify-between gap-3 mb-3">
        <div>
          <p className="text-[10px] uppercase tracking-wide text-marino/50">Stock</p>
          <p className={`text-2xl font-bold leading-none ${isLowStock ? "text-ambar" : "text-marino"}`}>{product.Stock}</p>
          {isLowStock && (
            <p className="text-[10px] text-ambar font-medium mt-0.5 flex items-center gap-1">
              <AlertTriangle size={10} strokeWidth={2.5} aria-hidden="true" />
              Stock bajo
            </p>
          )}
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-wide text-marino/50">Precio</p>
          <p className="text-lg font-semibold text-marino leading-none">{formatCurrency(product.Precio)}</p>
        </div>
      </div>

      {/* Fila 3: Lote + Vencimiento */}
      <div className="flex items-center justify-between text-xs pt-2 border-t border-marino/10">
        <span className="text-marino/60">Lote: <span className="font-mono text-marino">{product.Lote}</span></span>
        <span className={`font-medium flex items-center gap-1 ${isExpired ? "text-red-600" : isExpiringSoon ? "text-ambar" : "text-marino/60"}`}>
          <CalendarClock size={12} strokeWidth={2} aria-hidden="true" />
          {isExpired ? "Vencido" : isExpiringSoon ? `${daysToExpiry}d` : formatDate(product.Vencimiento)}
        </span>
      </div>

      {/* Fila 4: UBICACIÓN (nueva) */}
      {product.Ubicacion && (
        <div className="flex items-center gap-1 text-[11px] text-marino/60 mt-2 pt-2 border-t border-marino/10">
          <MapPin size={12} strokeWidth={2} aria-hidden="true" />
          <span className="font-mono">{product.Ubicacion}</span>
        </div>
      )}
    </Link>
  );
}