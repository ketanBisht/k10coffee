"use client";

import React, { useState } from "react";
import { COFFEE_TIERS, type CoffeeTier, type TierId } from "@/lib/coffee-data";
import { CAFE_CONFIG } from "@/lib/config";
import { TierIllustration } from "./CoffeeIllustrations";
import { PeekingPanda, type PandaMood } from "./PandaMascot";
import {
  Check,
  ChevronRight,
  Minus,
  Plus,
  Dices,
  ArrowRight,
  Sparkles,
  X,
} from "lucide-react";

export interface TipCartItem {
  id: TierId | "custom";
  name: string;
  unitAmount: number;
  quantity: number;
}

interface CoffeeMenuProps {
  tierQuantities: Partial<Record<TierId, number>>;
  customEnabled: boolean;
  customAmount: number;
  customQuantity: number;
  cartItems: TipCartItem[];
  totalAmount: number;
  contextualMessage: string;
  pandaMood: PandaMood;
  onBoopPanda: () => void;
  onToggleTier: (tier: CoffeeTier) => void;
  onChangeTierQty: (tier: CoffeeTier, nextQty: number) => void;
  onToggleCustom: () => void;
  onChangeCustomAmount: (amount: number) => void;
  onChangeCustomQty: (nextQty: number) => void;
  onClearCart: () => void;
  onQuickSurprise: () => void;
  onProceedToPay: () => void;
}

