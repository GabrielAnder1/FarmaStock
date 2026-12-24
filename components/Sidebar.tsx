"use client";

/**
 * ============================================================
 * SIDEBAR - FarmaStock (tablet+ / md+)
 * ============================================================
 * Navegación lateral fija. Reemplaza al bottom nav en pantallas
 * medianas y grandes. Contiene: logo, links (con estado activo)
 * y el usuario activo abajo.
 */
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect, type ReactNode } from "react";
import type { User } from "@/types/user";
import { Home, Package, ArrowLeftRight, User as UserIcon, BarChart3 } from "lucide-react";

const STORAGE_KEY = "farmastock_active_user";

interface SidebarProps {
  users: User[];
}

export default function Sidebar({ users }: SidebarProps) {
  const router = useRouter();
  const [activeUserId, setActiveUserId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setActiveUserId(saved);
    const handler = (e: Event) => setActiveUserId((e as CustomEvent).detail || null);
    window.addEventListener("farmastock:userChanged", handler);
    return () => window.removeEventListener("farmastock:userChanged", handler);

    // Prefetch de las 5 rutas principales al montar el sidebar
    router.prefetch("/");
    router.prefetch("/inventario");
    router.prefetch("/movimientos");
    router.prefetch("/reportes");
    router.prefetch("/perfil");
  }, [router]);

  const activeUser = users.find((u) => String(u.ID) === activeUserId);
  const initial = activeUser ? activeUser.Nombre.charAt(0).toUpperCase() : "U";

  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-screen w-64 bg-marino text-lino flex-col border-r border-lino/10 z-40">
      {/* Logo (clickeable → home) */}
      <Link href="/" className="p-5 border-b border-lino/10 flex items-center" aria-label="FarmaStock - Inicio">
        <Image src="/logo.png" alt="FarmaStock" width={120} height={68} className="object-contain" priority />
      </Link>

      {/* Navegación */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Navegación principal">
        <SidebarLink href="/" icon={<Home size={20} strokeWidth={2} aria-hidden="true" />} label="Inicio" />
        <SidebarLink href="/inventario" icon={<Package size={20} strokeWidth={2} aria-hidden="true" />} label="Inventario" />
        <SidebarLink href="/movimientos" icon={<ArrowLeftRight size={20} strokeWidth={2} aria-hidden="true" />} label="Movimientos" />
        <SidebarLink href="/reportes" icon={<BarChart3 size={20} strokeWidth={2} aria-hidden="true" />} label="Reportes" />
        <SidebarLink href="/perfil" icon={<UserIcon size={20} strokeWidth={2} aria-hidden="true" />} label="Perfil" />
      </nav>

      {/* Usuario activo (pie del sidebar) */}
      <Link
        href="/perfil"
        className="p-4 border-t border-lino/10 flex items-center gap-3 hover:bg-lino/5 transition-colors"
        aria-label={`Perfil: ${activeUser?.Nombre || "sin usuario"}`}
        title="Ir a Perfil"
      >
        <div className="w-9 h-9 bg-ambar rounded-full flex items-center justify-center text-marino font-bold text-sm shrink-0">
          {initial}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold truncate">{mounted && activeUser ? activeUser.Nombre : "Sin usuario"}</p>
          <p className="text-[11px] text-lino/60 truncate">{activeUser?.Rol || "Configurar"}</p>
        </div>
      </Link>
    </aside>
  );
}

/**
 * Link del sidebar con detección de ruta activa (ámbar).
 */
function SidebarLink({ href, icon, label }: { href: string; icon: ReactNode; label: string }) {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
        isActive ? "bg-ambar/15 text-ambar" : "text-lino/70 hover:bg-lino/5 hover:text-lino"
      }`}
      aria-current={isActive ? "page" : undefined}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}