"use client";

/**
 * ============================================================
 * AUTH GUARD - FarmaStock
 * ============================================================
 * Gate de UI: si no hay email en localStorage, redirige a /login.
 * La validación REAL ocurre en el login (checkAuth en GAS).
 * Sin fetch aquí → sin CORS, sin latencia en cada navegación.
 */
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

const EMAIL_KEY = "farmastock_user_email";
const EXCLUDED_PATHS = ["/login"];

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (EXCLUDED_PATHS.some((p) => pathname === p || pathname.startsWith(p + "/"))) {
      setReady(true);
      return;
    }
    const email = localStorage.getItem(EMAIL_KEY);
    if (email) {
      setReady(true);
    } else {
      router.replace("/login");
    }
  }, [pathname, router]);

  if (!ready) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-ambar border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return <>{children}</>;
}