"use client";

import React from "react";
import { CAFE_CONFIG } from "@/lib/config";
import { Flame, Sun, Moon, Info } from "lucide-react";

interface DailyCoffeeMeterProps {
  selfReportedInr: number;
  previewAddInr: number;
  stamps: number;
  personalityLabel: string;
  goalInr?: number;
}

/**
 * Inspired directly by nonDo's 3 crisp rounded stat cards (Now / Next / Someday)
 * paired with a clean animated "Today's caffeine mission" progress bar.
 */
export function DailyCoffeeMeter({
  selfReportedInr,
  previewAddInr,
  stamps,
  personalityLabel,
  goalInr = CAFE_CONFIG.dailyGoalInr,
}: DailyCoffeeMeterProps) {
  const safeGoal = Math.max(100, goalInr);
  const currentPct = Math.min(100, Math.round((selfReportedInr / safeGoal) * 100));
  const previewPct = Math.min(
    100,
    Math.round(((selfReportedInr + previewAddInr) / safeGoal) * 100)
  );
  const remaining = Math.max(0, safeGoal - selfReportedInr);

  return (
    <section aria-label="Daily coffee meter" className="space-y-4">
      {/* 3 nonDo-style Rounded Mini Stat Tiles */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
        <a
          href="#menu"
          className="nondo-card-soft flex flex-col justify-between p-3.5 sm:p-4 cursor-pointer"
        >
          <div className="flex items-start justify-between gap-1">
            <Flame className="h-5 w-5 sm:h-6 sm:w-6 text-caramel-dark" />
            <span className="font-mono text-lg sm:text-2xl font-bold text-espresso leading-none">
              {currentPct}%
            </span>
          </div>
          <span className="mt-2.5 text-xs sm:text-sm font-semibold text-espresso">
            Mission
          </span>
        </a>

        <a
          href="#loyalty"
          className="nondo-card-soft flex flex-col justify-between p-3.5 sm:p-4 cursor-pointer"
        >
          <div className="flex items-start justify-between gap-1">
            <Sun className="h-5 w-5 sm:h-6 sm:w-6 text-caramel" />
            <span className="font-mono text-lg sm:text-2xl font-bold text-espresso leading-none">
              {stamps}
            </span>
          </div>
          <span className="mt-2.5 text-xs sm:text-sm font-semibold text-espresso">
            Stamps
          </span>
        </a>

        <a
          href="#personality"
          className="nondo-card-soft flex flex-col justify-between p-3.5 sm:p-4 cursor-pointer"
        >
          <div className="flex items-start justify-between gap-1">
            <Moon className="h-5 w-5 sm:h-6 sm:w-6 text-sage-dark" />
            <span className="font-mono text-sm sm:text-lg font-bold text-espresso leading-none">
              ₹{remaining}
            </span>
          </div>
          <span className="mt-2.5 text-xs sm:text-sm font-semibold text-espresso">
            Goal Left
          </span>
        </a>
      </div>

      {personalityLabel && personalityLabel !== "Take Quiz" && (
        <div className="flex items-center justify-between gap-2 rounded-2xl border-2 border-espresso/15 bg-white px-4 py-2 text-xs">
          <span className="text-coffee font-medium">Your caffeine vibe:</span>
          <a
            href="#personality"
            className="font-bold text-espresso hover:text-caramel-dark truncate"
          >
            {personalityLabel} →
          </a>
        </div>
      )}

      {/* Slim, airy progress bar card */}
      <div className="nondo-card-soft px-4 sm:px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <h2 className="font-bold text-sm sm:text-base text-espresso">
            Today&apos;s caffeine mission
          </h2>
          <span className="font-mono text-xs font-semibold text-coffee">
            ₹{selfReportedInr} / ₹{safeGoal}
          </span>
        </div>

        <div className="relative h-4 w-full overflow-hidden rounded-full border-2 border-espresso bg-cream-dark">
          {previewAddInr > 0 && previewPct > currentPct && (
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-soft-yellow transition-all duration-500"
              style={{ width: `${previewPct}%` }}
            />
          )}
          <div
            className={`relative h-full rounded-full transition-all duration-700 ease-out meter-stripes ${
              currentPct >= 100 ? "bg-sage" : "bg-espresso"
            }`}
            style={{ width: `${Math.max(5, currentPct)}%` }}
          />
        </div>

        <div className="mt-2.5 flex items-start gap-1.5 text-[11px] text-coffee leading-relaxed">
          <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-caramel-dark" />
          <p>
            Illustrative demo baseline (₹{CAFE_CONFIG.demoBaselineInr}) + your
            self-reported local visits.{" "}
            <strong className="text-espresso">Not</strong> a verified payment
            total.
          </p>
        </div>
      </div>
    </section>
  );
}
