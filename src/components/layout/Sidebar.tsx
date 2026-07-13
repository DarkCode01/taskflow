"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/utils/cn";
import {
  IconBoard,
  IconGrid,
  IconLayers,
  IconSettings,
  IconUser,
} from "@/components/ui/icons";

const NAV = [
  { href: "/dashboard", label: "Panel", Icon: IconGrid },
  { href: "/board", label: "Mis tareas", Icon: IconBoard },
  { href: "/workspaces", label: "Espacios", Icon: IconLayers },
  { href: "/profile", label: "Perfil", Icon: IconUser },
  { href: "/settings", label: "Ajustes", Icon: IconSettings },
];

export function Logo() {
  return (
    <Link href="/dashboard" className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-lg border-2 border-black bg-[var(--color-accent)] font-display shadow-[3px_3px_0_0_#000] text-lg text-black">
        T
      </span>
      <span className="text-lg font-semibold tracking-tight text-white">
        TaskFlow
      </span>
    </Link>
  );
}

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-1">
      {NAV.map(({ href, label, Icon }) => {
        const active = pathname === href || pathname.startsWith(href + "/");
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={cn(
              "group flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-sm font-semibold transition-all duration-200",
              active
                ? "border-[var(--color-border-brutal)] bg-[var(--color-surface-2)] text-white shadow-[3px_3px_0_0_#000]"
                : "border-transparent text-[var(--color-muted)] hover:bg-[var(--color-surface)] hover:text-white"
            )}
          >
            <Icon
              className={cn(
                "size-5 transition-colors",
                active ? "text-[var(--color-accent)]" : "text-current"
              )}
            />
            {label}
            {active && (
              <span className="ml-auto size-1.5 rounded-full bg-[var(--color-accent)]" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-8 border-r border-[var(--color-border)] bg-[var(--color-bg)] p-6 lg:flex">
      <Logo />
      <SidebarNav />
      <div className="mt-auto rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
        <p className="text-sm font-semibold text-white">Prototipo académico</p>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-faint)]">
          Los datos se guardan en tu navegador (localStorage).
        </p>
      </div>
    </aside>
  );
}
