/**
 * ============================================================
 * MOVEMENT CARD - FarmaStock
 * ============================================================
 * Card de un movimiento, clicable hacia su detalle.
 * Reutiliza la lógica visual de tipo (entrada/salida/ajuste).
 */
import Link from "next/link";
import type { Movement } from "@/types/product";
import { formatDate } from "@/types/product";
import { ArrowUp, ArrowDown, RefreshCw } from "lucide-react";

interface MovementCardProps {
  movement: Movement;
  productName?: string;
}

export default function MovementCard({ movement, productName }: MovementCardProps) {
  const isEntrada = movement.Tipo === "entrada";
  const isSalida = movement.Tipo === "salida";

  return (
    <Link
      href={`/movimientos/${movement.ID}`}
      className="card flex items-center gap-3"
      aria-label={`Ver detalle del movimiento de ${productName || `Producto #${movement.ProductoID}`}`}
    >
      {/* Icono de tipo */}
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

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-marino truncate">
          {productName || `Producto #${movement.ProductoID}`}
        </p>
        <p className="text-[11px] text-marino/50">
          {formatDate(movement.Fecha)} · {movement.Usuario}
        </p>
        {movement.Nota && (
          <p className="text-[11px] text-marino/40 truncate">{movement.Nota}</p>
        )}
      </div>

      {/* Cantidad */}
      <div className="text-right shrink-0">
        <p
          className={`text-lg font-bold leading-none ${
            isEntrada ? "text-green-700" : isSalida ? "text-red-700" : "text-ambar"
          }`}
        >
          {isEntrada ? "+" : isSalida ? "−" : ""}
          {movement.Cantidad}
        </p>
        <p className="text-[10px] uppercase text-marino/40">{movement.Tipo}</p>
      </div>
    </Link>
  );
}