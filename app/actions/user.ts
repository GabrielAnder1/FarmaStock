"use server";

/**
 * ============================================================
 * SERVER ACTIONS - Usuarios (FarmaStock)
 * ============================================================
 * Todas retornan void (los <form action> en Server Components
 * no aceptan funciones que devuelvan objeto).
 */
import { revalidatePath } from "next/cache";
import { createUser, updateUser, deleteUser } from "@/lib/gas";

export async function createUserAction(formData: FormData) {
  const nombre = String(formData.get("Nombre") || "").trim();
  const rol = String(formData.get("Rol") || "Técnico").trim();
  const email = String(formData.get("Email") || "").trim();

  if (!nombre) throw new Error("El nombre es obligatorio");

  const result = await createUser({ Nombre: nombre, Rol: rol, Email: email });
  if (!result.success) throw new Error(result.error || "No se pudo crear el usuario");

  revalidatePath("/perfil");
}

export async function updateUserAction(formData: FormData) {
  const id = Number(formData.get("ID"));
  const nombre = String(formData.get("Nombre") || "").trim();
  const rol = String(formData.get("Rol") || "Técnico").trim();
  const email = String(formData.get("Email") || "").trim();
  const activo = formData.get("Activo") === "on";

  if (!id || isNaN(id)) throw new Error("ID de usuario inválido");

  const result = await updateUser({ ID: id, Nombre: nombre, Rol: rol, Email: email, Activo: activo });
  if (!result.success) throw new Error(result.error || "No se pudo actualizar el usuario");

  revalidatePath("/perfil");
}

export async function deleteUserAction(formData: FormData) {
  const id = Number(formData.get("ID"));
  if (!id || isNaN(id)) throw new Error("ID de usuario inválido");

  const result = await deleteUser(id);
  if (!result.success) throw new Error(result.error || "No se pudo eliminar el usuario");

  revalidatePath("/perfil");
}