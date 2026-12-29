"use client";

import React from "react";
import Link from "next/link";
import { useWakeup } from "@/components/WakeupContext";
import { LoyaltyCard } from "@/components/LoyaltyCard";
import { DailyCoffeeMeter } from "@/components/DailyCoffeeMeter";
import { PandaMascot } from "@/components/PandaMascot";
import { PERSONALITIES } from "@/lib/coffee-data";
import { CAFE_CONFIG } from "@/lib/config";
import { ArrowLeft, ArrowRight, Award } from "lucide-react";

export default function LoyaltyPage() {
  const {
    hydrated,
    cafeState,
    totalAmount,
    pandaMood,
    pandaWiggle,
    pandaSpeech,
    boopPanda,
    lastStampedAt,
    addStamp,
    resetStamps,
  } = useWakeup();

  const shortPersonality = cafeState.lastPersonalityId
    ? PERSONALITIES[cafeState.lastPersonalityId].title.replace(/^The /, "")
    : "Take Quiz";

  return (
    <div className="space-y-6">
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
              Step 03 · Loyalty Card
            </span>
            <p className="text-sm font-medium text-espresso truncate">
              &ldquo;{pandaSpeech}&rdquo;
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/quiz"
            className="inline-flex items-center gap-1 rounded-full border border-espresso/25 px-3 py-1.5 text-xs font-semibold text-coffee hover:bg-cream"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Quiz
          </Link>
          <Link
            href="/wall"
            className="inline-flex items-center gap-1 rounded-full border-2 border-espresso bg-cream px-3 py-1.5 text-xs font-bold text-espresso hover:bg-soft-yellow"
          >
            Next: Wall
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <LoyaltyCard
            stamps={cafeState.stamps}
            lastStampedAt={lastStampedAt}
            onSelfStamp={() => addStamp(0)}
            onResetStamps={resetStamps}
          />
        </div>

        <div className="lg:col-span-5 space-y-5 lg:pt-3">
          <DailyCoffeeMeter
            selfReportedInr={cafeState.selfReportedTodayInr}
            previewAddInr={totalAmount}
            stamps={cafeState.stamps}
            personalityLabel={shortPersonality}
            goalInr={CAFE_CONFIG.dailyGoalInr}
          />

          <div className="nondo-card-soft p-4 space-y-2">
            <p className="font-bold text-sm text-espresso flex items-center gap-1.5">
              <Award className="h-4 w-4 text-caramel-dark" />
              Unlocked Badges
            </p>
            {hydrated && cafeState.unlockedBadges.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {cafeState.unlockedBadges.map((b) => (
                  <span
                    key={b}
                    className="rounded-full border border-espresso bg-soft-yellow px-2.5 py-1 text-xs font-semibold text-espresso"
                  >
                    {b}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs text-coffee">
                No badges yet! Boop the panda 7× or claim a thank-you badge after
                tipping.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
