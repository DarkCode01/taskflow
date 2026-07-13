"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { useWorkspaceData } from "@/hooks/useWorkspaceData";
import { UserService, ServiceError } from "@/services/UserService";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Avatar } from "@/components/ui/Avatar";
import { StatCard } from "@/components/charts/StatCard";
import { formatDate } from "@/utils/validation";

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const toast = useToast();
  const { tasks, workspaces } = useWorkspaceData();

  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (!user) return null;

  const assigned = tasks.filter((t) => t.assignedTo === user.id);
  const completed = assigned.filter((t) => t.status === "completada").length;

  const save = () => {
    setError(null);
    setSaving(true);
    try {
      const updated = UserService.updateProfile(user.id, {
        name,
        email,
        password: password || undefined,
      });
      setUser(updated);
      setPassword("");
      toast.success("Perfil actualizado");
    } catch (err) {
      setError(err instanceof ServiceError ? err.message : "No se pudo guardar.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Cuenta"
        title="Tu perfil"
        description="Gestiona tu información personal y credenciales."
      />

      <Card className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
        <Avatar name={user.name} color={user.avatarColor} size="lg" />
        <div className="text-center sm:text-left">
          <h2 className="text-2xl font-semibold text-white">{user.name}</h2>
          <p className="text-[var(--color-muted)]">{user.email}</p>
          <p className="mt-1 text-sm text-[var(--color-faint)]">
            Miembro desde {formatDate(user.createdAt)}
          </p>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <StatCard label="Tareas asignadas" value={assigned.length} />
        <StatCard label="Completadas" value={completed} accent />
        <StatCard label="Espacios" value={workspaces.length} />
      </div>

      <Card>
        <h3 className="text-lg font-semibold text-white">Editar información</h3>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Nueva contraseña"
            type="password"
            placeholder="Dejar en blanco para no cambiar"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={error}
            hint={!error ? "Mínimo 6 caracteres." : undefined}
            className="sm:col-span-2"
          />
        </div>
        <div className="mt-6 flex justify-end">
          <Button onClick={save} loading={saving}>
            Guardar cambios
          </Button>
        </div>
      </Card>
    </div>
  );
}
