"use client";

/**
 * ============================================================
 * NAV LINK - FarmaStock
 * ============================================================
 * Link de navegación que se resalta en ámbar cuando la ruta
 * actual coincide con su href. Usa usePathname() de Next.js.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface NavLinkProps {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
}

export default function NavLink({ href, children, icon }: NavLinkProps) {
  const pathname = usePathname();

  // Detecta coincidencia exacta o sub-ruta:
  // "/" → solo home; "/inventario" → home o /inventario/...
  const isActive =
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={`nav-link ${isActive ? "nav-link-active" : ""}`}
      aria-current={isActive ? "page" : undefined}
    >
      {icon}
      <span className="text-xs font-medium">{children}</span>
    </Link>
  );
}