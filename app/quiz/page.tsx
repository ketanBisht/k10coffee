"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useWakeup } from "@/components/WakeupContext";
import { PersonalityQuiz } from "@/components/PersonalityQuiz";
import { PandaMascot } from "@/components/PandaMascot";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function QuizPage() {
  const router = useRouter();
  const {
    cafeState,
    pandaMood,
    pandaWiggle,
    pandaSpeech,
    boopPanda,
    totalAmount,
    completePersonality,
    addTierItem,
    showToast,
  } = useWakeup();

  return (
    <div className="w-full space-y-6">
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
              Step 02 · Caffeine Personality
            </span>
            <p className="text-sm font-medium text-espresso truncate">
              &ldquo;{pandaSpeech}&rdquo;
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/tip"
            className="inline-flex items-center gap-1 rounded-full border border-espresso/25 px-3 py-1.5 text-xs font-semibold text-coffee hover:bg-cream"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Tip Jar
          </Link>
          <Link
            href="/loyalty"
            className="inline-flex items-center gap-1 rounded-full border-2 border-espresso bg-cream px-3 py-1.5 text-xs font-bold text-espresso hover:bg-soft-yellow"
          >
            Next: Loyalty
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <PersonalityQuiz
        savedPersonalityId={cafeState.lastPersonalityId}
        onComplete={completePersonality}
        onSelectRecommendedTier={(tier) => {
          addTierItem(tier);
          router.push("/tip");
        }}
        onNotify={showToast}
      />
    </div>
  );
}
