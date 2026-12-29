"use client";

import React from "react";
import { LOYALTY_MILESTONES } from "@/lib/coffee-data";
import { Repeat, Check, ChevronRight, ShieldAlert } from "lucide-react";

interface LoyaltyCardProps {
  stamps: number;
  lastStampedAt: number | null;
  onSelfStamp: () => void;
  onResetStamps: () => void;
}

/**
 * Inspired directly by nonDo's Habit Tracker card!
 * Displays circular completion checkboxes + rounded-square progress dot rows
 * for each loyalty milestone (1, 3, 5, 10, 20 stamps).
 */
export function LoyaltyCard({
  stamps,
  lastStampedAt,
  onSelfStamp,
  onResetStamps,
}: LoyaltyCardProps) {
  const totalSlots = 20;

  return (
    <section id="loyalty" className="scroll-mt-24 pt-3">
      <div className="nondo-card px-4 sm:px-6 pt-7 pb-5">
        <div className="nondo-label">
          <Repeat className="h-4 w-4 text-sage-dark" />
          <span>Loyalty Card</span>
          <span className="font-mono text-xs text-coffee font-semibold">
            {stamps}/{totalSlots}
          </span>
          <ChevronRight className="h-3.5 w-3.5 text-coffee -ml-1" />
        </div>

        {/* Habit-style milestone rows */}
        <div className="divide-y divide-[#ECE9E2]">
          {LOYALTY_MILESTONES.map((milestone, rowIdx) => {
            const unlocked = stamps >= milestone.stamps;
            const prevTarget =
              rowIdx === 0 ? 0 : LOYALTY_MILESTONES[rowIdx - 1].stamps;
            const range = milestone.stamps - prevTarget;
            const filledInRow = Math.max(
              0,
              Math.min(range, stamps - prevTarget)
            );
            // Display up to 7 crisp rounded-square dots per row like nonDo's S M T W T F S tracker
            const dotCount = Math.min(7, range);
            const dotsFilled = Math.round((filledInRow / range) * dotCount);

            return (
              <div
                key={milestone.stamps}
                className="flex items-start sm:items-center gap-3.5 py-3.5"
              >
                {/* Circular Checkbox */}
                <span
                  className={`mt-0.5 sm:mt-0 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                    unlocked
                      ? "border-espresso bg-espresso text-white"
                      : "border-[#C9C4BC] bg-white"
                  } ${
                    unlocked && lastStampedAt && stamps === milestone.stamps
                      ? "animate-stamp-pop"
                      : ""
                  }`}
                >
                  {unlocked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                </span>

                {/* Milestone title + rounded-square dots */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className={`font-semibold text-sm sm:text-[15px] ${
                        unlocked ? "text-espresso" : "text-espresso-soft"
                      }`}
                    >
                      {milestone.emoji} {milestone.title}
                    </p>
                    <span className="font-mono text-[11px] text-coffee shrink-0">
                      {milestone.stamps}{" "}
                      {milestone.stamps === 1 ? "stamp" : "stamps"}
                    </span>
                  </div>

                  {/* nonDo-style rounded-square dot strip */}
                  <div className="mt-2 flex items-center gap-1.5">
                    {Array.from({ length: dotCount }, (_, i) => {
                      const active = i < dotsFilled;
                      const isCurrent =
                        !unlocked && i === dotsFilled && filledInRow >= 0;
                      return (
                        <span
                          key={i}
                          className={`h-3.5 w-3.5 rounded-[5px] transition-all duration-300 ${
                            active
                              ? "bg-espresso"
                              : isCurrent
                              ? "border-[1.8px] border-espresso bg-white"
                              : "bg-[#EAE7E0]"
                          } ${
                            active && lastStampedAt && i === dotsFilled - 1
                              ? "animate-stamp-pop"
                              : ""
                          }`}
                        />
                      );
                    })}
                    <span className="ml-2 text-[11px] text-coffee truncate hidden sm:inline">
                      {unlocked ? milestone.perk : "Locked"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom action bar */}
        <div className="mt-4 pt-4 border-t border-dashed border-espresso/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-[11px] text-coffee flex items-start gap-1.5 leading-relaxed max-w-md">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0 mt-0.5 text-caramel-dark" />
            <span>
              Stamps are <strong>self-acknowledged</strong> and saved only in
              your browser&apos;s{" "}
              <code className="font-mono text-[10px]">localStorage</code> — not
              automatically verified payments.
            </span>
          </p>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onSelfStamp}
              className="nondo-pill-btn bg-sage px-4 py-2 text-xs font-bold text-white hover:bg-sage-dark cursor-pointer"
            >
              + Stamp card (I tipped!)
            </button>
            {stamps > 0 && (
              <button
                type="button"
                onClick={onResetStamps}
                className="rounded-full border border-espresso/25 px-3 py-2 text-xs font-semibold text-coffee hover:bg-cream cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
