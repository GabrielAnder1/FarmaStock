"use client";

/**
 * ============================================================
 * MOVEMENT FORM - FarmaStock
 * ============================================================
 * Formulario de dispensación/entrada/ajuste.
 * Usa UserSelector para pre-rellenar el usuario activo.
 */
import { useState, useTransition, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/types/product";
import type { User } from "@/types/user";
import { createMovementAction } from "@/app/actions/movement";
import UserSelector from "./UserSelector";

interface MovementFormProps {
  products: Product[];
  users: User[];
}

const TIPOS: { value: "entrada" | "salida" | "ajuste"; label: string; hint: string }[] = [
  { value: "entrada", label: "Entrada", hint: "Suma al stock" },
  { value: "salida", label: "Salida", hint: "Resta del stock (dispensación)" },
  { value: "ajuste", label: "Ajuste", hint: "Fija el stock a un valor exacto" },
];

export default function MovementForm({ products, users }: MovementFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [tipo, setTipo] = useState<"entrada" | "salida" | "ajuste">("salida");
  const [productoId, setProductoId] = useState<string>("");
  const [usuarioId, setUsuarioId] = useState<string>("");

  const selected = products.find((p) => String(p.ID) === productoId);

  // Cargar usuario activo desde localStorage al montar
  useEffect(() => {
    const saved = localStorage.getItem("farmastock_active_user");
    if (saved) setUsuarioId(saved);
  }, []);

  const activeUser = users.find((u) => String(u.ID) === usuarioId);

  return (
    <form
      action={(formData) => {
        setError(null);
        startTransition(async () => {
          try {
            const result = await createMovementAction(formData);
            if (result.success) router.push("/movimientos");
          } catch (e) {
            setError(e instanceof Error ? e.message : "Error al registrar");
          }
        });
      }}
      className="space-y-4"
      aria-label="Registrar movimiento"
    >
      <input type="hidden" name="Tipo" value={tipo} />

      {/* Producto */}
      <div>
        <label htmlFor="ProductoID" className="block text-xs font-medium text-marino/70 mb-1">
          Producto <span className="text-ambar">*</span>
        </label>
        <select id="ProductoID" name="ProductoID" className="input-field" value={productoId} onChange={(e) => setProductoId(e.target.value)} required>
          <option value="">Seleccionar producto…</option>
          {products.map((p) => (
            <option key={p.ID} value={p.ID}>{p.Nombre} (stock: {p.Stock})</option>
          ))}
        </select>
        {selected && (
          <p className="text-[11px] text-marino/50 mt-1">
            Stock actual: <span className="font-semibold text-marino">{selected.Stock}</span>
          </p>
        )}
      </div>

      {/* Tipo */}
      <div>
        <label className="block text-xs font-medium text-marino/70 mb-2">Tipo</label>
        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Tipo de movimiento">
          {TIPOS.map((t) => (
            <button key={t.value} type="button" role="radio" aria-checked={tipo === t.value} onClick={() => setTipo(t.value)} className={`rounded-lg py-2 px-1 text-xs font-semibold border transition-all ${tipo === t.value ? "bg-marino text-lino border-marino" : "bg-lino text-marino/60 border-marino/20"}`}>
              {t.label}
            </button>
          ))}
        </div>
        <p className="text-[11px] text-marino/50 mt-1">{TIPOS.find((t) => t.value === tipo)?.hint}</p>
      </div>

      {/* Cantidad */}
      <div>
        <label htmlFor="Cantidad" className="block text-xs font-medium text-marino/70 mb-1">
          {tipo === "ajuste" ? "Nuevo stock total" : "Cantidad"} <span className="text-ambar">*</span>
        </label>
        <input id="Cantidad" name="Cantidad" type="number" min="0" className="input-field" placeholder="0" required />
      </div>

      {/* Usuario (selector compacto) */}
      <div>
        <label htmlFor="Usuario" className="block text-xs font-medium text-marino/70 mb-1">
          Usuario <span className="text-ambar">*</span>
        </label>
        <UserSelector users={users} compact />
        <input type="hidden" name="Usuario" value={activeUser?.Nombre || ""} />
        {!activeUser && (
          <p className="text-[11px] text-ambar mt-1">
            ⚠ No hay usuario activo. Selecciona uno en /perfil o aquí.
          </p>
        )}
      </div>

      {/* Nota */}
      <div>
        <label htmlFor="Nota" className="block text-xs font-medium text-marino/70 mb-1">Nota (opcional)</label>
        <textarea id="Nota" name="Nota" rows={2} className="input-field" placeholder="Motivo, receta, proveedor…" />
      </div>

      {error && (
        <p role="alert" className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg">{error}</p>
      )}

      <button type="submit" disabled={isPending || !productoId || !usuarioId} className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed">
        {isPending ? "Registrando…" : "Registrar movimiento"}
      </button>
    </form>
  );
}