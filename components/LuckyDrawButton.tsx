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
    <div id="lucky" className="nondo-card px-4 sm:px-6 pt-7 pb-5 scroll-mt-24">
      <div className="nondo-label">
        <Dices className="h-4 w-4 text-caramel-dark" />
        <span>Mochi&apos;s Lucky Draw</span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="font-semibold text-base text-espresso">
            Can&apos;t decide how much to tip? Let Mochi roll the dice.
          </p>
          <p className="text-xs text-coffee mt-0.5">
            Purely for fun — never triggers any payment automatically.
          </p>
        </div>

        <button
          type="button"
          onClick={spin}
          disabled={spinning}
          className="nondo-pill-btn inline-flex items-center justify-center gap-2 bg-soft-yellow px-4 py-2.5 text-xs sm:text-sm font-bold text-espresso cursor-pointer disabled:opacity-75 shrink-0"
        >
          <Dices className={`h-4 w-4 ${spinning ? "animate-spin" : ""}`} />
          <span>
            {spinning
              ? "Mochi is shaking the dice..."
              : "Surprise me. I make questionable decisions 🎲"}
          </span>
        </button>
      </div>

      {(spinning || highlightIndex !== null) && (
        <div className="mt-4 grid grid-cols-4 sm:grid-cols-7 gap-2">
          {COFFEE_TIERS.map((tier, idx) => {
            const isHighlighted = highlightIndex === idx;
            const isWinner = !spinning && result?.tier.id === tier.id;
            return (
              <div
                key={tier.id}
                className={`flex flex-col items-center justify-center rounded-2xl border-2 px-1 py-2 text-center transition-all duration-150 ${
                  isWinner
                    ? "border-espresso bg-soft-yellow scale-105 shadow-[0px_3px_0px_#23201E]"
                    : isHighlighted
                    ? "border-espresso bg-espresso text-white scale-105"
                    : "border-[#E5E2DA] bg-cream opacity-65"
                }`}
              >
                <span className="font-mono text-xs font-bold">₹{tier.amount}</span>
                <span className="text-[10px] leading-tight mt-0.5 line-clamp-1 font-medium">
                  {tier.name}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {result && !spinning && (
        <div className="mt-4 flex flex-col sm:flex-row items-center gap-3 rounded-2xl border-2 border-espresso bg-cream p-3.5">
          <div className="shrink-0 animate-bob">
            <TierIllustration tierId={result.tier.id} className="w-12 h-12" />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <p className="font-bold text-espresso text-sm sm:text-base">
              {result.tier.name} ·{" "}
              <span className="font-mono">₹{result.tier.amount}</span>
            </p>
            <p className="text-xs text-coffee italic mt-0.5">
              &ldquo;{result.message}&rdquo;
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={spin}
              className="nondo-pill-btn inline-flex items-center gap-1 bg-white px-3 py-1.5 text-xs font-bold text-espresso cursor-pointer"
            >
              <RefreshCw className="h-3 w-3" />
              Again
            </button>
            <button
              type="button"
              onClick={() => onAcceptTier(result.tier, result.message)}
              className="nondo-pill-btn inline-flex items-center gap-1 bg-espresso px-3.5 py-1.5 text-xs font-bold text-white cursor-pointer"
            >
              <Check className="h-3 w-3" />
              Accept
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
