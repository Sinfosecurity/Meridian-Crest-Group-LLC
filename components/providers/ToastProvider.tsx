"use client";

import { createContext, useContext, useState, useCallback } from "react";
import * as Toast from "@radix-ui/react-toast";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Types ───────────────────────────────────────────────────────────────────
type ToastVariant = "success" | "error" | "info";

interface ToastItem {
  id:       string;
  title:    string;
  message?: string;
  variant:  ToastVariant;
}

interface ToastContextValue {
  toast: (opts: Omit<ToastItem, "id">) => void;
}

const ToastContext = createContext<ToastContextValue>({ toast: () => {} });

export function useToast() {
  return useContext(ToastContext);
}

const ICONS = {
  success: <CheckCircle className="w-4 h-4 text-green-400" />,
  error:   <AlertCircle className="w-4 h-4 text-red-400"   />,
  info:    <Info         className="w-4 h-4 text-blue-400"  />,
};

const BORDERS = {
  success: "border-green-500/25",
  error:   "border-red-500/25",
  info:    "border-blue-500/25",
};

// ─── Provider ────────────────────────────────────────────────────────────────
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const toast = useCallback((opts: Omit<ToastItem, "id">) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { ...opts, id }]);
  }, []);

  const dismiss = (id: string) => setToasts((prev) => prev.filter((t) => t.id !== id));

  return (
    <ToastContext.Provider value={{ toast }}>
      <Toast.Provider swipeDirection="right" duration={5000}>
        {children}

        {toasts.map(({ id, title, message, variant }) => (
          <Toast.Root
            key={id}
            onOpenChange={(open) => { if (!open) dismiss(id); }}
            className={cn(
              "bg-navy-800 border rounded shadow-card-hover",
              "flex items-start gap-3 p-4 w-80",
              "data-[state=open]:animate-[slideInLeft_0.3s_ease]",
              "data-[state=closed]:animate-[fadeIn_0.15s_ease_reverse]",
              BORDERS[variant],
            )}
          >
            <div className="flex-shrink-0 mt-0.5">{ICONS[variant]}</div>
            <div className="flex-1 min-w-0">
              <Toast.Title className="text-sm font-semibold text-text-primary leading-tight">
                {title}
              </Toast.Title>
              {message && (
                <Toast.Description className="text-xs text-text-muted mt-1 leading-5">
                  {message}
                </Toast.Description>
              )}
            </div>
            <Toast.Close
              onClick={() => dismiss(id)}
              className="text-text-subtle hover:text-text-muted transition-colors flex-shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </Toast.Close>
          </Toast.Root>
        ))}

        <Toast.Viewport className="fixed bottom-6 right-6 flex flex-col gap-3 z-[9999] outline-none" />
      </Toast.Provider>
    </ToastContext.Provider>
  );
}
