"use client";

import React from "react";
import { X } from "lucide-react";

export interface ToastMessage {
  id: number;
  title: string;
  body?: string;
  emoji?: string;
  tone?: "warm" | "sage" | "gold";
}

export function ToastBanner({
  toast,
  onClose,
}: {
  toast: ToastMessage | null;
  onClose: () => void;
}) {
  if (!toast) return null;

  const toneBg =
    toast.tone === "sage"
      ? "bg-sage text-cream"
      : toast.tone === "gold"
      ? "bg-soft-yellow text-espresso"
      : "bg-espresso text-cream";

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 z-50 w-[92vw] max-w-md -translate-x-1/2"
    >
      <div
        className={`flex items-start gap-3 rounded-2xl border-2 border-espresso px-4 py-3 shadow-[4px_4px_0px_#30231D] ${toneBg}`}
      >
        <span className="text-xl leading-none mt-0.5">{toast.emoji || "☕"}</span>
        <div className="flex-1 min-w-0">
          <p className="font-serif font-semibold text-sm leading-snug">{toast.title}</p>
          {toast.body && (
            <p className="text-xs opacity-90 mt-0.5 leading-relaxed">{toast.body}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="rounded-lg p-1 hover:bg-black/10 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
