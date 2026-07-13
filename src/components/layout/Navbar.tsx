"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { Avatar } from "@/components/ui/Avatar";
import { Dropdown } from "@/components/ui/Dropdown";
import { Logo, SidebarNav } from "@/components/layout/Sidebar";
import {
  IconLogout,
  IconMenu,
  IconSettings,
  IconUser,
} from "@/components/ui/icons";

export function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const toast = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success("Sesión cerrada");
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-bg)]/80 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between gap-4 px-5 lg:px-8">
        <button
          className="flex size-10 items-center justify-center rounded-xl text-[var(--color-muted)] hover:bg-[var(--color-surface-2)] lg:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Abrir menú"
        >
          <IconMenu className="size-5" />
        </button>

        <div className="hidden lg:block" />

        {user && (
          <Dropdown
            align="right"
            trigger={
              <div className="flex items-center gap-3 rounded-full py-1 pl-1 pr-3 transition-colors hover:bg-[var(--color-surface-2)]">
                <Avatar name={user.name} color={user.avatarColor} size="sm" />
                <span className="hidden text-sm font-medium text-white sm:block">
                  {user.name}
                </span>
              </div>
            }
            items={[
              {
                label: "Perfil",
                icon: <IconUser className="size-4" />,
                onClick: () => router.push("/profile"),
              },
              {
                label: "Ajustes",
                icon: <IconSettings className="size-4" />,
                onClick: () => router.push("/settings"),
              },
              {
                label: "Cerrar sesión",
                icon: <IconLogout className="size-4" />,
                danger: true,
                onClick: handleLogout,
              },
            ]}
          />
        )}
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="animate-overlay-in absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="animate-fade-in absolute left-0 top-0 flex h-full w-72 flex-col gap-8 border-r border-[var(--color-border)] bg-[var(--color-bg)] p-6">
            <div className="flex items-center justify-between">
              <Logo />
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Cerrar menú"
                className="flex size-9 items-center justify-center rounded-full text-[var(--color-muted)] hover:bg-[var(--color-surface-2)]"
              >
                ✕
              </button>
            </div>
            <SidebarNav onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}
    </header>
  );
}
