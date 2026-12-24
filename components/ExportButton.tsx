"use client";

/**
 * ============================================================
 * EXPORT BUTTON - FarmaStock
 * ============================================================
 * Descarga un CSV con los productos actuales (respeta filtros).
 * Generado 100% en cliente (sin llamada a GAS).
 */
import { productsToCSV } from "@/types/product";
import type { Product } from "@/types/product";
import { Download } from "lucide-react";

interface ExportButtonProps {
  products: Product[];
  label?: string;
}

export default function ExportButton({ products, label = "Exportar" }: ExportButtonProps) {
  const handleExport = () => {
    if (products.length === 0) return;

    const csv = productsToCSV(products);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `farmastock_${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <button
      type="button"
      onClick={handleExport}
      disabled={products.length === 0}
      className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-marino/70 bg-lino border border-marino/20 rounded-lg hover:bg-marino/5 hover:text-marino transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      aria-label="Exportar inventario a CSV"
      title="Descargar CSV con los productos actuales"
    >
      <Download size={14} strokeWidth={2.5} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}