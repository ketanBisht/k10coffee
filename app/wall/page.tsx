"use client";

import React from "react";
import Link from "next/link";
import { useWakeup } from "@/components/WakeupContext";
import { WallOfFame } from "@/components/WallOfFame";
import { PandaMascot } from "@/components/PandaMascot";
import type { TierId } from "@/lib/coffee-data";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function WallPage() {
  const {
    wallEntries,
    tierQuantities,
    totalAmount,
    pandaMood,
    pandaWiggle,
    pandaSpeech,
    boopPanda,
    addWallEntry,
    removeWallEntry,
  } = useWakeup();

  const firstTierId =
    (Object.keys(tierQuantities)[0] as TierId | undefined) ?? "actual-coffee";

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
              Step 04 · Wall of Fame
            </span>
            <p className="text-sm font-medium text-espresso truncate">
              &ldquo;{pandaSpeech}&rdquo;
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/loyalty"
            className="inline-flex items-center gap-1 rounded-full border border-espresso/25 px-3 py-1.5 text-xs font-semibold text-coffee hover:bg-cream"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Loyalty
          </Link>
          <Link
            href="/tip"
            className="inline-flex items-center gap-1 rounded-full border-2 border-espresso bg-soft-yellow px-3 py-1.5 text-xs font-bold text-espresso"
          >
            Tip k10
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <WallOfFame
        entries={wallEntries}
        defaultTierId={firstTierId}
        defaultAmount={totalAmount || 150}
        onAddEntry={addWallEntry}
        onDeleteEntry={removeWallEntry}
      />
    </div>
  );
}
