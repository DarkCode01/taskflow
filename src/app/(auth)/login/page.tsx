"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { ServiceError } from "@/services/UserService";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const user = login({ email, password });
      toast.success(`Bienvenido de nuevo, ${user.name.split(" ")[0]}`);
      router.push("/dashboard");
    } catch (err) {
      const message =
        err instanceof ServiceError ? err.message : "No se pudo iniciar sesión.";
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
      <h1 className="font-display text-4xl text-white">Inicia sesión</h1>
      <p className="mt-3 text-[var(--color-muted)]">
        Accede a tu espacio de trabajo.
      </p>

      <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-4">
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
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          error={error}
          required
        />
        <Button type="submit" size="lg" fullWidth loading={loading} className="mt-2">
          Entrar
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-[var(--color-muted)]">
        ¿No tienes cuenta?{" "}
        <Link
          href="/register"
          className="font-medium text-[var(--color-accent)] hover:underline"
        >
          Regístrate
        </Link>
      </p>
    </div>
  );
}
