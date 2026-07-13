"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { ServiceError } from "@/services/UserService";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const toast = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const user = register({ name, email, password });
      toast.success(`Cuenta creada. ¡Hola, ${user.name.split(" ")[0]}!`);
      router.push("/dashboard");
    } catch (err) {
      const message =
        err instanceof ServiceError ? err.message : "No se pudo crear la cuenta.";
      setError(message);
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in-up">
      <div className="mb-8 lg:hidden">
        <span className="flex size-10 items-center justify-center rounded-lg border-2 border-black bg-[var(--color-accent)] font-display shadow-[3px_3px_0_0_#000] text-xl text-black">
          T
        </span>
      </div>
      <h1 className="font-display text-4xl text-white">Crea tu cuenta</h1>
      <p className="mt-3 text-[var(--color-muted)]">
        Empieza a organizar tu equipo en minutos.
      </p>

      <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-4">
        <Input
          label="Nombre completo"
          placeholder="Alex Rivera"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          required
        />
        <Input
          type="email"
          label="Email"
          placeholder="tu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />
        <Input
          type="password"
          label="Contraseña"
          placeholder="Mínimo 6 caracteres"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          error={error}
          hint={!error ? "Al menos 6 caracteres." : undefined}
          required
        />
        <Button type="submit" size="lg" fullWidth loading={loading} className="mt-2">
          Crear cuenta
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-[var(--color-muted)]">
        ¿Ya tienes cuenta?{" "}
        <Link
          href="/login"
          className="font-medium text-[var(--color-accent)] hover:underline"
        >
          Inicia sesión
        </Link>
      </p>
    </div>
  );
}
