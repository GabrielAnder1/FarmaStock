"use client";

/**
 * ============================================================
 * UNDO TOAST - FarmaStock
 * ============================================================
 * Toast con botón "Deshacer" que aparece tras una eliminación.
 * Si no se hace clic en 5s, se confirma la acción.
 */
import { useEffect, useState } from "react";
import { RotateCcw, X } from "lucide-react";

interface UndoToastProps {
  message: string;
  onUndo: () => void;
  onConfirm: () => void;
}

export default function UndoToast({ message, onUndo, onConfirm }: UndoToastProps) {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [timeLeft, setTimeLeft] = useState(5);

  useEffect(() => {
    setVisible(true);
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer);
          setLeaving(true);
          setTimeout(onConfirm, 300);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [onConfirm]);

  const handleUndo = () => {
    setLeaving(true);
    onUndo();
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-[100] flex justify-center px-4 pb-5 pointer-events-none">
      <div
        role="status"
        aria-live="polite"
        className={`
          pointer-events-auto w-full max-w-md flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg
          border border-amber/30 bg-amber/10 text-marino
          transition-all duration-300 ease-out
          ${visible && !leaving ? "translate-y-0 opacity-100" : "translate-y-[200%] opacity-0"}
        `}
      >
        <p className="text-sm font-semibold flex-1">{message}</p>
        <button
          type="button"
          onClick={handleUndo}
          className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-ambar bg-marino/10 rounded-lg hover:bg-marino/20 transition-colors"
        >
          <RotateCcw size={12} strokeWidth={2.5} aria-hidden="true" />
          Deshacer ({timeLeft}s)
        </button>
        <button
          type="button"
          onClick={() => {
            setLeaving(true);
            onConfirm();
          }}
          className="shrink-0 opacity-60 hover:opacity-100 transition-opacity"
          aria-label="Cerrar"
        >
          <X size={16} strokeWidth={2.5} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}