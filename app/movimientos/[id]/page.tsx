/**
 * ============================================================
 * PÁGINA DETALLE DE MOVIMIENTO - FarmaStock
 * ============================================================
 * Responsive: resumen + ficha del producto lado a lado en lg+.
 */
import { getMovements, getAllProducts } from "@/lib/gas";
import type { Movement, Product } from "@/types/product";
import { formatDate, formatCurrency, daysUntilExpiry } from "@/types/product";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft, ArrowUp, ArrowDown, RefreshCw, CalendarClock,
  User, MapPin, Boxes, DollarSign, FlaskConical, Hash,
} from "lucide-react";

export const instant = false;

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  return { title: `Movimiento #${id} | FarmaStock` };
}

export default async function DetalleMovimientoPage({ params }: PageProps) {
  const { id } = await params;
  const numericId = Number(id);

  let movement: Movement | undefined;
  let product: Product | undefined;
  let error: string | null = null;

  try {
    const [movResult, prodResult] = await Promise.all([getMovements(), getAllProducts()]);
    if (movResult.success && movResult.data) movement = movResult.data.find((m) => Number(m.ID) === numericId);
    if (prodResult.success && prodResult.data && movement) {
      product = prodResult.data.find((p) => Number(p.ID) === Number(movement!.ProductoID));
    }
    if (!movement) error = "Movimiento no encontrado";
  } catch (e) {
    error = e instanceof Error ? e.message : "Error de conexión";
  }

  const tipoConfig = {
    entrada: { icon: ArrowUp, color: "text-green-700", bg: "bg-green-100", label: "Entrada" },
    salida: { icon: ArrowDown, color: "text-red-700", bg: "bg-red-100", label: "Salida" },
    ajuste: { icon: RefreshCw, color: "text-ambar", bg: "bg-ambar/20", label: "Ajuste" },
  } as const;

  const cfg = movement ? tipoConfig[movement.Tipo as keyof typeof tipoConfig] ?? tipoConfig.ajuste : null;

  return (
    <section aria-label="Detalle del movimiento">
      <div className="mb-4 flex items-center gap-2">
        <Link href="/movimientos" className="text-marino/60 hover:text-marino text-sm flex items-center gap-1" aria-label="Volver a movimientos">
          <ArrowLeft size={14} strokeWidth={2.5} aria-hidden="true" />
          <span>Volver</span>
        </Link>
        <h2 className="text-lg font-bold text-marino">Movimiento #{id}</h2>
      </div>

      {error && (
        <div role="alert" className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg mb-4">{error}</div>
      )}

      {movement && cfg && (
        /* 1 col móvil → 2 cols desktop (resumen | producto) */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Resumen del movimiento */}
          <div className="card">
            <div className="flex items-center gap-3 mb-3">
              <span className={`w-12 h-12 rounded-full flex items-center justify-center ${cfg.bg} ${cfg.color}`}>
                <cfg.icon size={24} strokeWidth={2.5} aria-hidden="true" />
              </span>
              <div>
                <p className={`text-2xl font-bold leading-none ${cfg.color}`}>
                  {movement.Tipo === "entrada" ? "+" : movement.Tipo === "salida" ? "−" : ""}
                  {movement.Cantidad}
                </p>
                <p className="text-xs uppercase text-marino/50 mt-1">{cfg.label}</p>
              </div>
            </div>
            <div className="space-y-2 border-t border-marino/10 pt-3">
              <DetailRow icon={CalendarClock} label="Fecha" value={formatDate(movement.Fecha)} />
              <DetailRow icon={User} label="Usuario" value={movement.Usuario || "—"} />
              {movement.Nota && <DetailRow icon={Boxes} label="Nota" value={movement.Nota} />}
            </div>
          </div>

          {/* Producto asociado */}
          {product ? (
            <div className="card">
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className="text-sm font-bold text-marino leading-tight">{product.Nombre}</h3>
                {product.TipoReceta === "Con receta" && (
                  <span className="shrink-0 text-[10px] font-bold uppercase bg-marino text-lino px-2 py-0.5 rounded">Rx</span>
                )}
              </div>
              <p className="text-xs text-marino/60 mb-3">{product.Categoria} · {product.Laboratorio}</p>

              {product.Codigo && (
                <div className="flex items-center gap-2 bg-marino/5 rounded-lg p-2 mb-3">
                  <Hash size={14} className="text-marino/60" aria-hidden="true" />
                  <span className="text-xs font-mono font-semibold text-marino">{product.Codigo}</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="bg-marino/5 rounded-lg p-3">
                  <p className="text-[10px] uppercase text-marino/50 mb-1 flex items-center gap-1"><Boxes size={12} aria-hidden="true" /> Stock actual</p>
                  <p className="text-xl font-bold text-marino">{product.Stock}</p>
                </div>
                <div className="bg-marino/5 rounded-lg p-3">
                  <p className="text-[10px] uppercase text-marino/50 mb-1 flex items-center gap-1"><DollarSign size={12} aria-hidden="true" /> Precio</p>
                  <p className="text-xl font-bold text-marino">{formatCurrency(product.Precio)}</p>
                </div>
              </div>

              <div className="space-y-2 border-t border-marino/10 pt-3">
                <DetailRow icon={FlaskConical} label="Lote" value={product.Lote || "—"} />
                <DetailRow icon={MapPin} label="Ubicación" value={product.Ubicacion || "—"} />
                <DetailRow icon={CalendarClock} label="Vencimiento" value={daysUntilExpiry(product.Vencimiento) < 0 ? "Vencido" : formatDate(product.Vencimiento)} />
              </div>

              <Link href={`/inventario/${product.ID}`} className="mt-3 block text-center text-xs font-semibold text-ambar hover:underline">
                Ver / editar producto →
              </Link>
            </div>
          ) : (
            <div className="card">
              <p className="text-sm text-marino/60 text-center">⚠ El producto asociado a este movimiento ya no existe en el inventario.</p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function DetailRow({ icon: Icon, label, value }: { icon: React.ComponentType<{ size?: number; className?: string; "aria-hidden"?: boolean }>; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="text-marino/50 flex items-center gap-1.5"><Icon size={14} aria-hidden="true" />{label}</span>
      <span className="font-medium text-marino text-right truncate max-w-[60%]">{value}</span>
    </div>
  );
}