import type { PublicUser, User } from "@/types";
import {
  readJSON,
  removeKey,
  STORAGE_KEYS,
  writeJSON,
  writeRaw,
  readRaw,
} from "@/utils/storage";
import { pickAvatarColor, uid } from "@/utils/id";
import { isValidEmail } from "@/utils/validation";

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

/** Thrown for user-facing validation / auth failures. */
export class ServiceError extends Error {}

function toPublic(user: User): PublicUser {
  const { password: _password, ...rest } = user;
  return rest;
}

/**
 * Simulates a REST user API on top of localStorage. All methods are
 * synchronous but shaped so an async transport could replace them later.
 */
class UserServiceClass {
  private all(): User[] {
    return readJSON<User[]>(STORAGE_KEYS.users, []);
  }

  private persist(users: User[]): void {
    writeJSON(STORAGE_KEYS.users, users);
  }

  register(input: RegisterInput): PublicUser {
    const name = input.name.trim();
    const email = input.email.trim().toLowerCase();
    const { password } = input;

    if (!name) throw new ServiceError("El nombre es obligatorio.");
    if (!email) throw new ServiceError("El email es obligatorio.");
    if (!isValidEmail(email))
      throw new ServiceError("El email no tiene un formato válido.");
    if (password.length < 6)
      throw new ServiceError("La contraseña debe tener al menos 6 caracteres.");

    const users = this.all();
    if (users.some((u) => u.email === email))
      throw new ServiceError("Ya existe una cuenta con ese email.");

    const user: User = {
      id: uid(),
      name,
      email,
      password,
      avatarColor: pickAvatarColor(email),
      createdAt: new Date().toISOString(),
    };
    users.push(user);
    this.persist(users);
    this.setSession(user.id);
    return toPublic(user);
  }

  login(input: LoginInput): PublicUser {
    const email = input.email.trim().toLowerCase();
    const user = this.all().find((u) => u.email === email);
    if (!user || user.password !== input.password)
      throw new ServiceError("Email o contraseña incorrectos.");
    this.setSession(user.id);
    return toPublic(user);
  }

  logout(): void {
    removeKey(STORAGE_KEYS.session);
  }

  getCurrentUser(): PublicUser | null {
    const id = readRaw(STORAGE_KEYS.session);
    if (!id) return null;
    const user = this.all().find((u) => u.id === id);
    return user ? toPublic(user) : null;
  }

  updateProfile(
    id: string,
    patch: Partial<Pick<User, "name" | "email" | "password">>
  ): PublicUser {
    const users = this.all();
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) throw new ServiceError("Usuario no encontrado.");

    if (patch.name !== undefined) {
      const name = patch.name.trim();
      if (!name) throw new ServiceError("El nombre es obligatorio.");
      users[idx].name = name;
    }
    if (patch.email !== undefined) {
      const email = patch.email.trim().toLowerCase();
      if (!isValidEmail(email))
        throw new ServiceError("El email no tiene un formato válido.");
      if (users.some((u) => u.email === email && u.id !== id))
        throw new ServiceError("Ese email ya está en uso.");
      users[idx].email = email;
    }
    if (patch.password !== undefined && patch.password !== "") {
      if (patch.password.length < 6)
        throw new ServiceError(
          "La contraseña debe tener al menos 6 caracteres."
        );
      users[idx].password = patch.password;
    }

    this.persist(users);
    return toPublic(users[idx]);
  }

  getById(id: string): PublicUser | null {
    const user = this.all().find((u) => u.id === id);
    return user ? toPublic(user) : null;
  }

  findByEmailOrName(query: string): PublicUser | null {
    const q = query.trim().toLowerCase();
    const user = this.all().find(
      (u) => u.email === q || u.name.toLowerCase() === q
    );
    return user ? toPublic(user) : null;
  }

  list(): PublicUser[] {
    return this.all().map(toPublic);
  }

  private setSession(id: string): void {
    writeRaw(STORAGE_KEYS.session, id);
  }
}

export const UserService = new UserServiceClass();
