"use client";

import React, { useEffect, useState } from "react";

/**
 * Subtle decorative coffee cup cursor accent on desktop pointers.
 * Does NOT replace the native cursor so accessibility & precision remain intact.
 */
export function CursorAccent() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };
    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 hidden md:block transition-transform duration-150 ease-out"
      style={{
        transform: `translate3d(${pos.x + 14}px, ${pos.y + 14}px, 0)`,
      }}
    >
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-cream/85 border border-espresso/40 text-[10px] shadow-sm backdrop-blur-[1px]">
        ☕
      </span>
    </div>
  );
}
