import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AuthGuard from "@/components/AuthGuard";
import { getUsers } from "@/lib/gas";
import type { User } from "@/types/user";
import NavLink from "@/components/NavLink";
import ActiveUserBadge from "@/components/ActiveUserBadge";
import Sidebar from "@/components/Sidebar";
import { Home, Package, ArrowLeftRight, User as UserIcon, BarChart3 } from "lucide-react";
import "./globals.css";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";

export const metadata: Metadata = {
  title: "FarmaStock",
  description: "Sistema de gestión de inventario farmacéutico",
  manifest: "/manifest.json",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
};

export const instant = false;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let users: User[] = [];
  try {
    const result = await getUsers();
    if (result.success && result.data) users = result.data;
  } catch {
    // Fallback
  }

  return (
    <html lang="es">
      <head>
        <meta name="theme-color" content="#1b2a4a" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body className="min-h-screen bg-lino text-marino">
        <Sidebar users={users} />

        <div className="md:pl-64 min-h-screen flex flex-col">
          <header className="md:hidden bg-marino text-lino p-4 sticky top-0 z-50 shadow-md">
            <div className="max-w-md mx-auto flex justify-between items-center">
              <Link href="/" className="flex items-center" aria-label="FarmaStock - Ir al inicio">
                <Image src="/logo.png" alt="FarmaStock" width={96} height={54} className="object-contain" priority />
              </Link>
              <ActiveUserBadge users={users} />
            </div>
          </header>

          <main className="flex-grow p-4 pb-24 md:p-6 md:pb-8 lg:p-8">
            <div className="w-full max-w-md mx-auto md:max-w-7xl">
              <AuthGuard>{children}</AuthGuard>
            </div>
          </main>
        </div>

        <nav className="md:hidden bg-marino text-lino/70 fixed bottom-0 w-full max-w-md left-1/2 -translate-x-1/2 border-t border-lino/10 z-50">
          <div className="flex justify-around items-center h-16">
            <NavLink href="/" icon={<Home size={22} strokeWidth={2} aria-hidden="true" />}>Inicio</NavLink>
            <NavLink href="/inventario" icon={<Package size={22} strokeWidth={2} aria-hidden="true" />}>Inventario</NavLink>
            <NavLink href="/movimientos" icon={<ArrowLeftRight size={22} strokeWidth={2} aria-hidden="true" />}>Movimientos</NavLink>
            <NavLink href="/reportes" icon={<BarChart3 size={22} strokeWidth={2} aria-hidden="true" />}>Reportes</NavLink>
            <NavLink href="/perfil" icon={<UserIcon size={22} strokeWidth={2} aria-hidden="true" />}>Perfil</NavLink>
          </div>
        </nav>
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}