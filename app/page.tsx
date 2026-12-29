"use client";

import React from "react";
import Link from "next/link";
import { useWakeup } from "@/components/WakeupContext";
import { PandaMascot } from "@/components/PandaMascot";
import { DailyCoffeeMeter } from "@/components/DailyCoffeeMeter";
import { PERSONALITIES } from "@/lib/coffee-data";
import { CAFE_CONFIG } from "@/lib/config";
import {
  ArrowRight,
  Coffee,
  Sparkles,
  Repeat,
  Pin,
  Zap,
  Award,
} from "lucide-react";

const CHAPTER_CARDS = [
  {
    href: "/tip",
    step: "01",
    title: "Pick a Tip for k10",
    desc: "Mix & match ₹21 to ₹999 or roll the lucky dice.",
    icon: Coffee,
    bg: "bg-[#FFF9ED]",
  },
  {
    href: "/quiz",
    step: "02",
    title: "Caffeine Quiz (Free)",
    desc: "4 funny questions to find your caffeine vibe.",
    icon: Sparkles,
    bg: "bg-[#F3F6EF]",
  },
  {
    href: "/loyalty",
    step: "03",
    title: "Loyalty Punch Card",
    desc: "Self-acknowledged stamps & milestone badges.",
    icon: Repeat,
    bg: "bg-[#FAF6EC]",
  },
  {
    href: "/wall",
    step: "04",
    title: "Wall of Fame",
    desc: "Pin a funny preview note to k10's corkboard.",
    icon: Pin,
    bg: "bg-[#FBF0EC]",
  },
];

export default function HomePage() {
  const {
    hydrated,
    cafeState,
    isReturning,
    pandaMood,
    pandaWiggle,
    pandaSpeech,
    boopPanda,
    wakePokes,
    pokeK10,
    totalAmount,
  } = useWakeup();

  const wakePct = Math.min(100, wakePokes * 20);
  const shortPersonality = cafeState.lastPersonalityId
    ? PERSONALITIES[cafeState.lastPersonalityId].title.replace(/^The /, "")
    : "Take Quiz";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left Hero Mission Card */}
      <section className="lg:col-span-7 nondo-card p-6 sm:p-8 flex flex-col justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <div className="shrink-0 animate-bob">
            <PandaMascot
              mood={pandaMood}
              wiggle={pandaWiggle}
              onBoop={boopPanda}
              tipTotal={totalAmount}
              className="w-36 h-36 sm:w-44 sm:h-44"
              showCup
            />
          </div>

          <div className="flex-1 text-center sm:text-left min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-espresso bg-soft-yellow px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase mb-2.5">
              <Sparkles className="h-3 w-3" />
              {hydrated && isReturning
                ? `Welcome back · Visit #${cafeState.visitCount}`
                : "Mission Briefing"}
            </span>

            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight text-espresso leading-[1.08]">
              Help me wake up{" "}
              <span className="italic text-caramel-dark">k10</span> with coffee.
            </h1>

            <div className="mt-3 rounded-2xl border-2 border-espresso bg-cream px-4 py-2.5 text-sm font-medium text-espresso shadow-[0px_2px_0px_#23201E]">
              &ldquo;{pandaSpeech}&rdquo;
            </div>
          </div>
        </div>

        {/* Playful Interactive Wake-Up Poke Bar */}
        <div className="rounded-2xl border-2 border-espresso/15 bg-cream p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs font-bold text-espresso">
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-caramel-dark" />
              k10&apos;s Wake-Up Energy (poke test)
            </span>
            <span className="font-mono text-coffee">{wakePct}%</span>
          </div>

          <div className="h-3.5 w-full overflow-hidden rounded-full border-2 border-espresso bg-white">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                wakePct >= 100 ? "bg-sage" : "bg-caramel"
              }`}
              style={{ width: `${Math.max(4, wakePct)}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={pokeK10}
              className="nondo-pill-btn inline-flex items-center gap-1.5 bg-soft-yellow px-4 py-2.5 text-xs sm:text-sm font-bold text-espresso cursor-pointer"
            >
              <Zap className="h-4 w-4" />
              <span>
                {wakePokes >= 5
                  ? "Still sleepy! Send coffee"
                  : `Poke k10 (${wakePokes}/5)`}
              </span>
            </button>

            <Link
              href="/tip"
              className="nondo-pill-btn flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 bg-espresso px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-espresso-soft"
            >
              <span>Help Wake Up k10</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Badges if unlocked */}
        {hydrated && cafeState.unlockedBadges.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <Award className="h-3.5 w-3.5 text-coffee" />
            {cafeState.unlockedBadges.map((b) => (
              <span
                key={b}
                className="rounded-full border border-espresso/25 bg-soft-yellow/60 px-2.5 py-0.5 font-semibold text-espresso"
              >
                {b}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Right Column: Stats + 4 Guided Chapter Cards */}
      <div className="lg:col-span-5 flex flex-col gap-5">
        <DailyCoffeeMeter
          selfReportedInr={cafeState.selfReportedTodayInr}
          previewAddInr={totalAmount}
          stamps={cafeState.stamps}
          personalityLabel={shortPersonality}
          goalInr={CAFE_CONFIG.dailyGoalInr}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CHAPTER_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className={`nondo-card-soft p-4 flex flex-col justify-between gap-3 ${card.bg}`}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-espresso bg-white">
                    <Icon className="h-4 w-4 text-espresso" />
                  </span>
                  <span className="font-mono text-[10px] font-bold text-coffee">
                    STEP {card.step}
                  </span>
                </div>
                <div>
                  <h2 className="font-bold text-sm text-espresso flex items-center justify-between gap-1">
                    <span>{card.title}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-coffee shrink-0" />
                  </h2>
                  <p className="text-[11px] text-coffee mt-0.5 leading-snug">
                    {card.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
