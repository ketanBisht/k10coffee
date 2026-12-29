"use client";

import React, { useState } from "react";
import { COFFEE_TIERS, type TierId } from "@/lib/coffee-data";
import { type WallEntry } from "@/lib/wall";
import { Pin, Plus, Trash2, Info, ChevronRight } from "lucide-react";

interface WallOfFameProps {
  entries: WallEntry[];
  defaultTierId: TierId | "custom";
  defaultAmount: number;
  onAddEntry: (entry: {
    nickname: string;
    message: string;
    tierId: TierId | "custom";
    tierLabel: string;
    amount: number;
    anonymous: boolean;
  }) => void;
  onDeleteEntry: (id: string) => void;
}

const NOTE_ROTATIONS = ["-rotate-1", "rotate-1", "-rotate-[0.6deg]"];
const NOTE_BG = ["bg-[#FFFDF5]", "bg-[#FAF2DE]", "bg-[#F0F4EC]"];

export function WallOfFame({
  entries,
  defaultTierId,
  defaultAmount,
  onAddEntry,
  onDeleteEntry,
}: WallOfFameProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [nickname, setNickname] = useState("");
  const [message, setMessage] = useState("");
  const [tierId, setTierId] = useState<TierId | "custom">(defaultTierId);
  const [anonymous, setAnonymous] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) {
      setError("Write a tiny funny note first.");
      return;
    }
    const chosenTier = COFFEE_TIERS.find((t) => t.id === tierId);
    onAddEntry({
      nickname: nickname.trim(),
      message: trimmed.slice(0, 140),
      tierId,
      tierLabel: chosenTier ? chosenTier.name : "Custom Blend",
      amount: chosenTier ? chosenTier.amount : defaultAmount,
      anonymous,
    });
    setNickname("");
    setMessage("");
    setAnonymous(false);
    setError(null);
    setFormOpen(false);
  };

  return (
    <section id="wall" className="scroll-mt-24 pt-3">
      <div className="nondo-card px-4 sm:px-6 pt-7 pb-6">
        <div className="nondo-label">
          <Pin className="h-4 w-4 text-caramel-dark" />
          <span>Wall of Fame</span>
          <span className="font-mono text-xs text-coffee font-semibold">
            {entries.length}
          </span>
          <ChevronRight className="h-3.5 w-3.5 text-coffee -ml-1" />
        </div>

        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <p className="text-xs sm:text-sm text-coffee max-w-md">
            Pin a funny note on your local preview wall. No fake supporters,
            never auto-posted after clicking pay.
          </p>

          <button
            type="button"
            onClick={() => setFormOpen((p) => !p)}
            className="nondo-pill-btn inline-flex items-center gap-1.5 bg-white px-3.5 py-2 text-xs font-bold text-espresso hover:bg-soft-yellow cursor-pointer shrink-0"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{formOpen ? "Close" : "Pin preview note"}</span>
          </button>
        </div>

        {/* Form */}
        {formOpen && (
          <form
            onSubmit={handleSubmit}
            className="mb-5 rounded-2xl border-2 border-espresso bg-cream p-4 space-y-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={nickname}
                disabled={anonymous}
                onChange={(e) => setNickname(e.target.value)}
                placeholder={anonymous ? "Anonymous Sipper" : "Nickname (optional)"}
                maxLength={32}
                className="w-full rounded-xl border-2 border-espresso bg-white px-3 py-2 text-sm outline-none disabled:opacity-50"
              />
              <select
                value={tierId}
                onChange={(e) => setTierId(e.target.value as TierId | "custom")}
                className="w-full rounded-xl border-2 border-espresso bg-white px-3 py-2 text-sm outline-none"
              >
                {COFFEE_TIERS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} (₹{t.amount})
                  </option>
                ))}
                <option value="custom">Custom Blend (₹{defaultAmount})</option>
              </select>
            </div>

            <textarea
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (error) setError(null);
              }}
              rows={2}
              maxLength={140}
              placeholder="Write a short funny note for Mochi's wall..."
              className="w-full rounded-xl border-2 border-espresso bg-white px-3 py-2 text-sm outline-none resize-none"
            />
            {error && (
              <p className="text-xs font-semibold text-caramel-dark">{error}</p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-espresso cursor-pointer">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(e) => setAnonymous(e.target.checked)}
                  className="accent-espresso h-4 w-4"
                />
                <span>Display anonymously</span>
              </label>

              <button
                type="submit"
                className="nondo-pill-btn inline-flex items-center gap-1.5 bg-espresso px-4 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                <Pin className="h-3.5 w-3.5" />
                <span>Pin note</span>
              </button>
            </div>
          </form>
        )}

        {/* Notes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {entries.map((entry, idx) => (
            <article
              key={entry.id}
              className={`relative rounded-2xl border-2 border-espresso p-3.5 shadow-[0px_3px_0px_#23201E] transition-transform hover:rotate-0 ${
                NOTE_ROTATIONS[idx % NOTE_ROTATIONS.length]
              } ${NOTE_BG[idx % NOTE_BG.length]}`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="rounded-full border border-espresso/20 bg-white px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-coffee">
                  Local Preview
                </span>
                <button
                  type="button"
                  onClick={() => onDeleteEntry(entry.id)}
                  aria-label="Remove preview note"
                  className="text-coffee/60 hover:text-espresso cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="font-hand text-xl leading-snug text-espresso">
                &ldquo;{entry.message}&rdquo;
              </p>
              <div className="mt-3 pt-2 border-t border-dashed border-espresso/15 flex items-center justify-between text-[11px]">
                <span className="font-semibold text-espresso truncate">
                  — {entry.nickname}
                </span>
                <span className="font-mono font-bold bg-soft-yellow border border-espresso rounded-full px-2 py-0.5 shrink-0">
                  {entry.tierLabel} · ₹{entry.amount}
                </span>
              </div>
            </article>
          ))}

          {entries.length === 0 && (
            <button
              type="button"
              onClick={() => setFormOpen(true)}
              className="sm:col-span-2 rounded-2xl border-2 border-dashed border-[#CFCAC2] bg-cream/70 hover:bg-cream p-6 text-center transition-colors cursor-pointer"
            >
              <p className="text-2xl mb-1">🐼📌</p>
              <p className="font-semibold text-sm text-espresso">
                Mochi&apos;s corkboard is waiting for its first preview note
              </p>
              <p className="text-xs text-coffee mt-0.5">
                No invented supporter names — tap here to test pinning one locally.
              </p>
            </button>
          )}
        </div>

        <p className="mt-4 text-[11px] text-coffee flex items-start gap-1.5 leading-relaxed">
          <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-caramel-dark" />
          <span>
            Entries are saved only in your browser as local previews. Ready to
            connect a real database via{" "}
            <code className="font-mono text-[10px]">lib/wall.ts</code>.
          </span>
        </p>
      </div>
    </section>
  );
}
