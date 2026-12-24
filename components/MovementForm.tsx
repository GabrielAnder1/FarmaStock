"use client";

/**
 * ============================================================
 * MOVEMENT FORM - FarmaStock
 * ============================================================
 * Modo simple: 1 producto → 1 movimiento.
 * Modo masivo: N productos → N movimientos independientes.
 * El éxito se muestra como TOAST emergente (no inline).
 * El error se mantiene inline (requiere corrección del usuario).
 */
import { useState, useTransition, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/types/product";
import type { User } from "@/types/user";
import { createMovementAction, createMovementsBatchAction } from "@/app/actions/movement";
import UserSelector from "./UserSelector";
import Toast, { type ToastData } from "./Toast";
import { ArrowUp, ArrowDown, RefreshCw, Plus, Trash2, Package } from "lucide-react";

interface MovementFormProps {
  products: Product[];
  users: User[];
}

const TIPOS: { value: "entrada" | "salida" | "ajuste"; label: string; hint: string; icon: typeof ArrowUp }[] = [
  { value: "entrada", label: "Entrada", hint: "Suma al stock", icon: ArrowUp },
  { value: "salida", label: "Salida", hint: "Resta del stock (dispensación)", icon: ArrowDown },
  { value: "ajuste", label: "Ajuste", hint: "Fija el stock a un valor exacto", icon: RefreshCw },
];

interface MovementRow {
  id: string;
  productoId: string;
  tipo: "entrada" | "salida" | "ajuste";
  cantidad: string;
  nota: string;
}

export default function MovementForm({ products, users }: MovementFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastData | null>(null);
  const [isBatch, setIsBatch] = useState(false);
  const [rows, setRows] = useState<MovementRow[]>([]);
  const [usuarioId, setUsuarioId] = useState<string>("");

  // Cargar usuario activo desde localStorage
  useEffect(() => {
    const saved = localStorage.getItem("farmastock_active_user");
    if (saved) setUsuarioId(saved);
  }, []);

  const activeUser = users.find((u) => String(u.ID) === usuarioId);

  // Modo simple (estado local)
  const [simpleProductoId, setSimpleProductoId] = useState<string>("");
  const [simpleTipo, setSimpleTipo] = useState<"entrada" | "salida" | "ajuste">("salida");
  const simpleSelected = products.find((p) => String(p.ID) === simpleProductoId);

  // Helpers de filas masivas
  const addRow = () =>
    setRows((prev) => [
      ...prev,
      { id: crypto.randomUUID(), productoId: "", tipo: "salida", cantidad: "", nota: "" },
    ]);
  const updateRow = (id: string, field: keyof MovementRow, value: string) =>
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  const removeRow = (id: string) => setRows((prev) => prev.filter((r) => r.id !== id));

  // Submit modo simple (redirige → no necesita toast)
  const submitSimple = (formData: FormData) => {
    setError(null);
    startTransition(async () => {
      try {
        const result = await createMovementAction(formData);
        if (result.success) router.push("/movimientos");
      } catch (e) {
        setError(e instanceof Error ? e.message : "Error al registrar");
      }
    });
  };

  // Submit modo masivo (muestra toast de éxito, luego redirige)
  const submitBatch = () => {
    setError(null);
    const validRows = rows.filter((r) => r.productoId && r.cantidad);
    if (validRows.length === 0) {
      setError("Agrega al menos un producto con cantidad");
      return;
    }

    startTransition(async () => {
      try {
        const result = await createMovementsBatchAction(validRows, usuarioId);
        if (result.success) {
          const failMsg = result.failed > 0 ? `, ${result.failed} fallaron` : "";
          setToast({
            message: `${result.updated} movimiento(s) registrado(s)${failMsg}`,
            type: result.failed > 0 ? "error" : "success",
          });
          setRows([]);
          setTimeout(() => router.push("/movimientos"), 1400);
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : "Error al registrar");
      }
    });
  };

  return (
    <div className="space-y-4">
      {/* Toast global del formulario */}
      <Toast toast={toast} onDismiss={() => setToast(null)} />

      {/* Toggle modo simple/masivo */}
      <div className="flex items-center gap-2 p-3 bg-marino/5 rounded-lg">
        <button
          type="button"
          onClick={() => setIsBatch(false)}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
            !isBatch ? "bg-marino text-lino" : "bg-lino text-marino/60"
          }`}
        >
          <Package size={14} className="inline mr-1" strokeWidth={2.5} aria-hidden="true" />
          Individual
        </button>
        <button
          type="button"
          onClick={() => setIsBatch(true)}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
            isBatch ? "bg-marino text-lino" : "bg-lino text-marino/60"
          }`}
        >
          <Plus size={14} className="inline mr-1" strokeWidth={2.5} aria-hidden="true" />
          Múltiples
        </button>
      </div>

      {/* Usuario */}
      <div>
        <label className="block text-xs font-medium text-marino/70 mb-1">Usuario <span className="text-ambar">*</span></label>
        <UserSelector users={users} compact />
        <input type="hidden" name="Usuario" value={activeUser?.Nombre || ""} />
        {!activeUser && <p className="text-[11px] text-ambar mt-1">⚠ No hay usuario activo. Selecciona uno en /perfil.</p>}
      </div>

      {/* MODO SIMPLE */}
      {!isBatch && (
        <form action={submitSimple} className="space-y-4" aria-label="Registrar movimiento individual">
          <input type="hidden" name="Tipo" value={simpleTipo} />

          <div>
            <label htmlFor="ProductoID" className="block text-xs font-medium text-marino/70 mb-1">
              Producto <span className="text-ambar">*</span>
            </label>
            <select id="ProductoID" name="ProductoID" className="input-field" value={simpleProductoId} onChange={(e) => setSimpleProductoId(e.target.value)} required>
              <option value="">Seleccionar producto…</option>
              {products.map((p) => (
                <option key={p.ID} value={p.ID}>{p.Nombre} (stock: {p.Stock})</option>
              ))}
            </select>
            {simpleSelected && (
              <p className="text-[11px] text-marino/50 mt-1">Stock actual: <span className="font-semibold text-marino">{simpleSelected.Stock}</span></p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-marino/70 mb-2">Tipo</label>
            <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Tipo de movimiento">
              {TIPOS.map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.value}
                    type="button"
                    role="radio"
                    aria-checked={simpleTipo === t.value}
                    onClick={() => setSimpleTipo(t.value)}
                    className={`rounded-lg py-2 px-1 text-xs font-semibold border transition-all flex items-center justify-center gap-1.5 ${
                      simpleTipo === t.value ? "bg-marino text-lino border-marino" : "bg-lino text-marino/60 border-marino/20"
                    }`}
                  >
                    <Icon size={14} strokeWidth={2.5} aria-hidden="true" />
                    {t.label}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-marino/50 mt-1">{TIPOS.find((t) => t.value === simpleTipo)?.hint}</p>
          </div>

          <div>
            <label htmlFor="Cantidad" className="block text-xs font-medium text-marino/70 mb-1">
              {simpleTipo === "ajuste" ? "Nuevo stock total" : "Cantidad"} <span className="text-ambar">*</span>
            </label>
            <input id="Cantidad" name="Cantidad" type="number" min="0" className="input-field" placeholder="0" required />
          </div>

          <div>
            <label htmlFor="Nota" className="block text-xs font-medium text-marino/70 mb-1">Nota (opcional)</label>
            <textarea id="Nota" name="Nota" rows={2} className="input-field" placeholder="Motivo, receta, proveedor…" />
          </div>

          {error && <p role="alert" className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg">{error}</p>}

          <button type="submit" disabled={isPending || !simpleProductoId || !usuarioId} className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed">
            {isPending ? "Registrando…" : "Registrar movimiento"}
          </button>
        </form>
      )}

      {/* MODO MASIVO */}
      {isBatch && (
        <div className="space-y-3">
          {rows.length === 0 && (
            <div className="text-center py-8 text-marino/50 text-sm">
              <p>Agrega productos para registrar movimientos</p>
            </div>
          )}

          {rows.map((row, index) => {
            const selectedProduct = products.find((p) => String(p.ID) === row.productoId);
            return (
              <div key={row.id} className="card space-y-3 relative">
                <button
                  type="button"
                  onClick={() => removeRow(row.id)}
                  className="absolute top-2 right-2 text-marino/40 hover:text-red-600 transition-colors"
                  aria-label="Eliminar fila"
                >
                  <Trash2 size={16} strokeWidth={2.5} aria-hidden="true" />
                </button>

                <div className="flex items-center gap-2 mb-2">
                  <span className="w-6 h-6 rounded-full bg-marino/10 text-marino text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <p className="text-xs font-semibold text-marino">Producto {index + 1}</p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-marino/70 mb-1">Producto <span className="text-ambar">*</span></label>
                  <select value={row.productoId} onChange={(e) => updateRow(row.id, "productoId", e.target.value)} className="input-field" required>
                    <option value="">Seleccionar producto…</option>
                    {products.map((p) => (
                      <option key={p.ID} value={p.ID}>{p.Nombre} (stock: {p.Stock})</option>
                    ))}
                  </select>
                  {selectedProduct && (
                    <p className="text-[11px] text-marino/50 mt-1">Stock actual: <span className="font-semibold text-marino">{selectedProduct.Stock}</span></p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-marino/70 mb-2">Tipo</label>
                  <div className="grid grid-cols-3 gap-2">
                    {TIPOS.map((t) => {
                      const Icon = t.icon;
                      return (
                        <button
                          key={t.value}
                          type="button"
                          onClick={() => updateRow(row.id, "tipo", t.value)}
                          className={`rounded-lg py-2 px-1 text-xs font-semibold border transition-all flex items-center justify-center gap-1.5 ${
                            row.tipo === t.value ? "bg-marino text-lino border-marino" : "bg-lino text-marino/60 border-marino/20"
                          }`}
                        >
                          <Icon size={14} strokeWidth={2.5} aria-hidden="true" />
                          {t.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-marino/70 mb-1">
                    {row.tipo === "ajuste" ? "Nuevo stock total" : "Cantidad"} <span className="text-ambar">*</span>
                  </label>
                  <input
                    type="number" min="0" value={row.cantidad}
                    onChange={(e) => updateRow(row.id, "cantidad", e.target.value)}
                    className="input-field" placeholder="0" required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-marino/70 mb-1">Nota (opcional)</label>
                  <input type="text" value={row.nota} onChange={(e) => updateRow(row.id, "nota", e.target.value)} className="input-field" placeholder="Motivo, receta…" />
                </div>
              </div>
            );
          })}

          <button
            type="button"
            onClick={addRow}
            className="w-full py-3 px-4 rounded-lg border-2 border-dashed border-marino/20 text-marino/60 text-sm font-semibold hover:border-ambar hover:text-ambar transition-colors flex items-center justify-center gap-2"
          >
            <Plus size={16} strokeWidth={2.5} aria-hidden="true" />
            Agregar producto
          </button>

          {error && <p role="alert" className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg">{error}</p>}

          <button
            type="button"
            onClick={submitBatch}
            disabled={isPending || rows.length === 0 || !usuarioId}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? "Registrando…" : `Registrar ${rows.length} movimiento(s)`}
          </button>
        </div>
      )}
    </div>
  );
}