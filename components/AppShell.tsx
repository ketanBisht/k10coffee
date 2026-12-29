"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CAFE_CONFIG } from "@/lib/config";
import { useWakeup } from "./WakeupContext";
import { CursorAccent } from "./CursorAccent";
import { ToastBanner } from "./ToastBanner";
import { UpiCheckoutModal } from "./UpiCheckoutModal";
import {
  Home,
  Coffee,
  Sparkles,
  Repeat,
  Pin,
  ArrowRight,
} from "lucide-react";

export const NAV_CHAPTERS = [
  { href: "/", label: "Start", icon: Home },
  { href: "/tip", label: "Tip Jar", icon: Coffee },
  { href: "/quiz", label: "Quiz", icon: Sparkles },
  { href: "/loyalty", label: "Loyalty", icon: Repeat },
  { href: "/wall", label: "Wall", icon: Pin },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    toast,
    dismissToast,
    boopPanda,
    cartItems,
    totalAmount,
    contextualMessage,
    checkoutOpen,
    openCheckout,
    closeCheckout,
    addStamp,
  } = useWakeup();

  return (
    <div className="min-h-screen paper-grain flex flex-col">
      <CursorAccent />
      <ToastBanner toast={toast} onClose={dismissToast} />

      {/* Crisp Free-Flowing Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-cream/85 backdrop-blur-md">
        <div className="flex w-full items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 py-3.5">
          {/* Brand Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={boopPanda}
              className="font-serif text-xl sm:text-2xl font-extrabold tracking-tight text-espresso hover:text-caramel-dark transition-colors cursor-pointer"
              title="Boop the panda!"
            >
              {CAFE_CONFIG.brandName}
            </button>
            <span className="hidden sm:inline-flex rounded-full border-2 border-espresso bg-soft-yellow px-2 py-0.5 text-[9px] font-mono font-bold uppercase leading-none shadow-[0px_2px_0px_#23201E]">
              Tip Jar
            </span>
          </div>

          {/* Desktop 5-Chapter Pill Stepper */}
          <nav
            aria-label="Story chapters"
            className="hidden md:flex items-center gap-1 rounded-full border-2 border-espresso bg-white p-1 shadow-[0px_2px_0px_#23201E]"
          >
            {NAV_CHAPTERS.map((ch) => {
              const Icon = ch.icon;
              const active = pathname === ch.href;
              return (
                <Link
                  key={ch.href}
                  href={ch.href}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all ${
                    active
                      ? "bg-espresso text-white"
                      : "text-espresso-soft hover:bg-cream hover:text-espresso"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{ch.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Persistent Tip CTA Pill */}
          <button
            type="button"
            onClick={() => {
              if (cartItems.length === 0) return;
              openCheckout();
            }}
            className="nondo-pill-btn inline-flex items-center gap-1.5 bg-soft-yellow px-3.5 py-1.5 text-xs sm:text-sm font-bold text-espresso cursor-pointer shrink-0"
          >
            <span className="font-mono">
              {cartItems.length > 0 ? `₹${totalAmount}` : "Tip k10"}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {/* Full-Width Focused Page Content */}
      <main className="w-full flex-1 px-4 sm:px-6 lg:px-8 py-4 sm:py-6 pb-24 md:pb-8">
        {children}
      </main>

      {/* Free-Flowing Subtle Footer */}
      <footer className="hidden md:block py-4">
        <div className="w-full px-6 lg:px-8 flex items-center justify-between text-xs text-coffee">
          <p>
            <strong className="text-espresso">{CAFE_CONFIG.brandName}</strong> ·
            Help the panda wake up k10 · Direct UPI only
          </p>
          <p className="font-mono text-[11px]">
            UPI:{" "}
            <span className="text-espresso font-semibold">
              {CAFE_CONFIG.upiId}
            </span>
          </p>
        </div>
      </footer>

      {/* Mobile Bottom 5-Chapter Tab Dock */}
      <nav
        aria-label="Mobile chapters"
        className="md:hidden fixed inset-x-0 bottom-0 z-30 border-t-2 border-espresso bg-cream/95 backdrop-blur-md px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      >
        <div className="grid grid-cols-5 gap-1">
          {NAV_CHAPTERS.map((ch) => {
            const Icon = ch.icon;
            const active = pathname === ch.href;
            return (
              <Link
                key={ch.href}
                href={ch.href}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-bold transition-colors ${
                  active
                    ? "bg-espresso text-white"
                    : "text-coffee hover:bg-cream-dark"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{ch.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Global Direct UPI Tip Modal */}
      {checkoutOpen && cartItems.length > 0 && (
        <UpiCheckoutModal
          key={`${totalAmount}-${cartItems.length}`}
          open={checkoutOpen}
          onClose={closeCheckout}
          cartItems={cartItems}
          totalAmount={totalAmount}
          contextualMessage={contextualMessage}
          onAcknowledgeSupport={(amount, badgeLabel) =>
            addStamp(amount, badgeLabel)
          }
        />
      )}
    </div>
  );
}