export function CoffeeMenu({
  tierQuantities,
  customEnabled,
  customAmount,
  customQuantity,
  cartItems,
  totalAmount,
  contextualMessage,
  pandaMood,
  onBoopPanda,
  onToggleTier,
  onChangeTierQty,
  onToggleCustom,
  onChangeCustomAmount,
  onChangeCustomQty,
  onClearCart,
  onQuickSurprise,
  onProceedToPay,
}: CoffeeMenuProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const selectedCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section id="menu" className="scroll-mt-24 pt-3">
      <div className="relative">
        {/* Peeking panda right on top border */}
        <div className="absolute -top-11 sm:-top-12 right-20 sm:right-24 z-10 pointer-events-auto">
          <PeekingPanda mood={pandaMood} onBoop={onBoopPanda} />
        </div>

        {/* Main nonDo-style Inbox Tip Jar card */}
        <div className="nondo-card px-3.5 sm:px-6 pt-7 pb-5">
          {/* Notched top-left label */}
          <div className="nondo-label">
            <span>☕</span>
            <span>Tip Jar</span>
            <span className="font-mono text-xs text-coffee font-semibold">
              {selectedCount > 0 ? `${selectedCount} picked` : COFFEE_TIERS.length}
            </span>
            <ChevronRight className="h-3.5 w-3.5 text-coffee -ml-1" />
          </div>

          {/* Top-right floating lucky button */}
          <button
            type="button"
            onClick={onQuickSurprise}
            title="Let Mochi add a random tip!"
            aria-label="Let Mochi add a random tip"
            className="nondo-pill-btn absolute -top-5 right-4 sm:right-5 z-20 flex h-11 w-14 items-center justify-center bg-white text-espresso hover:bg-soft-yellow cursor-pointer"
          >
            <Dices className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-caramel border border-espresso text-[9px] font-bold text-white">
              +
            </span>
          </button>

          <p className="text-xs text-coffee mb-3 px-1">
            Mix &amp; match as many as you like — tap to select, use{" "}
            <strong className="text-espresso">− / +</strong> for multiples.
          </p>

          {/* Responsive Tip Jar Grid: 1 col on mobile, 2 compact cols on md+ */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {COFFEE_TIERS.map((tier) => {
              const qty = tierQuantities[tier.id] ?? 0;
              const isSelected = qty > 0;
              const isFeatured = Boolean(tier.featured);
              const isHovered = hoveredId === tier.id;

              return (
                <div
                  key={tier.id}
                  onMouseEnter={() => setHoveredId(tier.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`group relative flex flex-col justify-between gap-2.5 p-3 rounded-2xl border-2 transition-all ${
                    isSelected
                      ? "border-espresso bg-[#FAF6EC] shadow-[0px_3px_0px_#23201E]"
                      : isFeatured
                      ? "border-caramel bg-[#FFF9ED] hover:border-espresso"
                      : "border-[#E6E2DA] bg-cream/60 hover:border-espresso/40 hover:bg-cream"
                  }`}
                >
                  {/* Floating bean on hover */}
                  {isHovered && (
                    <span
                      aria-hidden="true"
                      className="bean-float pointer-events-none absolute right-6 top-1 text-xs"
                    >
                      🫘
                    </span>
                  )}

                  {/* Row primary toggle area + top-right price */}
                  <div className="flex items-start gap-2.5 min-w-0">
                    <button
                      type="button"
                      onClick={() => onToggleTier(tier)}
                      aria-pressed={isSelected}
                      className="flex flex-1 items-start gap-2.5 text-left min-w-0 cursor-pointer"
                    >
                      {/* Circular Checkbox */}
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                          isSelected
                            ? "border-espresso bg-espresso text-white scale-105"
                            : "border-[#C9C4BC] bg-white group-hover:border-espresso"
                        }`}
                      >
                        {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                      </span>

                      {/* Illustration */}
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-espresso/10 bg-white transition-transform group-hover:scale-105">
                        <TierIllustration tierId={tier.id} className="h-8 w-8" />
                      </div>

                      {/* Text */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-semibold text-sm text-espresso leading-tight">
                            {tier.name}
                          </span>
                          {isFeatured && (
                            <span className="inline-flex items-center rounded-full border border-espresso bg-soft-yellow px-1.5 py-0.5 text-[9px] font-bold text-espresso leading-none">
                              ★ Fav
                            </span>
                          )}
                          {tier.badge && !isFeatured && (
                            <span className="rounded-full border border-espresso/20 bg-white px-1.5 py-0.5 text-[9px] font-semibold text-coffee leading-none">
                              {tier.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-coffee mt-0.5 leading-snug">
                          {tier.description}
                        </p>
                      </div>
                    </button>

                    {/* Price pill right-aligned on the top row (no hollow gap!) */}
                    <button
                      type="button"
                      onClick={() => onToggleTier(tier)}
                      className={`shrink-0 font-mono text-xs sm:text-sm font-bold px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                        isSelected
                          ? "border-espresso bg-soft-yellow text-espresso"
                          : "border-espresso/15 bg-white text-espresso"
                      }`}
                    >
                      ₹{isSelected ? tier.amount * qty : tier.amount}
                    </button>
                  </div>

                  {/* Stepper only appears cleanly when selected */}
                  {isSelected && (
                    <div className="flex items-center justify-between gap-2 pl-7 pt-1 border-t border-dashed border-espresso/15">
                      <span className="text-[10px] font-mono text-coffee">
                        ₹{tier.amount} × {qty}
                      </span>
                      <div className="inline-flex items-center rounded-full border-2 border-espresso bg-white overflow-hidden">
                        <button
                          type="button"
                          aria-label={`Remove one ${tier.name}`}
                          onClick={() => onChangeTierQty(tier, qty - 1)}
                          className="h-6 w-7 flex items-center justify-center hover:bg-cream cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[1.5rem] text-center font-mono text-xs font-bold">
                          {qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Add one more ${tier.name}`}
                          onClick={() =>
                            onChangeTierQty(
                              tier,
                              Math.min(CAFE_CONFIG.maxQuantity, qty + 1)
                            )
                          }
                          disabled={qty >= CAFE_CONFIG.maxQuantity}
                          className="h-6 w-7 flex items-center justify-center hover:bg-cream disabled:opacity-40 cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Custom Tip Card */}
            <div
              className={`flex flex-col justify-between gap-2.5 p-3 rounded-2xl border-2 border-dashed transition-all ${
                customEnabled
                  ? "border-solid border-espresso bg-[#FAF6EC] shadow-[0px_3px_0px_#23201E]"
                  : "border-[#CFCAC2] bg-cream/60"
              }`}
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <button
                  type="button"
                  aria-label="Toggle custom tip"
                  aria-pressed={customEnabled}
                  onClick={onToggleCustom}
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all cursor-pointer ${
                    customEnabled
                      ? "border-espresso bg-espresso text-white"
                      : "border-[#C9C4BC] bg-white hover:border-espresso"
                  }`}
                >
                  {customEnabled && <Check className="h-3 w-3 stroke-[3]" />}
                </button>

                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-espresso leading-tight">
                    Custom tip
                  </p>
                  <p className="text-[11px] text-coffee mt-0.5">
                    Any amount from ₹{CAFE_CONFIG.minCustomAmount}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pl-7">
                <div className="flex items-center rounded-lg border-2 border-espresso bg-white px-2 py-0.5">
                  <span className="font-mono text-xs font-bold text-coffee mr-1">
                    ₹
                  </span>
                  <input
                    type="number"
                    min={CAFE_CONFIG.minCustomAmount}
                    step={1}
                    value={customEnabled ? customAmount : ""}
                    placeholder="120"
                    onFocus={() => {
                      if (!customEnabled) onToggleCustom();
                    }}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (!customEnabled) onToggleCustom();
                      onChangeCustomAmount(
                        Number.isFinite(val) ? val : CAFE_CONFIG.minCustomAmount
                      );
                    }}
                    className="w-14 bg-transparent font-mono text-xs font-bold text-espresso outline-none text-right"
                  />
                </div>

                {customEnabled && (
                  <div className="inline-flex items-center rounded-full border-2 border-espresso bg-white overflow-hidden">
                    <button
                      type="button"
                      aria-label="Decrease custom tip count"
                      onClick={() => onChangeCustomQty(customQuantity - 1)}
                      className="h-7 w-7 flex items-center justify-center hover:bg-cream cursor-pointer"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="min-w-[1.6rem] text-center font-mono text-xs font-bold">
                      {customQuantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase custom tip count"
                      onClick={() =>
                        onChangeCustomQty(
                          Math.min(CAFE_CONFIG.maxQuantity, customQuantity + 1)
                        )
                      }
                      disabled={customQuantity >= CAFE_CONFIG.maxQuantity}
                      className="h-7 w-7 flex items-center justify-center hover:bg-cream disabled:opacity-40 cursor-pointer"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Live Itemized Summary & CTA */}
          <div className="mt-4 rounded-2xl border-2 border-espresso/15 bg-cream p-3.5 sm:p-4 space-y-3">
            {/* Mochi commentary */}
            <div className="flex items-start gap-2">
              <Sparkles className="h-4 w-4 text-caramel-dark shrink-0 mt-0.5" />
              <p className="text-sm text-espresso leading-snug">
                <span className="font-bold">Mochi says:</span>{" "}
                <span className="italic text-espresso-soft">
                  &ldquo;{contextualMessage}&rdquo;
                </span>
              </p>
            </div>

            {/* Selected chips */}
            {cartItems.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {cartItems.map((item) => (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-1 rounded-full border border-espresso/30 bg-white pl-2.5 pr-1 py-0.5 text-[11px] font-medium text-espresso"
                  >
                    <span>
                      {item.name} ×{item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => {
                        if (item.id === "custom") {
                          onToggleCustom();
                        } else {
                          const found = COFFEE_TIERS.find((t) => t.id === item.id);
                          if (found) onChangeTierQty(found, 0);
                        }
                      }}
                      className="rounded-full p-0.5 text-coffee hover:bg-cream-dark hover:text-espresso cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
                {cartItems.length > 1 && (
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-[11px] font-semibold text-coffee underline underline-offset-2 hover:text-espresso ml-1 cursor-pointer"
                  >
                    Clear all
                  </button>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-dashed border-espresso/15">
              <div>
                <span className="block text-[10px] font-mono uppercase text-coffee leading-none">
                  {cartItems.length === 0
                    ? "Pick at least 1 tip"
                    : `${selectedCount} item${selectedCount === 1 ? "" : "s"} selected`}
                </span>
                <span className="font-mono text-2xl font-bold text-espresso">
                  ₹{totalAmount}
                </span>
              </div>

              <button
                type="button"
                onClick={onProceedToPay}
                disabled={cartItems.length === 0}
                className="nondo-pill-btn inline-flex items-center justify-center gap-1.5 bg-espresso px-5 py-2.5 text-sm font-bold text-white hover:bg-espresso-soft cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed w-full sm:w-auto"
              >
                <span>Tip ₹{totalAmount} via UPI</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
