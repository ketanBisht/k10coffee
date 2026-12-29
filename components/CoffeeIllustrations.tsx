"use client";

import React from "react";
import type { PersonalityId, TierId } from "@/lib/coffee-data";

/**
 * Custom hand-drawn editorial SVG illustrations for each coffee tier.
 * Uses the café palette: Espresso (#30231D), Caramel (#C58B54), Soft Yellow (#F4D58D),
 * Sage (#768B68), Coffee Brown (#795548), Cream (#FFF8EE).
 */
export function TierIllustration({
  tierId,
  className = "w-14 h-14",
}: {
  tierId: TierId;
  className?: string;
}) {
  switch (tierId) {
    case "tiny-tip":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Tiny espresso shot & a single suspicious bean */}
          <ellipse cx="32" cy="52" rx="18" ry="4" fill="#E8C4B8" stroke="#30231D" strokeWidth="2" />
          <path
            d="M20 28h24l-3 18a4 4 0 0 1-4 3H27a4 4 0 0 1-4-3l-3-18Z"
            fill="#FFF8EE"
            stroke="#30231D"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M22 36h20l-2 9H24l-2-9Z" fill="#795548" />
          <path d="M43 32c5 0 6 7 0 8" stroke="#30231D" strokeWidth="2.5" strokeLinecap="round" />
          {/* Cute suspicious eyes */}
          <circle cx="28" cy="39" r="1.5" fill="#FFF8EE" />
          <circle cx="36" cy="39" r="1.5" fill="#FFF8EE" />
          <path d="M26 35l4 1M38 35l-4 1" stroke="#FFF8EE" strokeWidth="1.2" strokeLinecap="round" />
          {/* Steam puff */}
          <path d="M29 22c0-3 2-3 2-6" stroke="#C58B54" strokeWidth="2" strokeLinecap="round" className="animate-steam-1" />
          <path d="M36 23c0-3 2-3 2-6" stroke="#C58B54" strokeWidth="2" strokeLinecap="round" className="animate-steam-2" />
          {/* Single coffee bean floating */}
          <ellipse cx="48" cy="18" rx="4.5" ry="6" transform="rotate(25 48 18)" fill="#795548" stroke="#30231D" strokeWidth="1.8" />
          <path d="M49.5 13.5c-2 2.5-1 5-2.5 8.5" stroke="#30231D" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case "chai-break":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Terracotta cutting chai glass */}
          <ellipse cx="32" cy="53" rx="17" ry="4" fill="#F4D58D" stroke="#30231D" strokeWidth="2" />
          <path
            d="M21 22h22l-4 27a3 3 0 0 1-3 2.5H28a3 3 0 0 1-3-2.5l-4-27Z"
            fill="#C58B54"
            stroke="#30231D"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M22.5 29h19l-2.8 18h-13.4l-2.8-18Z" fill="#E6B27A" />
          <path d="M21 22h22" stroke="#30231D" strokeWidth="2.5" strokeLinecap="round" />
          {/* Cozy horizontal clay ridges */}
          <path d="M24 34h16M25 40h14" stroke="#30231D" strokeWidth="1.5" strokeOpacity="0.35" strokeLinecap="round" />
          {/* Steam curls */}
          <path d="M26 17c-2-3 2-5 0-8" stroke="#795548" strokeWidth="2" strokeLinecap="round" className="animate-steam-1" />
          <path d="M33 16c-2-3 2-5 0-8" stroke="#795548" strokeWidth="2" strokeLinecap="round" className="animate-steam-2" />
          <path d="M40 17c-2-3 2-5 0-8" stroke="#795548" strokeWidth="2" strokeLinecap="round" className="animate-steam-3" />
          {/* Tiny cardamom leaf */}
          <path d="M46 42c6-6 9-1 4 4-3 3-5 1-4-4Z" fill="#768B68" stroke="#30231D" strokeWidth="1.6" />
        </svg>
      );

    case "almost-coffee":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Paper takeaway cup with sleeve */}
          <path d="M20 22h24l-3.5 29a2 2 0 0 1-2 1.8h-13a2 2 0 0 1-2-1.8L20 22Z" fill="#FFF8EE" stroke="#30231D" strokeWidth="2.5" />
          <path d="M21.8 31h20.4l-1.5 11H23.3l-1.5-11Z" fill="#C58B54" stroke="#30231D" strokeWidth="2" />
          {/* Lid */}
          <rect x="17" y="16" width="30" height="6" rx="2.5" fill="#F4D58D" stroke="#30231D" strokeWidth="2.5" />
          <path d="M23 16l2-5h14l2 5" fill="#F4D58D" stroke="#30231D" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Heart/bean badge on sleeve */}
          <circle cx="32" cy="36.5" r="3.5" fill="#30231D" />
          <path d="M30 36.5c1.5-1 2.5 1 4 0" stroke="#FFF8EE" strokeWidth="1.2" strokeLinecap="round" />
          {/* Sparkles */}
          <path d="M49 20l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5L49 20Z" fill="#F4D58D" stroke="#30231D" strokeWidth="1.3" />
        </svg>
      );

    case "actual-coffee":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Classic house favorite ceramic mug with saucer and heart latte art */}
          <ellipse cx="32" cy="53" rx="22" ry="4.5" fill="#F4D58D" stroke="#30231D" strokeWidth="2.2" />
          <path
            d="M15 26h30v14c0 7.5-6 12-15 12s-15-4.5-15-12V26Z"
            fill="#FFF8EE"
            stroke="#30231D"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M45 29c7 0 8 11 0 12" stroke="#30231D" strokeWidth="2.5" strokeLinecap="round" />
          {/* Coffee surface */}
          <ellipse cx="30" cy="26" rx="15" ry="4" fill="#795548" stroke="#30231D" strokeWidth="2.2" />
          {/* Little cream heart on top */}
          <path d="M30 27.5s-3.5-2-3.5-3.2c0-1 1.2-1.5 2-.8L30 25l1.5-1.5c.8-.7 2-.2 2 .8 0 1.2-3.5 3.2-3.5 3.2Z" fill="#FFF8EE" />
          {/* Mug belly stripe */}
          <path d="M16 36h28" stroke="#C58B54" strokeWidth="4" />
          <path d="M16 36h28" stroke="#30231D" strokeWidth="1.2" strokeDasharray="3 3" />
          {/* Rising steam */}
          <path d="M23 19c-2-3 2-5 0-8" stroke="#C58B54" strokeWidth="2.2" strokeLinecap="round" className="animate-steam-1" />
          <path d="M30 18c-2-3 2-5 0-8" stroke="#C58B54" strokeWidth="2.2" strokeLinecap="round" className="animate-steam-2" />
          <path d="M37 19c-2-3 2-5 0-8" stroke="#C58B54" strokeWidth="2.2" strokeLinecap="round" className="animate-steam-3" />
        </svg>
      );

    case "developer-fuel":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Oversized coder mug with code brackets */}
          <ellipse cx="31" cy="54" rx="20" ry="3.5" fill="#768B68" fillOpacity="0.45" stroke="#30231D" strokeWidth="2" />
          <rect x="14" y="22" width="31" height="29" rx="5" fill="#768B68" stroke="#30231D" strokeWidth="2.5" />
          <path d="M45 27h4a5 5 0 0 1 0 10h-4" stroke="#30231D" strokeWidth="2.5" strokeLinecap="round" />
          {/* Code glyph */}
          <path d="M24 33l-4 4 4 4M35 33l4 4-4 4M31 31l-3 12" stroke="#FFF8EE" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          {/* Lightning bolt */}
          <path d="M49 12l-5 8h4l-2 7 7-9h-4l2-6h-2Z" fill="#F4D58D" stroke="#30231D" strokeWidth="1.6" strokeLinejoin="round" />
          {/* Steam */}
          <path d="M23 17c-1.5-2.5 1.5-4.5 0-7" stroke="#30231D" strokeWidth="2" strokeLinecap="round" className="animate-steam-1" />
          <path d="M33 17c-1.5-2.5 1.5-4.5 0-7" stroke="#30231D" strokeWidth="2" strokeLinecap="round" className="animate-steam-2" />
        </svg>
      );

    case "ceo-of-caffeine":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Royal crown on a fancy espresso mug */}
          <path d="M18 18l4-8 6 5 4-7 4 7 6-5 4 8H18Z" fill="#F4D58D" stroke="#30231D" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="15" y="23" width="30" height="27" rx="6" fill="#30231D" stroke="#30231D" strokeWidth="2.2" />
          <path d="M45 29h4c3 0 4 8 0 10h-4" stroke="#30231D" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M16 34h28" stroke="#F4D58D" strokeWidth="4.5" />
          <circle cx="30" cy="43" r="3" fill="#C58B54" />
          {/* Little necktie/share badge */}
          <path d="M27 34l3 6 3-6" fill="#FFF8EE" />
          <ellipse cx="30" cy="54" rx="20" ry="3.5" fill="#C58B54" stroke="#30231D" strokeWidth="2" />
        </svg>
      );

    case "absolute-legend":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Golden trophy-shaped coffee vessel with stars */}
          <path d="M19 18h26v14c0 9-6 14-13 14s-13-5-13-14V18Z" fill="#F4D58D" stroke="#30231D" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M19 22h-5c0 8 3 12 6 12M45 22h5c0 8-3 12-6 12" stroke="#30231D" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="28" y="46" width="8" height="6" fill="#C58B54" stroke="#30231D" strokeWidth="2" />
          <rect x="20" y="51" width="24" height="5" rx="2" fill="#30231D" />
          {/* Star emblem */}
          <path d="M32 24l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7L32 24Z" fill="#FFF8EE" stroke="#30231D" strokeWidth="1.6" strokeLinejoin="round" />
          {/* Floating sparkles */}
          <circle cx="13" cy="12" r="2.2" fill="#C58B54" />
          <circle cx="52" cy="14" r="2.5" fill="#768B68" />
          <path d="M32 8v5" stroke="#C58B54" strokeWidth="2" strokeLinecap="round" className="animate-steam-1" />
        </svg>
      );
  }
}

