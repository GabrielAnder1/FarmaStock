/**
 * ============================================================
 * PÁGINA NUEVO PRODUCTO - FarmaStock
 * ============================================================
 */
import ProductForm from "@/components/ProductForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Nuevo producto | FarmaStock",
};

export default function NuevoProductoPage() {
  return (
    <section aria-label="Crear producto">
      <div className="mb-4 flex items-center gap-2">
        <Link href="/inventario" className="text-marino/60 hover:text-marino text-sm flex items-center gap-1" aria-label="Volver al inventario">
          <ArrowLeft size={14} strokeWidth={2.5} aria-hidden="true" />
          <span>Volver</span>
        </Link>
        <h2 className="text-lg font-bold text-marino">Nuevo producto</h2>
      </div>

      <div className="card">
        <ProductForm />
      </div>
    </section>
  );
}