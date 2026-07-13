"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import { cn } from "@/utils/cn";

type ToastVariant = "success" | "error" | "info";

interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  toast: (message: string, variant?: ToastVariant) => void;
  success: (message: string) => void;
  error: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const counter = useRef(0);

  const remove = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (message: string, variant: ToastVariant = "info") => {
      const id = `t_${counter.current++}`;
      setToasts((prev) => [...prev, { id, message, variant }]);
      setTimeout(() => remove(id), 3800);
    },
    [remove]
  );

  const value = useMemo<ToastContextValue>(
    () => ({
      toast,
      success: (m: string) => toast(m, "success"),
      error: (m: string) => toast(m, "error"),
    }),
    [toast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed bottom-6 right-6 z-[100] flex w-[min(360px,calc(100vw-2rem))] flex-col gap-3">
        {toasts.map((t) => (
          <ToastCard key={t.id} toast={t} onClose={() => remove(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastCard({ toast, onClose }: { toast: Toast; onClose: () => void }) {
  const icon =
    toast.variant === "success" ? "✓" : toast.variant === "error" ? "!" : "i";
  return (
    <div
      role="status"
      className="animate-toast-in pointer-events-auto flex items-start gap-3 rounded-2xl border-2 border-[var(--color-border-brutal)] bg-[var(--color-surface-2)] p-4 shadow-[6px_6px_0_0_#000]"
    >
      <span
        className={cn(
          "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-sm font-bold",
          toast.variant === "success" && "bg-[var(--color-accent)] text-black",
          toast.variant === "error" && "bg-[var(--color-danger)] text-white",
          toast.variant === "info" && "bg-[var(--color-surface-3)] text-white"
        )}
      >
        {icon}
      </span>
      <p className="flex-1 text-sm leading-snug text-[var(--color-text)]">
        {toast.message}
      </p>
      <button
        onClick={onClose}
        aria-label="Cerrar"
        className="text-[var(--color-faint)] transition-colors hover:text-white"
      >
        ✕
      </button>
    </div>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast debe usarse dentro de ToastProvider");
  return ctx;
}
