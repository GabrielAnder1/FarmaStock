/**
 * ============================================================
 * PÁGINA PERFIL - FarmaStock
 * ============================================================
 * Gestión de usuarios y selector de usuario activo.
 */
import { getUsers } from "@/lib/gas";
import UserSelector from "@/components/UserSelector";
import { createUserAction } from "@/app/actions/user";
import type { User } from "@/types/user";
import { UserPlus } from "lucide-react";

export const instant = false;

export const metadata = {
  title: "Perfil | FarmaStock",
};

export default async function PerfilPage() {
  let users: User[] = [];
  let error: string | null = null;

  try {
    const result = await getUsers();
    if (result.success && result.data) users = result.data;
    else error = result.error || "No se pudieron cargar los usuarios";
  } catch (e) {
    error = e instanceof Error ? e.message : "Error de conexión";
  }

  return (
    <section aria-label="Perfil de usuario">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-marino">Perfil</h2>
        <p className="text-xs text-marino/60">Gestiona los usuarios del sistema</p>
      </div>

      {error && (
        <div role="alert" className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      {/* Selector de usuario activo */}
      <div className="mb-5">
        <h3 className="text-sm font-bold text-marino mb-2">Usuario activo</h3>
        <p className="text-[11px] text-marino/50 mb-3">
          El usuario activo se usará para firmar movimientos. Se guarda en tu navegador.
        </p>
        <UserSelector users={users} />
      </div>

      {/* Formulario para agregar usuario */}
      <div className="card">
        <h3 className="text-sm font-bold text-marino mb-3 flex items-center gap-2">
          <UserPlus size={16} strokeWidth={2.5} aria-hidden="true" />
          Agregar usuario
        </h3>
        <form action={async (formData: FormData) => { await createUserAction(formData);}} className="space-y-3">
          <div>
            <label htmlFor="Nombre" className="block text-xs font-medium text-marino/70 mb-1">
              Nombre <span className="text-ambar">*</span>
            </label>
            <input id="Nombre" name="Nombre" className="input-field" placeholder="Ej: Juan Pérez" required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="Rol" className="block text-xs font-medium text-marino/70 mb-1">Rol</label>
              <select id="Rol" name="Rol" className="input-field">
                <option value="Técnico">Técnico</option>
                <option value="Farmacéutico">Farmacéutico</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
            <div>
              <label htmlFor="Email" className="block text-xs font-medium text-marino/70 mb-1">Email</label>
              <input id="Email" name="Email" type="email" className="input-field" placeholder="juan@farmacia.com" />
            </div>
          </div>
          <button type="submit" className="btn-primary w-full text-sm">
            Crear usuario
          </button>
        </form>
      </div>
    </section>
  );
}