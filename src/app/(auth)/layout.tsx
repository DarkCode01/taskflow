import { IconCheck, IconLayers, IconUsers } from "@/components/ui/icons";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      {/* Editorial hero */}
      <aside className="relative hidden flex-col justify-between overflow-hidden border-r-2 border-[var(--color-border-brutal)] bg-[var(--color-surface)] p-12 lg:flex">
        {/* flat, hard-edged brutalist decoration */}
        <div className="pointer-events-none absolute -right-16 top-24 size-48 rotate-12 rounded-3xl border-2 border-[var(--color-border-brutal)]" />
        <div
          className="pointer-events-none absolute -right-8 bottom-16 size-24 -rotate-6 rounded-2xl border-2 border-black"
          style={{ background: "var(--color-accent)" }}
        />
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-lg border-2 border-black bg-[var(--color-accent)] font-display shadow-[3px_3px_0_0_#000] text-lg text-black">
            T
          </span>
          <span className="text-lg font-semibold tracking-tight text-white">
            TaskFlow
          </span>
        </div>

        <div className="relative max-w-md">
          <h2 className="font-display text-6xl leading-[0.9] text-white">
            Organiza el trabajo de tu equipo.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-[var(--color-muted)]">
            Tareas, espacios colaborativos y progreso en tiempo real. Todo en
            una experiencia rápida, minimalista y enfocada.
          </p>
          <ul className="mt-10 space-y-4">
            {[
              { Icon: IconLayers, text: "Espacios de trabajo compartidos" },
              { Icon: IconCheck, text: "Tablero Kanban con arrastrar y soltar" },
              { Icon: IconUsers, text: "Progreso del equipo por miembro" },
            ].map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-xl bg-[var(--color-surface-3)] text-[var(--color-accent)]">
                  <Icon className="size-5" />
                </span>
                <span className="text-[var(--color-text)]">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-sm text-[var(--color-faint)]">
          Prototipo académico · Datos almacenados localmente
        </p>
      </aside>

      {/* Form column */}
      <main className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">{children}</div>
      </main>
    </div>
  );
}
