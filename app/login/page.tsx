"use client";

/**
 * ============================================================
 * LOGIN - FarmaStock
 * ============================================================
 * Email + código validados contra la hoja Whitelist de GAS.
 * Fetch GET sin credentials → sin CORS.
 */
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { LogIn, AlertCircle, Loader2 } from "lucide-react";

const GAS_URL = process.env.NEXT_PUBLIC_GAS_URL;

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!GAS_URL) {
      setError("URL de GAS no configurada (NEXT_PUBLIC_GAS_URL)");
      return;
    }
    setLoading(true);
    try {
      const url = `${GAS_URL}?action=checkAuth&email=${encodeURIComponent(email)}&code=${encodeURIComponent(code)}`;
      const res = await fetch(url, { cache: "no-store" });
      const data = await res.json();

      if (data.success && data.authorized) {
        localStorage.setItem("farmastock_user_email", data.email);
        localStorage.setItem("farmastock_user_name", data.name);
        router.push("/");
      } else {
        setError(data.error || "Acceso denegado");
      }
    } catch {
      setError("Error de conexión. Revisa tu internet e inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-lino">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Image src="/logo.png" alt="FarmaStock" width={160} height={90} className="mx-auto mb-4" priority />
          <h1 className="text-2xl font-bold text-marino">FarmaStock</h1>
          <p className="text-sm text-marino/60 mt-2">Sistema de gestión de inventario farmacéutico</p>
        </div>

        <form onSubmit={handleSubmit} className="card p-8 space-y-4">
          <h2 className="text-lg font-semibold text-marino text-center">Iniciar sesión</h2>

          <div>
            <label htmlFor="email" className="block text-xs font-medium text-marino/70 mb-1">
              Email <span className="text-ambar">*</span>
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
              placeholder="tu@correo.com"
              autoComplete="email"
              required
            />
          </div>

          <div>
            <label htmlFor="code" className="block text-xs font-medium text-marino/70 mb-1">
              Código de acceso <span className="text-ambar">*</span>
            </label>
            <input
              id="code"
              type="password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="input-field"
              placeholder="••••••"
              autoComplete="off"
              required
            />
          </div>

          {error && (
            <div role="alert" className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg flex items-start gap-2">
              <AlertCircle size={16} className="shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <><Loader2 size={16} className="animate-spin" aria-hidden="true" /> Verificando…</>
            ) : (
              <><LogIn size={16} strokeWidth={2.5} aria-hidden="true" /> Entrar</>
            )}
          </button>

          <p className="text-xs text-marino/50 text-center">
            Si no tienes acceso, contacta al administrador para que agregue tu email a la whitelist.
          </p>
        </form>

        <p className="text-xs text-marino/40 text-center mt-6">© 2026 FarmaStock. Acceso restringido.</p>
      </div>
    </div>
  );
}