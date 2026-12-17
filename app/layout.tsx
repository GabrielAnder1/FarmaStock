import type { Metadata } from "next";
import { getUsers } from "@/lib/gas";
import type { User } from "@/types/user";
import NavLink from "@/components/NavLink";
import ActiveUserBadge from "@/components/ActiveUserBadge";
import { Home, Package, ArrowLeftRight, User } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "FarmaStock",
  description: "Sistema de gestión de inventario farmacéutico",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
};

export const instant = false;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Cargar usuarios para el badge del header
  let users: User[] = [];
  try {
    const result = await getUsers();
    if (result.success && result.data) users = result.data;
  } catch {
    // Si falla, el badge mostrará "U" genérico
  }

  return (
    <html lang="es">
      <body className="min-h-screen flex flex-col">
        {/* Header con usuario activo */}
        <header className="bg-marino text-lino p-4 sticky top-0 z-50 shadow-md">
          <div className="max-w-md mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold tracking-tight">FarmaStock</h1>
            <ActiveUserBadge users={users} />
          </div>
        </header>

        <main className="flex-grow w-full max-w-md mx-auto p-4 pb-20">
          {children}
        </main>

        {/* Nav inferior con estado activo */}
        <nav className="bg-marino text-lino/70 fixed bottom-0 w-full max-w-md left-1/2 -translate-x-1/2 border-t border-lino/10">
          <div className="flex justify-around items-center h-16">
            <NavLink href="/" icon={<Home size={22} strokeWidth={2} aria-hidden="true" />}>
              Inicio
            </NavLink>
            <NavLink
              href="/inventario"
              icon={<Package size={22} strokeWidth={2} aria-hidden="true" />}
            >
              Inventario
            </NavLink>
            <NavLink
              href="/movimientos"
              icon={<ArrowLeftRight size={22} strokeWidth={2} aria-hidden="true" />}
            >
              Movimientos
            </NavLink>
            <NavLink
              href="/perfil"
              icon={<User size={22} strokeWidth={2} aria-hidden="true" />}
            >
              Perfil
            </NavLink>
          </div>
        </nav>
      </body>
    </html>
  );
}