/**
 * Interactive Coffee Cup that fills dynamically based on selected tier amount.
 */
export function InteractiveCoffeeCup({
  fillPercent,
  label,
  amount,
}: {
  fillPercent: number;
  label: string;
  amount: number;
}) {
  const clamped = Math.max(12, Math.min(100, fillPercent));
  // Coffee fill rect inside viewBox mug: y from 32 (full) to 98 (empty), height 66
  const fillHeight = (clamped / 100) * 62;
  const fillY = 98 - fillHeight;

  return (
    <div className="relative flex flex-col items-center">
      <svg viewBox="0 0 140 130" fill="none" className="w-36 h-32 md:w-44 md:h-40 drop-shadow-sm">
        <defs>
          <clipPath id="cup-interior-clip">
            <path d="M26 32h72v44c0 16-12 24-36 24s-36-8-36-24V32Z" />
          </clipPath>
        </defs>

        {/* Rising steam */}
        <path
          d="M44 24c-4-7 4-11 0-18"
          stroke="#C58B54"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="animate-steam-1"
        />
        <path
          d="M62 22c-4-7 4-11 0-18"
          stroke="#795548"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="animate-steam-2"
        />
        <path
          d="M80 24c-4-7 4-11 0-18"
          stroke="#C58B54"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="animate-steam-3"
        />

        {/* Saucer */}
        <ellipse cx="62" cy="109" rx="50" ry="10" fill="#F4D58D" stroke="#30231D" strokeWidth="3.5" />
        <ellipse cx="62" cy="106" rx="34" ry="5" fill="#E6C173" />

        {/* Mug Handle */}
        <path
          d="M96 42h10c12 0 14 28 0 30H94"
          stroke="#30231D"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M96 42h10c12 0 14 28 0 30H94"
          stroke="#FFF8EE"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Mug Outer Base */}
        <path
          d="M24 30h76v46c0 17-13 26-38 26S24 93 24 76V30Z"
          fill="#FFF8EE"
          stroke="#30231D"
          strokeWidth="3.5"
        />

        {/* Dynamic Coffee Fill */}
        <g clipPath="url(#cup-interior-clip)">
          <rect
            x="22"
            y={fillY}
            width="80"
            height={fillHeight + 10}
            fill="#795548"
            className="transition-all duration-700 ease-out"
          />
          {/* Rich crema top band */}
          <rect
            x="22"
            y={fillY}
            width="80"
            height="7"
            fill="#C58B54"
            className="transition-all duration-700 ease-out"
          />
          {/* Cute tiny foam dot */}
          <ellipse
            cx="62"
            cy={fillY + 18}
            rx="16"
            ry="3"
            fill="#FFF8EE"
            fillOpacity="0.16"
            className="transition-all duration-700 ease-out"
          />
        </g>

        {/* Glass highlight shine */}
        <path
          d="M34 40v30c0 8 4 13 8 15"
          stroke="#FFF8EE"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeOpacity="0.5"
        />

        {/* Re-stroke rim for crisp finish */}
        <ellipse cx="62" cy="31" rx="38" ry="6" fill="#FFF8EE" stroke="#30231D" strokeWidth="3.5" />
        <ellipse cx="62" cy="31" rx="33" ry="4" fill={clamped > 85 ? "#795548" : "#F5EAD9"} className="transition-colors duration-500" />
      </svg>
      <div className="mt-1 flex items-center gap-2 rounded-full border-2 border-espresso bg-soft-yellow px-3 py-0.5 text-xs font-mono font-semibold shadow-[2px_2px_0px_#30231D]">
        <span>{clamped}% full</span>
        <span>·</span>
        <span>{label}</span>
        <span>·</span>
        <span>₹{amount}</span>
      </div>
    </div>
  );
}

