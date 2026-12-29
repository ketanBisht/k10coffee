"use client";

import React, { useState } from "react";
import {
  QUIZ_QUESTIONS,
  PERSONALITIES,
  type PersonalityId,
  COFFEE_TIERS,
  type CoffeeTier,
} from "@/lib/coffee-data";
import { PersonalityIllustration } from "./CoffeeIllustrations";
import { Share2, RotateCcw, Sparkles, Check, Coffee, ChevronRight } from "lucide-react";

interface PersonalityQuizProps {
  savedPersonalityId: PersonalityId | null;
  onComplete: (id: PersonalityId) => void;
  onSelectRecommendedTier: (tier: CoffeeTier) => void;
  onNotify: (
    title: string,
    body?: string,
    emoji?: string,
    tone?: "warm" | "sage" | "gold"
  ) => void;
}

export function PersonalityQuiz({
  savedPersonalityId,
  onComplete,
  onSelectRecommendedTier,
  onNotify,
}: PersonalityQuizProps) {
  const [step, setStep] = useState<number>(
    savedPersonalityId ? QUIZ_QUESTIONS.length : 0
  );
  const [answers, setAnswers] = useState<PersonalityId[]>([]);
  const [calculating, setCalculating] = useState(false);
  const [resultId, setResultId] = useState<PersonalityId | null>(
    savedPersonalityId
  );
  const [shared, setShared] = useState(false);

  const handleAnswer = (personalityId: PersonalityId) => {
    const nextAnswers = [...answers, personalityId];
    setAnswers(nextAnswers);

    if (step + 1 < QUIZ_QUESTIONS.length) {
      setStep(step + 1);
    } else {
      setCalculating(true);
      window.setTimeout(() => {
        const counts = nextAnswers.reduce<Record<string, number>>((acc, id) => {
          acc[id] = (acc[id] || 0) + 1;
          return acc;
        }, {});
        const winner = (Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ??
          "sleep-deprived-dev") as PersonalityId;

        setResultId(winner);
        setCalculating(false);
        setStep(QUIZ_QUESTIONS.length);
        onComplete(winner);
      }, 850);
    }
  };

  const resetQuiz = () => {
    setAnswers([]);
    setResultId(null);
    setStep(0);
    setShared(false);
  };

  const handleShare = async () => {
    if (!resultId) return;
    const p = PERSONALITIES[resultId];
    const shareText = `My caffeine personality is "${p.title}" ☕ — ${p.subtitle}. Discover yours with Mochi at buyk10!`;
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";

    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: "My Caffeine Personality",
          text: shareText,
          url: shareUrl,
        });
        onNotify("Shared!", "Your friends have been warned.", "📣", "sage");
        return;
      }
    } catch {
      // Fallback to clipboard
    }

    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
        setShared(true);
        onNotify("Copied!", "Paste it anywhere you sip coffee.", "📋", "sage");
        window.setTimeout(() => setShared(false), 2500);
      }
    } catch {
      onNotify("Oops!", "Screenshot this card to share!", "📸", "warm");
    }
  };

  const currentQuestion = QUIZ_QUESTIONS[step];
  const result = resultId ? PERSONALITIES[resultId] : null;
  const recommendedTier = result
    ? COFFEE_TIERS.find((t) => t.id === result.recommendedTierId)
    : null;

  return (
    <section id="personality" className="scroll-mt-24 pt-3">
      <div className="nondo-card px-4 sm:px-6 pt-7 pb-6">
        <div className="nondo-label">
          <Sparkles className="h-4 w-4 text-caramel-dark" />
          <span>Caffeine Personality</span>
          <span className="font-mono text-xs text-coffee font-semibold">
            Free
          </span>
          <ChevronRight className="h-3.5 w-3.5 text-coffee -ml-1" />
        </div>

        <div className="mb-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-espresso">
            Discover your caffeine personality ☕
          </h2>
          <p className="text-xs sm:text-sm text-coffee mt-1">
            Mochi asks 4 ridiculous questions. No payment required, ever.
          </p>
        </div>

        {calculating && (
          <div className="py-10 flex flex-col items-center justify-center text-center gap-3">
            <div className="h-12 w-12 rounded-full border-4 border-cream-dark border-t-espresso animate-spin" />
            <p className="font-semibold text-espresso">
              Mochi is reading your coffee grounds...
            </p>
          </div>
        )}

        {!calculating && !result && currentQuestion && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              {QUIZ_QUESTIONS.map((q, idx) => (
                <div
                  key={q.id}
                  className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                    idx < step
                      ? "bg-sage"
                      : idx === step
                      ? "bg-espresso"
                      : "bg-[#EAE7E0]"
                  }`}
                />
              ))}
              <span className="font-mono text-[11px] font-bold text-coffee ml-1">
                {step + 1}/{QUIZ_QUESTIONS.length}
              </span>
            </div>

            <h3 className="font-semibold text-lg text-espresso">
              {currentQuestion.prompt}
            </h3>

            <div className="divide-y divide-[#ECE9E2] rounded-2xl border-2 border-espresso/15 bg-cream px-2">
              {currentQuestion.options.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => handleAnswer(opt.personalityId)}
                  className="group w-full flex items-center gap-3 py-3.5 px-2 text-left hover:bg-white/80 transition-colors cursor-pointer first:rounded-t-2xl last:rounded-b-2xl"
                >
                  <span className="h-5 w-5 rounded-full border-2 border-[#C9C4BC] bg-white group-hover:border-espresso group-hover:bg-soft-yellow transition-colors shrink-0" />
                  <span className="text-sm font-medium text-espresso">
                    {opt.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {!calculating && result && (
          <div className="rounded-2xl border-2 border-espresso bg-cream p-4 sm:p-5">
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <div className="shrink-0 animate-bob">
                <PersonalityIllustration
                  id={result.id}
                  className="w-24 h-24 sm:w-28 sm:h-28"
                />
              </div>

              <div className="flex-1 text-center sm:text-left">
                <span className="inline-flex items-center gap-1 rounded-full border border-espresso bg-soft-yellow px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase mb-1.5">
                  Mochi&apos;s Diagnosis
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-espresso">
                  {result.title}
                </h3>
                <p className="font-hand text-lg text-caramel-dark font-semibold">
                  {result.subtitle}
                </p>
                <p className="mt-2 text-sm text-espresso-soft leading-relaxed">
                  {result.description}
                </p>
                <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-coffee bg-white border border-espresso/15 rounded-full px-3 py-1">
                  <Coffee className="h-3.5 w-3.5 text-caramel-dark" />
                  <span>Usual order:</span>
                  <strong className="text-espresso">{result.drinkOrder}</strong>
                </p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-dashed border-espresso/15 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleShare}
                  className="nondo-pill-btn inline-flex items-center gap-1.5 bg-espresso px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  {shared ? (
                    <Check className="h-3.5 w-3.5 text-soft-yellow" />
                  ) : (
                    <Share2 className="h-3.5 w-3.5" />
                  )}
                  <span>{shared ? "Copied!" : "Share my personality"}</span>
                </button>
                <button
                  type="button"
                  onClick={resetQuiz}
                  className="nondo-pill-btn inline-flex items-center gap-1.5 bg-white px-3.5 py-2 text-xs font-bold text-espresso cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Retake</span>
                </button>
              </div>

              {recommendedTier && (
                <button
                  type="button"
                  onClick={() => onSelectRecommendedTier(recommendedTier)}
                  className="text-xs font-semibold text-coffee underline underline-offset-4 hover:text-espresso cursor-pointer"
                >
                  Match with {recommendedTier.name} (₹{recommendedTier.amount}) →
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
