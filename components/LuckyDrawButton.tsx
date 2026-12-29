"use client";

import React, { useState, useRef, useEffect } from "react";
import { COFFEE_TIERS, pickRandomMessage, type CoffeeTier } from "@/lib/coffee-data";
import { TierIllustration } from "./CoffeeIllustrations";
import { Dices, RefreshCw, Check } from "lucide-react";

interface LuckyDrawButtonProps {
  onAcceptTier: (tier: CoffeeTier, message: string) => void;
  onSpinStateChange?: (spinning: boolean) => void;
}

export function LuckyDrawButton({
  onAcceptTier,
  onSpinStateChange,
}: LuckyDrawButtonProps) {
  const [spinning, setSpinning] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState<number | null>(null);
  const [result, setResult] = useState<{ tier: CoffeeTier; message: string } | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    onSpinStateChange?.(true);
    setResult(null);

    const targetIndex = Math.floor(Math.random() * COFFEE_TIERS.length);
    const totalSteps = 14 + targetIndex;
    let step = 0;

    const tick = () => {
      const currentIdx = step % COFFEE_TIERS.length;
      setHighlightIndex(currentIdx);
      step += 1;

      if (step <= totalSteps) {
        const delay = 50 + Math.pow(step, 1.45) * 4;
        timerRef.current = window.setTimeout(tick, delay);
      } else {
        const chosen = COFFEE_TIERS[targetIndex];
        const msg = pickRandomMessage(chosen.contextualMessages);
        setHighlightIndex(targetIndex);
        setResult({ tier: chosen, message: msg });
        setSpinning(false);
        onSpinStateChange?.(false);
      }
    };

    tick();
  };

  return (
    <div id="lucky" className="nondo-card px-5 pt-7 pb-5 scroll-mt-24 space-y-4">
      <div className="nondo-label">
        <Dices className="h-4 w-4 text-caramel-dark" />
        <span>Lucky Draw</span>
      </div>

      <div className="space-y-1">
        <h3 className="font-semibold text-base text-espresso leading-snug">
          Can&apos;t decide how much to tip? Let the panda roll the dice.
        </h3>
        <p className="text-xs text-coffee leading-relaxed">
          Purely for fun — never triggers any payment automatically.
        </p>
      </div>

      <button
        type="button"
        onClick={spin}
        disabled={spinning}
        className="nondo-pill-btn w-full inline-flex items-center justify-center gap-2 bg-soft-yellow px-4 py-3 text-xs sm:text-sm font-bold text-espresso cursor-pointer disabled:opacity-75"
      >
        <Dices className={`h-4 w-4 shrink-0 ${spinning ? "animate-spin" : ""}`} />
        <span>
          {spinning
            ? "Rolling the coffee dice..."
            : "Surprise me. I make questionable decisions 🎲"}
        </span>
      </button>

      {/* Clean non-truncating pill grid */}
      {(spinning || highlightIndex !== null) && (
        <div className="flex flex-wrap gap-2">
          {COFFEE_TIERS.map((tier, idx) => {
            const isHighlighted = highlightIndex === idx;
            const isWinner = !spinning && result?.tier.id === tier.id;
            return (
              <div
                key={tier.id}
                className={`flex-1 min-w-[4.2rem] flex flex-col items-center justify-center rounded-xl border-2 px-2.5 py-2 text-center transition-all duration-150 ${
                  isWinner
                    ? "border-espresso bg-soft-yellow scale-105 shadow-[0px_3px_0px_#23201E]"
                    : isHighlighted
                    ? "border-espresso bg-espresso text-white scale-105"
                    : "border-[#E5E2DA] bg-cream text-espresso-soft opacity-70"
                }`}
              >
                <span className="font-mono text-sm font-bold leading-none">
                  ₹{tier.amount}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {result && !spinning && (
        <div className="rounded-2xl border-2 border-espresso bg-cream p-3.5 space-y-3">
          <div className="flex items-center gap-3">
            <div className="shrink-0 animate-bob rounded-xl border border-espresso/15 bg-white p-1">
              <TierIllustration tierId={result.tier.id} className="w-11 h-11" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-espresso text-sm sm:text-base leading-tight">
                {result.tier.name} ·{" "}
                <span className="font-mono">₹{result.tier.amount}</span>
              </p>
              <p className="text-xs text-coffee italic mt-0.5 leading-snug">
                &ldquo;{result.message}&rdquo;
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={spin}
              className="nondo-pill-btn inline-flex items-center justify-center gap-1.5 bg-white px-3 py-2 text-xs font-bold text-espresso cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Again
            </button>
            <button
              type="button"
              onClick={() => onAcceptTier(result.tier, result.message)}
              className="nondo-pill-btn inline-flex items-center justify-center gap-1.5 bg-espresso px-3 py-2 text-xs font-bold text-white cursor-pointer"
            >
              <Check className="h-3.5 w-3.5" />
              Add to Jar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
