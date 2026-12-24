"use client";

/**
 * ============================================================
 * ACTIVE USER BADGE - FarmaStock
 * ============================================================
 * Avatar con color consistente por nombre (hash).
 */
import { useState, useEffect } from "react";
import Link from "next/link";
import type { User } from "@/types/user";
import { getAvatarColor } from "@/types/user";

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
    const handler = (e: Event) => setActiveUserId((e as CustomEvent).detail || null);
    window.addEventListener("farmastock:userChanged", handler);
    return () => window.removeEventListener("farmastock:userChanged", handler);
  }, []);

  const activeUser = users.find((u) => String(u.ID) === activeUserId);
  const initial = activeUser ? activeUser.Nombre.charAt(0).toUpperCase() : "U";
  const colors = getAvatarColor(activeUser?.Nombre || "");

  if (!mounted) {
    return (
      <div className="w-8 h-8 bg-ambar rounded-full flex items-center justify-center text-marino font-bold text-sm">U</div>
    );
  }

  return (
    <Link
      href="/perfil"
      className="flex items-center gap-2 group"
      aria-label={`Perfil: ${activeUser?.Nombre || "sin usuario"}`}
      title="Ir a Perfil"
    >
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${colors.bg} ${colors.text}`}>
        {initial}
      </div>
      {activeUser && (
        <span className="text-sm font-semibold text-lino hidden sm:inline">
          {activeUser.Nombre.split(" ")[0]}
        </span>
      )}
    </Link>
  );
}