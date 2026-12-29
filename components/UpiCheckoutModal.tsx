"use client";

import React, { useState, useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";
import { CAFE_CONFIG, buildUpiUri } from "@/lib/config";
import {
  APPRECIATION_BADGES,
  THANK_YOU_MESSAGES,
  pickRandomMessage,
} from "@/lib/coffee-data";
import type { TipCartItem } from "./CoffeeMenu";
import { PandaMascot } from "./PandaMascot";
import {
  X,
  Copy,
  Check,
  Smartphone,
  QrCode,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface UpiCheckoutModalProps {
  open: boolean;
  onClose: () => void;
  cartItems: TipCartItem[];
  totalAmount: number;
  contextualMessage: string;
  onAcknowledgeSupport: (amount: number, badgeLabel: string) => void;
}

export function UpiCheckoutModal({
  open,
  onClose,
  cartItems,
  totalAmount,
  contextualMessage,
  onAcknowledgeSupport,
}: UpiCheckoutModalProps) {
  const [phase, setPhase] = useState<"loading" | "pay" | "thanks">("loading");
  const [copied, setCopied] = useState(false);
  const [thankYouMessage, setThankYouMessage] = useState(THANK_YOU_MESSAGES[0]);
  const [badge, setBadge] = useState(APPRECIATION_BADGES[0]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => setPhase("pay"), 500);
    return () => window.clearTimeout(t);
  }, [open, totalAmount]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const summaryTitle =
    cartItems.length === 1
      ? `${cartItems[0].name} ×${cartItems[0].quantity}`
      : `${cartItems.reduce((s, i) => s + i.quantity, 0)} tips combined`;

  const upiNote = `buyk10: ${cartItems
    .map((i) => `${i.name}x${i.quantity}`)
    .join(", ")}`;
  const upiUri = buildUpiUri(totalAmount, upiNote);

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(CAFE_CONFIG.upiId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSelfAcknowledge = () => {
    const pickedMsg = pickRandomMessage(THANK_YOU_MESSAGES);
    const pickedBadge =
      APPRECIATION_BADGES[Math.floor(Math.random() * APPRECIATION_BADGES.length)];
    setThankYouMessage(pickedMsg);
    setBadge(pickedBadge);
    setPhase("thanks");
    onAcknowledgeSupport(totalAmount, `${pickedBadge.emoji} ${pickedBadge.label}`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Direct UPI Tip Checkout"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-espresso/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-[28px] border-2 border-espresso bg-cream p-5 sm:p-7 shadow-[0px_8px_0px_#23201E]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close tip modal"
          className="absolute right-4 top-4 rounded-full border-2 border-espresso bg-white p-1.5 text-espresso hover:bg-soft-yellow transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Loading State */}
        {phase === "loading" && (
          <div className="py-10 flex flex-col items-center justify-center text-center gap-4">
            <div className="animate-bob">
              <PandaMascot mood="curious" className="w-24 h-24" tipTotal={totalAmount} />
            </div>
            <div>
              <p className="font-serif text-xl font-bold text-espresso">
                Mochi is printing your tip QR...
              </p>
              <p className="text-sm text-coffee mt-1">
                Preparing your ₹{totalAmount} direct UPI ticket.
              </p>
            </div>
          </div>
        )}

        {/* Payment Step */}
        {phase === "pay" && (
          <div className="space-y-4">
            <div className="pr-8">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-espresso bg-soft-yellow px-2.5 py-0.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase">
                <QrCode className="h-3 w-3" />
                Direct Tip · Zero Gateway
              </span>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-espresso">
                {summaryTitle}
              </h3>
              <p className="mt-1 text-sm text-coffee italic">
                &ldquo;{contextualMessage}&rdquo;
              </p>
            </div>

            {/* Itemized Tip Receipt */}
            <div className="rounded-2xl border-2 border-dashed border-espresso/30 bg-white px-4 py-3 space-y-1.5">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between text-xs sm:text-sm"
                >
                  <span className="text-espresso-soft truncate pr-2">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-mono font-semibold text-espresso shrink-0">
                    ₹{item.unitAmount * item.quantity}
                  </span>
                </div>
              ))}
              <div className="pt-2 mt-1 border-t border-espresso/15 flex items-center justify-between">
                <span className="text-xs font-mono uppercase font-bold text-coffee">
                  Total Tip to {CAFE_CONFIG.payeeName}
                </span>
                <span className="font-mono text-xl sm:text-2xl font-bold text-espresso">
                  ₹{totalAmount}
                </span>
              </div>
            </div>

            {/* QR + Mobile Intent */}
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 rounded-3xl border-2 border-espresso bg-white p-4 shadow-[0px_4px_0px_#23201E]">
              <div className="rounded-2xl border-2 border-espresso bg-white p-2.5 shrink-0">
                <QRCodeSVG
                  value={upiUri}
                  size={132}
                  level="M"
                  fgColor="#23201E"
                  bgColor="#FFFFFF"
                />
              </div>

              <div className="flex-1 w-full text-center sm:text-left space-y-3">
                <div>
                  <p className="font-bold text-espresso text-sm sm:text-base">
                    Scan on desktop or tap on mobile
                  </p>
                  <p className="text-xs text-coffee mt-0.5 leading-relaxed">
                    Works with GPay, PhonePe, Paytm, BHIM, or any UPI app.
                  </p>
                </div>

                {/* Copy UPI ID */}
                <div className="flex items-center gap-2 rounded-xl border border-espresso/25 bg-cream px-2.5 py-1.5">
                  <span className="font-mono text-xs font-semibold text-espresso truncate flex-1">
                    {CAFE_CONFIG.upiId}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyUpi}
                    className="inline-flex items-center gap-1 rounded-lg bg-white border border-espresso/20 px-2 py-1 text-[11px] font-bold text-espresso hover:bg-soft-yellow cursor-pointer shrink-0"
                  >
                    {copied ? (
                      <Check className="h-3 w-3 text-sage-dark" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>

                {/* Mobile UPI Intent */}
                <a
                  href={upiUri}
                  className="nondo-pill-btn w-full inline-flex items-center justify-center gap-2 bg-caramel px-4 py-2.5 text-sm font-bold text-white hover:bg-caramel-dark"
                >
                  <Smartphone className="h-4 w-4" />
                  Open UPI App (Mobile)
                </a>
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-2xl border border-dashed border-coffee/35 bg-parchment px-3.5 py-2.5 text-xs text-coffee">
              <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-sage-dark" />
              <p className="leading-relaxed">
                Opens your UPI app directly.{" "}
                <strong>No payment gateway</strong> and{" "}
                <strong>no automatic verification</strong>.
              </p>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={handleSelfAcknowledge}
                className="nondo-pill-btn flex-1 inline-flex items-center justify-center gap-2 bg-sage px-4 py-3 text-sm font-bold text-white hover:bg-sage-dark cursor-pointer"
              >
                <HeartHandshake className="h-4 w-4" />
                I sent the tip — grab my stamp!
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border-2 border-espresso/20 px-4 py-3 text-sm font-semibold text-coffee hover:bg-cream-dark cursor-pointer"
              >
                Later
              </button>
            </div>
          </div>
        )}

        {/* Celebratory Thank-You Step */}
        {phase === "thanks" && (
          <div className="relative overflow-hidden py-3 text-center space-y-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 flex justify-around"
            >
              {["☕", "✨", "🫘", "💛", "🎉", "🐼"].map((symbol, idx) => (
                <span
                  key={idx}
                  className="animate-confetti text-xl"
                  style={{ animationDelay: `${idx * 140}ms` }}
                >
                  {symbol}
                </span>
              ))}
            </div>

            <div className="flex justify-center pt-2 animate-bob">
              <PandaMascot mood="celebrating" className="w-32 h-32" tipTotal={totalAmount} />
            </div>

            <div>
              <span className="inline-flex items-center gap-1 rounded-full border border-espresso bg-sage text-white px-3 py-0.5 font-mono text-[10px] font-bold uppercase">
                <Sparkles className="h-3 w-3" />
                Thank-You Acknowledgement
              </span>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-espresso">
                Mochi is doing a happy dance!
              </h3>
              <p className="mt-1.5 font-serif italic text-base sm:text-lg text-espresso-soft max-w-md mx-auto">
                &ldquo;{thankYouMessage}&rdquo;
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              <div className="rounded-2xl border-2 border-espresso bg-white p-3.5">
                <span className="text-[10px] font-mono uppercase text-coffee">
                  Self-acknowledged tip
                </span>
                <p className="font-bold text-espresso mt-0.5 text-sm">
                  {summaryTitle}
                </p>
                <p className="font-mono text-base font-bold text-caramel-dark">
                  ₹{totalAmount}
                </p>
              </div>
              <div className="rounded-2xl border-2 border-espresso bg-soft-yellow/75 p-3.5">
                <span className="text-[10px] font-mono uppercase text-espresso/75">
                  Random Appreciation Badge
                </span>
                <p className="font-bold text-espresso mt-0.5 flex items-center gap-1.5 text-sm">
                  <span>{badge.emoji}</span>
                  <span>{badge.label}</span>
                </p>
                <p className="text-[11px] text-espresso/80">Saved on this device!</p>
              </div>
            </div>

            <div className="rounded-2xl border border-dashed border-coffee/40 bg-parchment px-4 py-2.5 text-xs text-coffee leading-relaxed">
              <strong className="text-espresso">Reminder:</strong> This is a
              voluntary thank-you acknowledgement, <strong>not</strong> automated
              payment confirmation. Added <strong>+1 stamp</strong> to your local
              loyalty card!
            </div>

            <button
              type="button"
              onClick={onClose}
              className="nondo-pill-btn w-full bg-espresso py-3 text-sm font-bold text-white hover:bg-espresso-soft cursor-pointer"
            >
              Back to Mochi&apos;s Tip Jar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
