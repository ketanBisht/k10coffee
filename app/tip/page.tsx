"use client";

import React from "react";
import Link from "next/link";
import { useWakeup } from "@/components/WakeupContext";
import { CoffeeMenu } from "@/components/CoffeeMenu";
import { LuckyDrawButton } from "@/components/LuckyDrawButton";
import { PandaMascot } from "@/components/PandaMascot";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function TipPage() {
  const {
    tierQuantities,
    customEnabled,
    customAmount,
    customQuantity,
    cartItems,
    totalAmount,
    contextualMessage,
    pandaMood,
    pandaWiggle,
    pandaSpeech,
    boopPanda,
    toggleTier,
    changeTierQty,
    addTierItem,
    toggleCustom,
    changeCustomAmount,
    changeCustomQty,
    clearCart,
    quickSurprise,
    openCheckout,
    setPandaMood,
    setPandaSpeech,
    showToast,
  } = useWakeup();

  return (
    <div className="space-y-6">
      {/* Compact Panda Guide Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-espresso bg-white px-4 py-3 shadow-[0px_3px_0px_#23201E]">
        <div className="flex items-center gap-3 min-w-0">
          <PandaMascot
            mood={pandaMood}
            wiggle={pandaWiggle}
            onBoop={boopPanda}
            tipTotal={totalAmount}
            className="w-12 h-12 shrink-0"
            showCup={false}
          />
          <div className="min-w-0">
            <span className="font-mono text-[10px] font-bold uppercase text-caramel-dark">
              Step 01 · Tip Jar
            </span>
            <p className="text-sm font-medium text-espresso truncate">
              &ldquo;{pandaSpeech}&rdquo;
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded-full border border-espresso/25 px-3 py-1.5 text-xs font-semibold text-coffee hover:bg-cream"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </Link>
          <Link
            href="/quiz"
            className="inline-flex items-center gap-1 rounded-full border-2 border-espresso bg-cream px-3 py-1.5 text-xs font-bold text-espresso hover:bg-soft-yellow"
          >
            Next: Quiz
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Main Tip Jar + Lucky Draw */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8">
          <CoffeeMenu
            tierQuantities={tierQuantities}
            customEnabled={customEnabled}
            customAmount={customAmount}
            customQuantity={customQuantity}
            cartItems={cartItems}
            totalAmount={totalAmount}
            contextualMessage={contextualMessage}
            pandaMood={pandaMood}
            onBoopPanda={boopPanda}
            onToggleTier={toggleTier}
            onChangeTierQty={changeTierQty}
            onToggleCustom={toggleCustom}
            onChangeCustomAmount={changeCustomAmount}
            onChangeCustomQty={changeCustomQty}
            onClearCart={clearCart}
            onQuickSurprise={quickSurprise}
            onProceedToPay={openCheckout}
          />
        </div>

        <div className="lg:col-span-4 space-y-5 lg:pt-3">
          <LuckyDrawButton
            onAcceptTier={(tier, msg) => {
              addTierItem(tier, msg);
              showToast(
                `Added ${tier.name} (₹${tier.amount})!`,
                "Adjust or remove anytime in the Tip Jar.",
                "🎲",
                "gold"
              );
            }}
            onSpinStateChange={(spinning) => {
              if (spinning) {
                setPandaMood("curious");
                setPandaSpeech("Rolling the giant coffee dice for k10...");
              }
            }}
          />

          <div className="nondo-card-soft p-4 bg-cream text-xs text-coffee space-y-1.5">
            <p className="font-bold text-espresso">How this works</p>
            <p>
              You&apos;re <strong>not</strong> buying drinks from a store —
              every rupee goes straight to k10&apos;s UPI so he can grab a real
              coffee.
            </p>
            <p>Zero gateways, zero fees, zero guilt.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
