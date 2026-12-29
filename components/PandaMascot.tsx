"use client";

import React from "react";

export type PandaMood =
  | "sleepy"
  | "curious"
  | "happy"
  | "hyped"
  | "celebrating"
  | "booped";

interface PandaMascotProps {
  mood?: PandaMood;
  className?: string;
  onBoop?: () => void;
  showCup?: boolean;
  wiggle?: boolean;
  tipTotal?: number;
}

function getHaloColor(mood: PandaMood, tipTotal: number): string {
  if (mood === "celebrating" || tipTotal >= 501) return "#F5DDA0";
  if (mood === "hyped" || tipTotal >= 251) return "#E6C7A3";
  if (mood === "booped") return "#F3D3C8";
  if (mood === "happy" || tipTotal >= 150) return "#DDE6D5";
  if (mood === "curious" || tipTotal >= 49) return "#F2EFE8";
  return "#ECEAE4";
}

/**
 * Mochi the Panda Barista — upgraded expressive illustrated mascot with:
 * - Tilted barista beanie / beret & tiny green coffee-leaf sprig
 * - Caramel apron with stitched pocket
 * - Mood-reactive halo, dynamic floating props, expressive eyes & paws
 */
export function PandaMascot({
  mood = "happy",
  className = "w-32 h-32 sm:w-36 sm:h-36",
  onBoop,
  showCup = true,
  wiggle = false,
  tipTotal = 150,
}: PandaMascotProps) {
  const isInteractive = Boolean(onBoop);
  const halo = getHaloColor(mood, tipTotal);

  const svg = (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      className={`${className} ${wiggle ? "animate-panda-wiggle" : ""} overflow-visible`}
      aria-hidden="true"
    >
      {/* Warm shifting backdrop halo ring */}
      <circle
        cx="80"
        cy="86"
        r="58"
        fill={halo}
        className="transition-colors duration-500"
      />
      <circle
        cx="80"
        cy="86"
        r="58"
        stroke="#23201E"
        strokeWidth="1.5"
        strokeDasharray="6 6"
        strokeOpacity="0.2"
      />

      {/* Ambient floating mood accents */}
      {mood === "sleepy" && (
        <g fill="#6E655E" fontFamily="monospace" fontWeight="800">
          <text x="116" y="42" fontSize="15" className="animate-steam-1">z</text>
          <text x="128" y="28" fontSize="12" className="animate-steam-2">Z</text>
          <circle cx="28" cy="48" r="3" fill="#C9925A" opacity="0.5" />
        </g>
      )}

      {mood === "curious" && (
        <g>
          <circle cx="127" cy="36" r="11" fill="#FFFFFF" stroke="#23201E" strokeWidth="2.4" />
          <text x="122" y="42" fill="#C9925A" fontSize="16" fontWeight="900" fontFamily="sans-serif">?</text>
          <circle cx="114" cy="49" r="3" fill="#FFFFFF" stroke="#23201E" strokeWidth="2" />
        </g>
      )}

      {mood === "happy" && (
        <g>
          <path
            d="M28 46c0-4 6-7 8-2 2-5 8-2 8 2 0 5-8 10-8 10s-8-5-8-10Z"
            fill="#EFD0C6"
            stroke="#23201E"
            strokeWidth="2"
            strokeLinejoin="round"
            className="animate-bob"
          />
          <path d="M128 42l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5 2.5-5Z" fill="#F5DDA0" stroke="#23201E" strokeWidth="1.6" />
        </g>
      )}

      {mood === "hyped" && (
        <g>
          <path d="M128 22l-8 14h7l-3 11 11-15h-7l4-10h-4Z" fill="#F5DDA0" stroke="#23201E" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M32 28l-6 10h5l-2 9 9-12h-5l3-7h-4Z" fill="#F5DDA0" stroke="#23201E" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="24" cy="70" r="3.5" fill="#C9925A" stroke="#23201E" strokeWidth="1.8" />
          <circle cx="136" cy="74" r="3.5" fill="#7A8F6D" stroke="#23201E" strokeWidth="1.8" />
        </g>
      )}

      {mood === "celebrating" && (
        <g>
          <rect x="20" y="34" width="7" height="7" rx="2" transform="rotate(20 20 34)" fill="#C9925A" stroke="#23201E" strokeWidth="1.6" />
          <rect x="130" y="38" width="7" height="7" rx="2" transform="rotate(-18 130 38)" fill="#7A8F6D" stroke="#23201E" strokeWidth="1.6" />
          <circle cx="34" cy="24" r="4" fill="#F5DDA0" stroke="#23201E" strokeWidth="1.6" />
          <path d="M124 20l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2 2-4.5Z" fill="#EFD0C6" stroke="#23201E" strokeWidth="1.5" />
        </g>
      )}

      {mood === "booped" && (
        <g>
          <path d="M26 52l8-6M24 60l9-1" stroke="#C9925A" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M134 52l-8-6M136 60l-9-1" stroke="#C9925A" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M124 32c3 3 3 8 0 11" stroke="#23201E" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      )}

      {/* Ground shadow ellipse */}
      <ellipse cx="80" cy="144" rx="44" ry="8" fill="#23201E" opacity="0.1" />

      {/* Plump Body with tilt for playful energy */}
      <g transform={mood === "curious" ? "rotate(-3 80 100)" : mood === "booped" ? "scale(1.03,0.96) translate(-2.4,5)" : undefined}>
        {/* Left & Right Arms / Paws behind torso */}
        <path
          d={mood === "celebrating" ? "M44 102c-16-4-24-20-16-28 6-6 18 4 22 18" : "M46 105c-14 2-22 10-16 20 5 8 18 4 22-8"}
          fill="#23201E"
        />
        <path
          d={
            mood === "celebrating"
              ? "M116 102c16-4 24-20 16-28-6-6-18 4-22 18"
              : mood === "happy"
              ? "M114 102c14-10 22-4 20 8-2 10-14 12-22 4"
              : "M114 105c14 2 22 10 16 20-5 8-18 4-22-8"
          }
          fill="#23201E"
        />

        {/* Little cute pink paw pads when waving / celebrating */}
        {(mood === "celebrating" || mood === "happy") && (
          <circle cx={mood === "celebrating" ? "130" : "126"} cy={mood === "celebrating" ? "79" : "104"} r="3.5" fill="#EFD0C6" />
        )}
        {mood === "celebrating" && (
          <circle cx="30" cy="79" r="3.5" fill="#EFD0C6" />
        )}

        {/* Chubby white torso */}
        <path
          d="M44 114c0-20 15-30 36-30s36 10 36 30c0 17-12 28-36 28s-36-11-36-28Z"
          fill="#FFFFFF"
          stroke="#23201E"
          strokeWidth="3.5"
        />

        {/* Caramel Barista Apron with pocket */}
        <path
          d="M52 104h56l3 30c-7 6-18 8-31 8s-24-2-31-8l3-30Z"
          fill="#C9925A"
          stroke="#23201E"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Apron neck straps */}
        <path d="M58 96l2 10M102 96l-2 10" stroke="#23201E" strokeWidth="3.2" strokeLinecap="round" />
        {/* Apron front pocket + stitched coffee bean */}
        <rect
          x="65"
          y="117"
          width="30"
          height="16"
          rx="5"
          fill="#B67E47"
          stroke="#23201E"
          strokeWidth="2.2"
        />
        <ellipse cx="80" cy="125" rx="4" ry="5.2" transform="rotate(20 80 125)" fill="#23201E" />
        <path d="M81 121c-2 2.5-.8 5-2 8" stroke="#F5DDA0" strokeWidth="1.2" strokeLinecap="round" />

        {/* Ears (with twitch) */}
        <g className="animate-ear-twitch">
          <circle cx="48" cy="42" r="15" fill="#23201E" />
          <circle cx="48" cy="42" r="7" fill="#5C5550" />
        </g>
        <circle cx="112" cy="42" r="15" fill="#23201E" />
        <circle cx="112" cy="42" r="7" fill="#5C5550" />

        {/* Soft rounded Panda Head */}
        <ellipse
          cx="80"
          cy="70"
          rx="41"
          ry="33"
          fill="#FFFFFF"
          stroke="#23201E"
          strokeWidth="3.5"
        />
        {/* Subtle top head shine */}
        <path
          d="M57 46c8-4 18-6 28-5"
          stroke="#FAF9F6"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Tilted Barista Beret / Beanie with coffee leaf */}
        {mood === "celebrating" ? (
          <g>
            <path
              d="M64 38L80 10L96 38Z"
              fill="#F5DDA0"
              stroke="#23201E"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d="M70 28h20" stroke="#C9925A" strokeWidth="3" />
            <circle cx="80" cy="10" r="4.5" fill="#C9925A" stroke="#23201E" strokeWidth="2.2" />
          </g>
        ) : (
          <g transform="rotate(-12 66 36)">
            <ellipse
              cx="68"
              cy="34"
              rx="23"
              ry="10"
              fill="#7A8F6D"
              stroke="#23201E"
              strokeWidth="3"
            />
            <path
              d="M52 30c6-5 24-5 32 0"
              stroke="#97AD88"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="67" cy="23" r="3.5" fill="#23201E" />
          </g>
        )}

        {/* Dark eye patches */}
        <ellipse
          cx="62"
          cy="68"
          rx="12"
          ry="10.5"
          transform="rotate(-15 62 68)"
          fill="#23201E"
        />
        <ellipse
          cx="98"
          cy="68"
          rx="12"
          ry="10.5"
          transform="rotate(15 98 68)"
          fill="#23201E"
        />

        {/* Expressive Eyes */}
        <g className={mood === "happy" || mood === "curious" ? "animate-blink" : ""}>
          {mood === "sleepy" && (
            <>
              <path d="M56 70c3 3 8 3 11 0" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M93 70c3 3 8 3 11 0" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
            </>
          )}
          {mood === "booped" && (
            <>
              <path d="M57 65l7 3.5-7 3.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M103 65l-7 3.5 7 3.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            </>
          )}
          {mood === "celebrating" && (
            <>
              <path d="M56 71c3-5 9-5 12 0" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M92 71c3-5 9-5 12 0" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
            </>
          )}
          {mood === "hyped" && (
            <>
              <circle cx="62" cy="68" r="5.5" fill="#F5DDA0" />
              <circle cx="98" cy="68" r="5.5" fill="#F5DDA0" />
              <path d="M62 63.5l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3 1.3-3.2Z" fill="#23201E" />
              <path d="M98 63.5l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3 1.3-3.2Z" fill="#23201E" />
            </>
          )}
          {(mood === "happy" || mood === "curious") && (
            <>
              <circle cx="62" cy="67" r="4.5" fill="#FFFFFF" />
              <circle cx="98" cy="67" r="4.5" fill="#FFFFFF" />
              <circle cx="63.5" cy="66" r="2" fill="#23201E" />
              <circle cx="99.5" cy="66" r="2" fill="#23201E" />
              <circle cx="60.5" cy="65" r="1.4" fill="#FFFFFF" />
              <circle cx="96.5" cy="65" r="1.4" fill="#FFFFFF" />
            </>
          )}
        </g>

        {/* Warm rosy cheeks */}
        <ellipse cx="48" cy="79" rx="7" ry="4" fill="#EFD0C6" opacity={mood === "booped" || mood === "celebrating" ? "0.95" : "0.75"} />
        <ellipse cx="112" cy="79" rx="7" ry="4" fill="#EFD0C6" opacity={mood === "booped" || mood === "celebrating" ? "0.95" : "0.75"} />

        {/* Cute button nose */}
        <ellipse cx="80" cy="76" rx="5.5" ry="3.8" fill="#23201E" />
        <ellipse cx="78.5" cy="74.8" rx="1.6" ry="1" fill="#FFFFFF" opacity="0.55" />

        {/* Mouth */}
        {mood === "hyped" || mood === "celebrating" ? (
          <path
            d="M72 83c3 7 13 7 16 0Z"
            fill="#EFD0C6"
            stroke="#23201E"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        ) : mood === "booped" ? (
          <path
            d="M74 84c2-2 4-2 6 0 2-2 4-2 6 0"
            stroke="#23201E"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        ) : mood === "curious" ? (
          <circle cx="80" cy="85" r="3" fill="#23201E" />
        ) : (
          <path
            d="M72 82.5c3 4 5.5 4 8 0 2.5 4 5 4 8 0"
            stroke="#23201E"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Steaming Takeaway Coffee Cup held in front paw */}
        {showCup && (
          <g transform="translate(10, 96)">
            {/* Steam */}
            <path d="M16 -2c-2-4 2-6 0-10" stroke="#C9925A" strokeWidth="2.2" strokeLinecap="round" className="animate-steam-1" />
            <path d="M24 -4c-2-4 2-6 0-10" stroke="#7A8F6D" strokeWidth="2" strokeLinecap="round" className="animate-steam-2" />
            {/* Cup body */}
            <path d="M8 6h24l-3 24a3 3 0 0 1-3 2.5H14a3 3 0 0 1-3-2.5L8 6Z" fill="#FFFFFF" stroke="#23201E" strokeWidth="2.8" strokeLinejoin="round" />
            {/* Cup sleeve */}
            <path d="M9.6 14h20.8l-1.4 10H11L9.6 14Z" fill="#F5DDA0" stroke="#23201E" strokeWidth="2" />
            {/* Lid */}
            <rect x="6" y="1" width="28" height="5.5" rx="2.5" fill="#23201E" />
            {/* Little heart on sleeve */}
            <circle cx="20" cy="19" r="2.6" fill="#C9925A" />
            {/* Black paw hugging cup */}
            <ellipse cx="10" cy="21" rx="7" ry="5.5" fill="#23201E" />
          </g>
        )}
      </g>
    </svg>
  );

  if (!isInteractive) return svg;

  return (
    <button
      type="button"
      onClick={onBoop}
      title="Boop Mochi's nose!"
      aria-label="Boop Mochi the panda barista"
      className="cursor-pointer focus:outline-none transition-transform active:scale-95 hover:scale-105"
    >
      {svg}
    </button>
  );
}

/**
 * Peeking panda wearing the sage barista beret right on top of the Tip Jar card.
 */
export function PeekingPanda({
  mood = "curious",
  onBoop,
}: {
  mood?: PandaMood;
  onBoop?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onBoop}
      aria-label="Tap Mochi peeking over the tip jar"
      title="Tap Mochi!"
      className="group relative flex flex-col items-center cursor-pointer focus:outline-none"
    >
      <svg
        viewBox="0 0 96 58"
        fill="none"
        className="w-20 h-12 sm:w-24 sm:h-14 transition-transform group-hover:-translate-y-1"
      >
        {/* Ears */}
        <circle cx="24" cy="24" r="10.5" fill="#23201E" />
        <circle cx="72" cy="24" r="10.5" fill="#23201E" />
        {/* Head */}
        <path
          d="M17 54c0-21 13-32 31-32s31 11 31 32"
          fill="#FFFFFF"
          stroke="#23201E"
          strokeWidth="3.2"
        />
        {/* Sage barista beret */}
        <g transform="rotate(-10 40 16)">
          <ellipse cx="42" cy="18" rx="16" ry="7" fill="#7A8F6D" stroke="#23201E" strokeWidth="2.6" />
          <circle cx="41" cy="10" r="2.8" fill="#23201E" />
        </g>
        {/* Eye patches */}
        <ellipse cx="36" cy="40" rx="8.5" ry="7" transform="rotate(-12 36 40)" fill="#23201E" />
        <ellipse cx="60" cy="40" rx="8.5" ry="7" transform="rotate(12 60 40)" fill="#23201E" />
        {/* Eyes */}
        {mood === "booped" ? (
          <>
            <path d="M33 39l5 2-5 2" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M63 39l-5 2 5 2" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : mood === "sleepy" ? (
          <>
            <path d="M32 40c2 2 5 2 7 0" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M57 40c2 2 5 2 7 0" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="36" cy="39" r="3" fill="#FFFFFF" />
            <circle cx="60" cy="39" r="3" fill="#FFFFFF" />
            <circle cx="36.8" cy="38.5" r="1.2" fill="#23201E" />
            <circle cx="60.8" cy="38.5" r="1.2" fill="#23201E" />
          </>
        )}
        {/* Nose & blush */}
        <ellipse cx="48" cy="45" rx="4" ry="2.8" fill="#23201E" />
        <ellipse cx="25" cy="48" rx="4.5" ry="2.6" fill="#EFD0C6" />
        <ellipse cx="71" cy="48" rx="4.5" ry="2.6" fill="#EFD0C6" />
        {/* Paws gripping border */}
        <ellipse cx="25" cy="53" rx="8.5" ry="5" fill="#23201E" />
        <ellipse cx="71" cy="53" rx="8.5" ry="5" fill="#23201E" />
      </svg>
    </button>
  );
}
