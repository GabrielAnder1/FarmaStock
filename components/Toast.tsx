"use client";

/**
 * ============================================================
 * TOAST - FarmaStock
 * ============================================================
 * Notificación emergente desde abajo. Auto-oculta tras ~2.6s.
 * Variantes: success (verde) | error (rojo).
 * Se anima con transition + estado (sin keyframes ni librerías).
 */
import { useEffect, useState } from "react";
import { CheckCircle2, AlertCircle, X } from "lucide-react";

export interface ToastData {
  message: string;
  type: "success" | "error";
}

interface ToastProps {
  toast: ToastData | null;
  onDismiss: () => void;
}

export default function Toast({ toast, onDismiss }: ToastProps) {
  // visible = en pantalla; leaving = animando salida
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!toast) return;
    // Reaparecer en cada nuevo mensaje
    setLeaving(false);
    setVisible(true);
    const hideTimer = setTimeout(() => setLeaving(true), 2600);
    const dismissTimer = setTimeout(() => onDismiss(), 3000);
    return () => {
      clearTimeout(hideTimer);
      clearTimeout(dismissTimer);
    };
  }, [toast, onDismiss]);

  if (!toast) return null;

  const isSuccess = toast.type === "success";

  return (
    // Wrapper fijo centrado abajo (pointer-events-none para no bloquear)
    <div className="fixed inset-x-0 bottom-0 z-[100] flex justify-center px-4 pb-5 pointer-events-none">
      <div
        role="status"
        aria-live="polite"
        className={`
          pointer-events-auto w-full max-w-md flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg
          border transition-all duration-300 ease-out
          ${isSuccess ? "bg-green-50 border-green-200 text-green-800" : "bg-red-50 border-red-200 text-red-800"}
          ${visible && !leaving ? "translate-y-0 opacity-100" : "translate-y-[200%] opacity-0"}
        `}
      >
        {isSuccess ? (
          <CheckCircle2 size={20} strokeWidth={2.5} className="shrink-0" aria-hidden="true" />
        ) : (
          <AlertCircle size={20} strokeWidth={2.5} className="shrink-0" aria-hidden="true" />
        )}
        <p className="text-sm font-semibold flex-1">{toast.message}</p>
        <button
          type="button"
          onClick={onDismiss}
          className="shrink-0 opacity-60 hover:opacity-100 transition-opacity"
          aria-label="Cerrar"
        >
          <X size={16} strokeWidth={2.5} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}