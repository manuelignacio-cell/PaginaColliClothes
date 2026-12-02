import { create, readAll, readKey, removeKey, writeKey, getById } from "./db";
import { isValidEmail } from "./format";
import type { Role, User } from "./types";

export interface AuthResult {
  ok: boolean;
  error?: string;
  user?: User;
}

export interface RegisterData {
  nombre: string;
  apellido: string;
  correo: string;
  clave: string;
}

export function register(data: RegisterData): AuthResult {
  if (!data.nombre.trim() || !data.apellido.trim()) return { ok: false, error: "Ingresa tu nombre y apellido." };
  if (!isValidEmail(data.correo)) return { ok: false, error: "El correo no es válido." };
  if (data.clave.length < 6) return { ok: false, error: "La contraseña debe tener al menos 6 caracteres." };
  const exists = readAll("users").some((u) => u.correo.toLowerCase() === data.correo.trim().toLowerCase());
  if (exists) return { ok: false, error: "Ya existe una cuenta con ese correo." };
  const user = create("users", { ...data, correo: data.correo.trim(), rol: "cliente" });
  writeKey("session", user.id);
  writeKey("accessRole", user.rol);
  return { ok: true, user };
}

export function login(correo: string, clave: string): AuthResult {
  const user = readAll("users").find(
    (u) => u.correo.toLowerCase() === correo.trim().toLowerCase() && u.clave === clave,
  );
  if (!user) return { ok: false, error: "Correo o contraseña incorrectos." };
  writeKey("session", user.id);
  writeKey("accessRole", user.rol);
  return { ok: true, user };
}

export function logout() {
  removeKey("session");
  removeKey("accessRole");
}

/** Activa el catálogo en modo consulta, sin cuenta ni permisos de escritura. */
export function startSellerMode() {
  removeKey("session");
  writeKey("accessRole", "vendedor" satisfies Role);
}

/** Activa la tienda para un cliente invitado, sin iniciar sesión. */
export function startGuestMode() {
  removeKey("session");
  writeKey("accessRole", "cliente" satisfies Role);
}

/** Limpia cualquier perfil activo antes de mostrar el formulario de administrador. */
export function prepareAdminLogin() {
  removeKey("session");
  removeKey("accessRole");
}

export function currentRole(): Role | null {
  const selected = readKey<Role | null>("accessRole", null);
  if (selected) return selected;
  return currentUser()?.rol ?? null;
}

export function currentUser(): User | undefined {
  const id = readKey<string | null>("session", null);
  return id ? getById("users", id) : undefined;
}
