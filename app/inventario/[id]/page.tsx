/**
 * ============================================================
 * PÁGINA DETALLE/EDICIÓN - FarmaStock
 * ============================================================
 * Server Component. Elimina producto vía deleteProductAction.
 */
import { getAllProducts } from "@/lib/gas";
import ProductForm from "@/components/ProductForm";
import { deleteProductAction } from "@/app/actions/product";
import Link from "next/link";
import type { Product } from "@/types/product";
import type { Metadata } from "next";
import { ArrowLeft, Hash, Trash2 } from "lucide-react";

export const instant = false;

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  return { title: `Editar #${id} | FarmaStock` };
}

export default async function EditarProductoPage({ params }: PageProps) {
  const { id } = await params;
  const numericId = Number(id);

  let product: Product | undefined;
  let error: string | null = null;

  try {
    const result = await getAllProducts();
    if (result.success && result.data) {
      product = result.data.find((p) => Number(p.ID) === numericId);
    }
    if (!product) error = "Producto no encontrado";
  } catch (e) {
    error = e instanceof Error ? e.message : "Error de conexión";
  }

  return (
    <section aria-label="Editar producto">
      <div className="mb-4 flex items-center gap-2">
        <Link href="/inventario" className="text-marino/60 hover:text-marino text-sm flex items-center gap-1" aria-label="Volver al inventario">
          <ArrowLeft size={14} strokeWidth={2.5} aria-hidden="true" />
          <span>Volver</span>
        </Link>
        <h2 className="text-lg font-bold text-marino truncate">{product?.Nombre || "Editar producto"}</h2>
      </div>

      {error && (
        <div role="alert" className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg mb-4">{error}</div>
      )}

      {product && (
        <>
          {product.Codigo && (
            <div className="card mb-4 flex items-center gap-3 bg-marino/5">
              <div className="w-9 h-9 rounded-lg bg-marino/10 flex items-center justify-center shrink-0">
                <Hash size={18} className="text-marino" strokeWidth={2} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wide text-marino/50">Código</p>
                <p className="text-lg font-bold font-mono text-marino leading-none">{product.Codigo}</p>
              </div>
            </div>
          )}

          <div className="card mb-4">
            <ProductForm product={product} />
          </div>

          <form action={deleteProductAction} className="card border-red-200" aria-label="Eliminar producto">
            <input type="hidden" name="ID" value={product.ID} />
            <p className="text-xs text-marino/60 mb-3">Esta acción es permanente. El producto se eliminará de la hoja de cálculo.</p>
            <button type="submit" className="w-full py-3 px-6 rounded-lg font-semibold text-sm bg-red-50 text-red-700 border border-red-200 active:scale-95 transition-transform flex items-center justify-center gap-2">
              <Trash2 size={16} strokeWidth={2.5} aria-hidden="true" />
              <span>Eliminar producto</span>
            </button>
          </form>
        </>
      )}
    </section>
  );
}