/**
 * Custom SVG illustrations for Caffeine Personality Quiz results.
 */
export function PersonalityIllustration({
  id,
  className = "w-24 h-24",
}: {
  id: PersonalityId;
  className?: string;
}) {
  const colors: Record<PersonalityId, string> = {
    "sleep-deprived-dev": "#768B68",
    "ceo-procrastination": "#F4D58D",
    "emotionally-unavailable-prog": "#795548",
    "caffeine-overlord": "#C58B54",
    "professional-overthinker": "#E8C4B8",
    "weekend-debugger": "#768B68",
  };
  const bg = colors[id];

  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      <circle cx="48" cy="48" r="40" fill={bg} fillOpacity="0.45" stroke="#30231D" strokeWidth="2.5" strokeDasharray="6 4" />
      {/* Base Cup Character */}
      <rect x="26" y="34" width="42" height="38" rx="10" fill="#FFF8EE" stroke="#30231D" strokeWidth="3" />
      <path d="M68 42h6c6 0 7 14 0 16h-6" stroke="#30231D" strokeWidth="3" strokeLinecap="round" />

      {/* Unique personality details */}
      {id === "sleep-deprived-dev" && (
        <>
          <circle cx="39" cy="50" r="3" fill="#30231D" />
          <circle cx="55" cy="50" r="3" fill="#30231D" />
          <path d="M35 55c2 2 5 2 8 0M51 55c2 2 5 2 8 0" stroke="#795548" strokeWidth="2" strokeLinecap="round" />
          <path d="M42 62h10" stroke="#30231D" strokeWidth="2.2" strokeLinecap="round" />
          <text x="68" y="28" fill="#30231D" fontSize="14" fontWeight="bold" fontFamily="monospace">z</text>
          <text x="76" y="20" fill="#795548" fontSize="11" fontWeight="bold" fontFamily="monospace">Z</text>
        </>
      )}

      {id === "ceo-procrastination" && (
        <>
          <path d="M32 34l6-12 9 7 9-7 6 12" fill="#F4D58D" stroke="#30231D" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="40" cy="50" r="2.5" fill="#30231D" />
          <circle cx="54" cy="50" r="2.5" fill="#30231D" />
          <path d="M40 60c4 4 10 4 14 0" stroke="#30231D" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="33" y="45" width="12" height="8" rx="2" stroke="#30231D" strokeWidth="2" fill="none" />
          <rect x="49" y="45" width="12" height="8" rx="2" stroke="#30231D" strokeWidth="2" fill="none" />
          <path d="M45 49h4" stroke="#30231D" strokeWidth="2" />
        </>
      )}

      {id === "emotionally-unavailable-prog" && (
        <>
          <path d="M35 49h10M49 49h10" stroke="#30231D" strokeWidth="3" strokeLinecap="round" />
          <path d="M41 61h12" stroke="#30231D" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M26 24c0-4 4-4 4-8M48 22c0-4 4-4 4-8" stroke="#795548" strokeWidth="2.5" strokeLinecap="round" className="animate-steam-1" />
        </>
      )}

      {id === "caffeine-overlord" && (
        <>
          <circle cx="39" cy="50" r="5" fill="#FFF8EE" stroke="#30231D" strokeWidth="2.5" />
          <circle cx="55" cy="50" r="5" fill="#FFF8EE" stroke="#30231D" strokeWidth="2.5" />
          <circle cx="39" cy="50" r="2" fill="#30231D" />
          <circle cx="55" cy="50" r="2" fill="#30231D" />
          <path d="M40 62c4-3 10-3 14 0" stroke="#30231D" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M49 12l-6 10h6l-3 9 9-11h-6l3-8h-3Z" fill="#F4D58D" stroke="#30231D" strokeWidth="2" strokeLinejoin="round" />
        </>
      )}

      {id === "professional-overthinker" && (
        <>
          <circle cx="39" cy="51" r="2.5" fill="#30231D" />
          <circle cx="55" cy="51" r="2.5" fill="#30231D" />
          <path d="M42 61c2-2 6-2 10 0" stroke="#30231D" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="72" cy="22" r="9" fill="#FFF8EE" stroke="#30231D" strokeWidth="2" />
          <text x="68" y="26" fill="#30231D" fontSize="13" fontWeight="bold">?</text>
          <circle cx="62" cy="30" r="3" fill="#FFF8EE" stroke="#30231D" strokeWidth="1.6" />
        </>
      )}

      {id === "weekend-debugger" && (
        <>
          <path d="M36 50c2-3 5-3 7 0M51 50c2-3 5-3 7 0" stroke="#30231D" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M39 59c5 6 11 6 16 0" stroke="#30231D" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="72" cy="22" r="7" fill="#F4D58D" stroke="#30231D" strokeWidth="2" />
          <path d="M72 11v2M72 31v2M61 22h2M81 22h2" stroke="#30231D" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
