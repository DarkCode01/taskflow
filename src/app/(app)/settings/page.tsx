"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { seedDemoData, hasSeeded } from "@/utils/seed";
import { removeKey, STORAGE_KEYS } from "@/utils/storage";
import { IconSpark } from "@/components/ui/icons";

export default function SettingsPage() {
  const { logout, refresh } = useAuth();
  const toast = useToast();
  const router = useRouter();
  const [clearOpen, setClearOpen] = useState(false);
  const [seeding, setSeeding] = useState(false);

  const loadDemo = () => {
    if (hasSeeded()) {
      toast.error("Los datos de ejemplo ya se cargaron una vez.");
      return;
    }
    setSeeding(true);
    try {
      seedDemoData();
      refresh();
      toast.success("Datos de ejemplo cargados");
      router.push("/dashboard");
    } catch {
      toast.error("No se pudieron cargar los datos.");
      setSeeding(false);
    }
  };

  const clearAll = () => {
    Object.values(STORAGE_KEYS).forEach((k) => removeKey(k));
    logout();
    toast.success("Todos los datos han sido eliminados");
    router.push("/login");
  };

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Preferencias"
        title="Ajustes"
        description="Configura la aplicación y gestiona tus datos locales."
      />

      <Card className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white">Apariencia</h3>
            <p className="mt-1 text-sm text-[var(--color-muted)]">
              Tema de la interfaz.
            </p>
          </div>
          <Badge dot color="var(--color-accent)">
            Oscuro (premium)
          </Badge>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-4">
          <span className="size-8 rounded-lg bg-[var(--color-bg)] ring-1 ring-[var(--color-border-strong)]" />
          <span
            className="size-8 rounded-lg"
            style={{ background: "var(--color-accent)" }}
          />
          <span className="size-8 rounded-lg bg-white" />
          <p className="ml-2 text-sm text-[var(--color-faint)]">
            Negro puro · Lima eléctrica · Alto contraste
          </p>
        </div>
      </Card>

      <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-[var(--color-accent)] text-black">
            <IconSpark className="size-5" />
          </span>
          <div>
            <h3 className="text-lg font-semibold text-white">
              Datos de ejemplo
            </h3>
            <p className="mt-1 max-w-md text-sm text-[var(--color-muted)]">
              Crea un equipo, espacios y tareas de demostración para explorar la
              app rápidamente.
            </p>
          </div>
        </div>
        <Button onClick={loadDemo} loading={seeding} className="shrink-0">
          Cargar demo
        </Button>
      </Card>

      <Card className="border-[var(--color-danger)]/30">
        <h3 className="text-lg font-semibold text-white">Zona de peligro</h3>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Elimina de forma permanente todos los datos almacenados en este
          navegador (usuarios, tareas y espacios).
        </p>
        <Button
          variant="danger"
          className="mt-5"
          onClick={() => setClearOpen(true)}
        >
          Borrar todos los datos
        </Button>
      </Card>

      <Modal
        open={clearOpen}
        onClose={() => setClearOpen(false)}
        title="Borrar todos los datos"
        description="Esta acción es irreversible."
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setClearOpen(false)}>
              Cancelar
            </Button>
            <Button variant="danger" onClick={clearAll}>
              Borrar todo
            </Button>
          </>
        }
      >
        <p className="text-sm text-[var(--color-muted)]">
          Se cerrará tu sesión y se eliminarán todas las cuentas, tareas y
          espacios de este navegador.
        </p>
      </Modal>
    </div>
  );
}
