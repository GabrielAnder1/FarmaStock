"use client";

/**
 * ============================================================
 * PRODUCT FORM - FarmaStock
 * ============================================================
 * Formulario reutilizable para crear/editar. Client Component
 * porque usa useState (para el submit con pending) y onSubmit.
 * Mobile-first: inputs apilados, tamaño táctil ≥ 44px.
 */
import { useState, useTransition } from "react";
import type { Product } from "@/types/product";
import { createProductAction, updateProductAction } from "@/app/actions/product";

interface ProductFormProps {
  /** Si viene un producto, el modo es edición. */
  product?: Product;
}

/** Convierte ISO de GAS a formato YYYY-MM-DD para <input type="date"> */
function toInputDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  return d.toISOString().split("T")[0];
}

export default function ProductForm({ product }: ProductFormProps) {
  const isEdit = Boolean(product);
  // useTransition: marca el submit como pending sin bloquear la UI
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const action = isEdit ? updateProductAction : createProductAction;

  return (
    <form
      action={(formData) => {
        setError(null);
        startTransition(async () => {
          try {
            await action(formData);
          } catch (e) {
            setError(e instanceof Error ? e.message : "Error al guardar");
          }
        });
      }}
      className="space-y-4"
      aria-label={isEdit ? "Editar producto" : "Crear producto"}
    >
      {/* ID oculto (necesario para update/delete) */}
      {isEdit && (
        <input type="hidden" name="ID" value={product!.ID} />
      )}

      {/* Nombre */}
      <Field label="Nombre" required>
        <input
          name="Nombre"
          className="input-field"
          defaultValue={product?.Nombre || ""}
          placeholder="Ej: Paracetamol 500 mg"
          required
        />
      </Field>

      {/* Categoría */}
      <Field label="Categoría">
        <input
          name="Categoria"
          className="input-field"
          defaultValue={product?.Categoria || ""}
          placeholder="Ej: Analgésico"
        />
      </Field>

      {/* Laboratorio */}
      <Field label="Laboratorio">
        <input
          name="Laboratorio"
          className="input-field"
          defaultValue={product?.Laboratorio || ""}
          placeholder="Ej: Genérico Salud"
        />
      </Field>

      {/* Lote + Vencimiento (2 columnas en sm+) */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Lote">
          <input
            name="Lote"
            className="input-field"
            defaultValue={product?.Lote || ""}
            placeholder="PAR500A24"
          />
        </Field>
        <Field label="Vencimiento">
          <input
            type="date"
            name="Vencimiento"
            className="input-field"
            defaultValue={toInputDate(product?.Vencimiento || "")}
          />
        </Field>
      </div>

      {/* Stock + Precio (2 columnas) */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Stock">
          <input
            type="number"
            name="Stock"
            min="0"
            className="input-field"
            defaultValue={product?.Stock ?? 0}
            required
          />
        </Field>
        <Field label="Precio">
          <input
            type="number"
            name="Precio"
            min="0"
            step="0.01"
            className="input-field"
            defaultValue={product?.Precio ?? 0}
          />
        </Field>
      </div>

      {/* Tipo de receta (select) */}
      <Field label="Tipo de receta">
        <select
          name="TipoReceta"
          className="input-field"
          defaultValue={product?.TipoReceta || "Sin receta"}
        >
          <option value="Sin receta">Sin receta</option>
          <option value="Con receta">Con receta</option>
        </select>
      </Field>

      {/* Ubicación */}
      <Field label="Ubicación">
        <input
          name="Ubicacion"
          className="input-field"
          defaultValue={product?.Ubicacion || ""}
          placeholder="Ej: A-01"
        />
      </Field>

      {/* Mensaje de error */}
      {error && (
        <p
          role="alert"
          className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg"
        >
          {error}
        </p>
      )}

      {/* Botón de acción */}
      <button
        type="submit"
        disabled={isPending}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending
          ? "Guardando…"
          : isEdit
          ? "Guardar cambios"
          : "Crear producto"}
      </button>
    </form>
  );
}

/**
 * Campo con label accesible (asociado por htmlFor/id).
 */
function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-medium text-marino/70 mb-1"
      >
        {label} {required && <span className="text-ambar">*</span>}
      </label>
      {children}
    </div>
  );
}