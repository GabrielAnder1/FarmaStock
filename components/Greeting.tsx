"use client";

/**
 * ============================================================
 * GREETING - FarmaStock
 * ============================================================
 * Client Component: lee el usuario activo de localStorage.
 * - Si hay usuario activo → "Hola, NOMBRE" y oculta el banner.
 * - Si no → "Bienvenido" + banner "Configura tu usuario".
 * Reacciona en vivo al evento `farmastock:userChanged`.
 *
 * Nota de hidratación: localStorage NO está disponible en el
 * render del servidor. Usamos estado inicial null y cargamos
 * en useEffect para evitar mismatch de hidratación.
 */
import { useState, useEffect } from "react";
import type { User } from "@/types/user";
import { UserCircle } from "lucide-react";
import Link from "next/link";

const STORAGE_KEY = "farmastock_active_user";

interface GreetingProps {
  users: User[];
}

export default function Greeting({ users }: GreetingProps) {
  // null = aún no sabemos (servidor o primer render del cliente)
  const [activeUserId, setActiveUserId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setActiveUserId(saved);

    // Escuchar cambios de usuario en vivo (desde UserSelector)
    const handler = (e: Event) => {
      setActiveUserId((e as CustomEvent).detail || null);
    };
    window.addEventListener("farmastock:userChanged", handler);
    return () => window.removeEventListener("farmastock:userChanged", handler);
  }, []);

  const activeUser = users.find((u) => String(u.ID) === activeUserId);

  return (
    <div className="mb-5">
      {/* Saludo dinámico */}
      <h2 className="text-lg font-bold text-marino">
        {activeUser ? `Hola, ${activeUser.Nombre}` : "Bienvenido"}
      </h2>
      <p className="text-xs text-marino/60">
        {new Date().toLocaleDateString("es-CO", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>

      {/* Banner solo si NO hay usuario activo (y ya montamos en cliente) */}
      {mounted && !activeUser && (
        <div className="bg-ambar/10 border border-ambar/30 rounded-lg p-3 mt-4 flex items-start gap-3">
          <UserCircle
            size={20}
            className="text-ambar shrink-0 mt-0.5"
            strokeWidth={2}
            aria-hidden="true"
          />
          <div className="flex-1">
            <p className="text-xs font-semibold text-marino mb-1">
              Configura tu usuario
            </p>
            <p className="text-[11px] text-marino/70 mb-2">
              Selecciona tu usuario activo para firmar movimientos.
            </p>
            <Link
              href="/perfil"
              className="text-xs font-semibold text-ambar hover:underline"
            >
              Ir a Perfil →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}