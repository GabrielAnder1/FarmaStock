"use client";

/**
 * ============================================================
 * ACTIVE USER BADGE - FarmaStock
 * ============================================================
 * Muestra el nombre (o inicial) del usuario activo en el header.
 * Clickeable → va a /perfil. Si no hay usuario activo, muestra
 * una "U" genérica como fallback.
 */
import { useState, useEffect } from "react";
import Link from "next/link";
import type { User } from "@/types/user";

const STORAGE_KEY = "farmastock_active_user";

interface ActiveUserBadgeProps {
  users: User[];
}

export default function ActiveUserBadge({ users }: ActiveUserBadgeProps) {
  const [activeUserId, setActiveUserId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setActiveUserId(saved);

    const handler = (e: Event) => {
      setActiveUserId((e as CustomEvent).detail || null);
    };
    window.addEventListener("farmastock:userChanged", handler);
    return () => window.removeEventListener("farmastock:userChanged", handler);
  }, []);

  const activeUser = users.find((u) => String(u.ID) === activeUserId);

  // Inicial del nombre (para mostrar cuando no hay espacio)
  const initial = activeUser
    ? activeUser.Nombre.charAt(0).toUpperCase()
    : "U";

  // Mientras hidrata, mostrar fallback sin parpadeo
  if (!mounted) {
    return (
      <div className="w-8 h-8 bg-ambar rounded-full flex items-center justify-center text-marino font-bold text-sm">
        U
      </div>
    );
  }

  return (
    <Link
      href="/perfil"
      className="flex items-center gap-2 bg-ambar rounded-full pl-1 pr-3 py-1 hover:brightness-110 transition-all active:scale-95"
      aria-label={`Perfil: ${activeUser?.Nombre || "sin usuario"}`}
      title="Ir a Perfil"
    >
      <div className="w-6 h-6 bg-marino rounded-full flex items-center justify-center text-lino font-bold text-xs">
        {initial}
      </div>
      {activeUser && (
        <span className="text-xs font-semibold text-marino hidden sm:inline">
          {activeUser.Nombre.split(" ")[0]}
        </span>
      )}
    </Link>
  );
}