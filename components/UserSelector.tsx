"use client";

/**
 * ============================================================
 * USER SELECTOR - FarmaStock
 * ============================================================
 * Selector de usuario activo. Guarda en localStorage para
 * persistir entre sesiones. Usado en /perfil y /movimientos/nuevo.
 */
import { useState, useEffect } from "react";
import type { User } from "@/types/user";
import { Check } from "lucide-react";

interface UserSelectorProps {
  users: User[];
  compact?: boolean; // Si true, muestra solo dropdown (para formularios)
}

const STORAGE_KEY = "farmastock_active_user";

export default function UserSelector({ users, compact = false }: UserSelectorProps) {
  const [activeUserId, setActiveUserId] = useState<string>("");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setActiveUserId(saved);
  }, []);

  const handleChange = (userId: string) => {
    setActiveUserId(userId);
    localStorage.setItem(STORAGE_KEY, userId);
    // Disparar evento personalizado para que otros componentes se actualicen
    window.dispatchEvent(new CustomEvent("farmastock:userChanged", { detail: userId }));
  };

  const activeUser = users.find((u) => String(u.ID) === activeUserId);

  if (compact) {
    // Versión compacta: solo dropdown (para formularios de movimiento)
    return (
      <select
        value={activeUserId}
        onChange={(e) => handleChange(e.target.value)}
        className="input-field"
        required
      >
        <option value="">Seleccionar usuario…</option>
        {users.filter((u) => u.Activo).map((u) => (
          <option key={u.ID} value={u.ID}>
            {u.Nombre} ({u.Rol})
          </option>
        ))}
      </select>
    );
  }

  // Versión completa: lista de usuarios con botón "Establecer como activo"
  return (
    <div className="space-y-3">
      {users.length === 0 && (
        <p className="text-sm text-marino/50 text-center py-4">No hay usuarios registrados.</p>
      )}
      {users.map((u) => {
        const isActive = String(u.ID) === activeUserId;
        return (
          <div
            key={u.ID}
            className={`card flex items-center justify-between gap-3 ${
              isActive ? "border-ambar/40 bg-ambar/5" : ""
            }`}
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-marino truncate">{u.Nombre}</p>
              <p className="text-[11px] text-marino/50">
                {u.Rol} {u.Email && `· ${u.Email}`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleChange(String(u.ID))}
              className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                isActive
                  ? "bg-ambar text-marino"
                  : "bg-marino/10 text-marino/60 hover:bg-marino/20"
              }`}
            >
              {isActive ? (
                <span className="flex items-center gap-1">
                  <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                  Activo
                </span>
              ) : (
                "Activar"
              )}
            </button>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Hook para obtener el usuario activo (reactivo a cambios)
 */
export function useActiveUser(users: User[]) {
  const [activeUserId, setActiveUserId] = useState<string>("");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setActiveUserId(saved);

    const handler = (e: Event) => {
      const userId = (e as CustomEvent).detail;
      setActiveUserId(userId);
    };
    window.addEventListener("farmastock:userChanged", handler);
    return () => window.removeEventListener("farmastock:userChanged", handler);
  }, []);

  return users.find((u) => String(u.ID) === activeUserId);
}