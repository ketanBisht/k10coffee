"use client";

import React, { useEffect, useState, useRef, useCallback, useMemo } from "react";
import {
  COFFEE_TIERS,
  CUSTOM_TIER_MESSAGES,
  LOGO_MESSAGES,
  LOYALTY_MILESTONES,
  PERSONALITIES,
  pickRandomMessage,
  type CoffeeTier,
  type PersonalityId,
  type TierId,
} from "@/lib/coffee-data";
import { CAFE_CONFIG } from "@/lib/config";
import {
  DEFAULT_CAFE_STATE,
  getTodayKey,
  loadCafeState,
  saveCafeState,
  type CafeStorageState,
} from "@/lib/storage";
import {
  deleteWallEntry,
  loadWallEntries,
  saveWallEntry,
  type WallEntry,
} from "@/lib/wall";
import { CursorAccent } from "./CursorAccent";
import { ToastBanner, type ToastMessage } from "./ToastBanner";
import { PandaMascot, type PandaMood } from "./PandaMascot";
import { DailyCoffeeMeter } from "./DailyCoffeeMeter";
import { LuckyDrawButton } from "./LuckyDrawButton";
import { CoffeeMenu, type TipCartItem } from "./CoffeeMenu";
import { PersonalityQuiz } from "./PersonalityQuiz";
import { LoyaltyCard } from "./LoyaltyCard";
import { WallOfFame } from "./WallOfFame";
import { UpiCheckoutModal } from "./UpiCheckoutModal";
import { Sparkles, Award, Plus, ArrowRight, Repeat, Inbox } from "lucide-react";

const FEATURED_TIER =
  COFFEE_TIERS.find((t) => t.featured) ?? COFFEE_TIERS[3];

function getMoodForAmount(amount: number): PandaMood {
  if (amount <= 0) return "sleepy";
  if (amount >= 501) return "celebrating";
  if (amount >= 251) return "hyped";
  if (amount >= 99) return "happy";
  if (amount >= 49) return "curious";
  return "sleepy";
}

export function CoffeeShopApp() {
  const [hydrated, setHydrated] = useState(false);
  const [cafeState, setCafeState] =
    useState<CafeStorageState>(DEFAULT_CAFE_STATE);
  const [isReturning, setIsReturning] = useState(false);
  const [wallEntries, setWallEntries] = useState<WallEntry[]>([]);

  // Multi-select tip jar cart state
  const [tierQuantities, setTierQuantities] = useState<
    Partial<Record<TierId, number>>
  >({ [FEATURED_TIER.id]: 1 });
  const [customEnabled, setCustomEnabled] = useState(false);
  const [customAmount, setCustomAmount] = useState(120);
  const [customQuantity, setCustomQuantity] = useState(1);
  const [contextualMessage, setContextualMessage] = useState(
    FEATURED_TIER.contextualMessages[0]
  );

  // Mochi panda state
  const [pandaMood, setPandaMood] = useState<PandaMood>("happy");
  const [pandaWiggle, setPandaWiggle] = useState(false);
  const [pandaSpeech, setPandaSpeech] = useState(
    "Psst... drop a tip (or mix a few!) so I can get him a real coffee!"
  );

  // UI state
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [lastStampedAt, setLastStampedAt] = useState<number | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const boopTimerRef = useRef<number | null>(null);
  const logoClickCountRef = useRef(0);

  // Derived cart items & total
  const cartItems = useMemo<TipCartItem[]>(() => {
    const items: TipCartItem[] = [];
    for (const tier of COFFEE_TIERS) {
      const qty = tierQuantities[tier.id] ?? 0;
      if (qty > 0) {
        items.push({
          id: tier.id,
          name: tier.name,
          unitAmount: tier.amount,
          quantity: qty,
        });
      }
    }
    if (customEnabled) {
      const safeAmt = Math.max(
        CAFE_CONFIG.minCustomAmount,
        customAmount || CAFE_CONFIG.minCustomAmount
      );
      items.push({
        id: "custom",
        name: "Custom tip",
        unitAmount: safeAmt,
        quantity: Math.max(1, customQuantity),
      });
    }
    return items;
  }, [tierQuantities, customEnabled, customAmount, customQuantity]);

  const totalAmount = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.unitAmount * i.quantity, 0),
    [cartItems]
  );

  const totalCount = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.quantity, 0),
    [cartItems]
  );

  const showToast = useCallback(
    (
      title: string,
      body?: string,
      emoji = "🐼",
      tone: "warm" | "sage" | "gold" = "warm"
    ) => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      const id = Date.now();
      setToast({ id, title, body, emoji, tone });
      toastTimerRef.current = window.setTimeout(() => {
        setToast((prev) => (prev?.id === id ? null : prev));
      }, 4000);
    },
    []
  );

  useEffect(() => {
    const id = window.setTimeout(() => {
      const loaded = loadCafeState();
      const today = getTodayKey();
      const returning = Boolean(loaded.lastVisitDate);

      const updated: CafeStorageState = {
        ...loaded,
        visitCount: returning ? loaded.visitCount + 1 : 1,
        lastVisitDate: today,
      };

      setCafeState(updated);
      setIsReturning(returning);
      saveCafeState(updated);

      const preferredTier = COFFEE_TIERS.find(
        (t) => t.id === updated.preferredTierId
      );
      if (preferredTier) {
        setTierQuantities({ [preferredTier.id]: 1 });
        setContextualMessage(preferredTier.contextualMessages[0]);
        setPandaMood(getMoodForAmount(preferredTier.amount));
      }

      if (returning) {
        setPandaSpeech("Back again? He still hasn't had enough coffee.");
      }

      setWallEntries(loadWallEntries());
      setHydrated(true);
    }, 0);

    return () => {
      window.clearTimeout(id);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (boopTimerRef.current) window.clearTimeout(boopTimerRef.current);
    };
  }, []);

  const updateState = useCallback(
    (updater: (prev: CafeStorageState) => CafeStorageState) => {
      setCafeState((prev) => {
        const next = updater(prev);
        saveCafeState(next);
        return next;
      });
    },
    []
  );

  const triggerWiggle = () => {
    setPandaWiggle(true);
    window.setTimeout(() => setPandaWiggle(false), 450);
  };

  const syncMoodFromCart = (nextTotal: number) => {
    setPandaMood(getMoodForAmount(nextTotal));
  };

  const handleToggleTier = (tier: CoffeeTier) => {
    setTierQuantities((prev) => {
      const exists = (prev[tier.id] ?? 0) > 0;
      const next = { ...prev };
      if (exists) {
        delete next[tier.id];
      } else {
        next[tier.id] = 1;
        const msg = pickRandomMessage(tier.contextualMessages, contextualMessage);
        setContextualMessage(msg);
        setPandaSpeech(msg);
        updateState((s) => ({ ...s, preferredTierId: tier.id }));
      }
      const nextTotal =
        Object.entries(next).reduce((sum, [id, q]) => {
          const found = COFFEE_TIERS.find((t) => t.id === id);
          return sum + (found?.amount ?? 0) * (q ?? 0);
        }, 0) + (customEnabled ? customAmount * customQuantity : 0);
      syncMoodFromCart(nextTotal);
      triggerWiggle();
      return next;
    });
  };

  const handleChangeTierQty = (tier: CoffeeTier, nextQty: number) => {
    setTierQuantities((prev) => {
      const next = { ...prev };
      if (nextQty <= 0) {
        delete next[tier.id];
      } else {
        next[tier.id] = Math.min(CAFE_CONFIG.maxQuantity, nextQty);
        const msg = pickRandomMessage(tier.contextualMessages, contextualMessage);
        setContextualMessage(msg);
        setPandaSpeech(
          nextQty >= 3
            ? `${nextQty}× ${tier.name}?! Mochi is vibrating with gratitude.`
            : msg
        );
      }
      const nextTotal =
        Object.entries(next).reduce((sum, [id, q]) => {
          const found = COFFEE_TIERS.find((t) => t.id === id);
          return sum + (found?.amount ?? 0) * (q ?? 0);
        }, 0) + (customEnabled ? customAmount * customQuantity : 0);
      syncMoodFromCart(nextTotal);
      triggerWiggle();
      return next;
    });
  };

  const handleToggleCustom = () => {
    setCustomEnabled((prev) => {
      const next = !prev;
      if (next) {
        const msg = pickRandomMessage(CUSTOM_TIER_MESSAGES, contextualMessage);
        setContextualMessage(msg);
        setPandaSpeech(msg);
        triggerWiggle();
      }
      return next;
    });
  };

  const handleChangeCustomAmount = (amount: number) => {
    setCustomAmount(amount);
    if (customEnabled) {
      syncMoodFromCart(
        Object.entries(tierQuantities).reduce((sum, [id, q]) => {
          const found = COFFEE_TIERS.find((t) => t.id === id);
          return sum + (found?.amount ?? 0) * (q ?? 0);
        }, 0) + amount * customQuantity
      );
    }
  };

  const handleChangeCustomQty = (nextQty: number) => {
    if (nextQty <= 0) {
      setCustomEnabled(false);
      setCustomQuantity(1);
    } else {
      setCustomQuantity(Math.min(CAFE_CONFIG.maxQuantity, nextQty));
    }
  };

  const handleClearCart = () => {
    setTierQuantities({});
    setCustomEnabled(false);
    setCustomQuantity(1);
    setPandaMood("sleepy");
    setPandaSpeech("Jar cleared! Take your time picking a tip.");
  };

  const handleQuickSurprise = () => {
    const randomTier =
      COFFEE_TIERS[Math.floor(Math.random() * COFFEE_TIERS.length)];
    const msg = pickRandomMessage(randomTier.contextualMessages);
    setTierQuantities((prev) => ({
      ...prev,
      [randomTier.id]: Math.min(
        CAFE_CONFIG.maxQuantity,
        (prev[randomTier.id] ?? 0) + 1
      ),
    }));
    setContextualMessage(msg);
    setPandaSpeech(`Added ${randomTier.name}! ${msg}`);
    setPandaMood(getMoodForAmount(totalAmount + randomTier.amount));
    triggerWiggle();
    showToast(
      `Mochi tossed in ${randomTier.name} (₹${randomTier.amount})!`,
      "You can adjust quantities or remove it anytime.",
      "🎲",
      "gold"
    );
  };

  const handleBoopPanda = () => {
    logoClickCountRef.current += 1;
    const count = logoClickCountRef.current;

    setPandaMood("booped");
    triggerWiggle();

    if (boopTimerRef.current) window.clearTimeout(boopTimerRef.current);

    if (count === 7) {
      setPandaSpeech("WHOA! Secret Barista Mode unlocked! Golden beret vibes!");
      updateState((prev) => ({
        ...prev,
        logoClicks: prev.logoClicks + 1,
        secretUnlocked: true,
        unlockedBadges: prev.unlockedBadges.includes("🐼 Secret Barista")
          ? prev.unlockedBadges
          : [...prev.unlockedBadges, "🐼 Secret Barista"],
      }));
      showToast(
        "EASTER EGG UNLOCKED: Secret Barista Mode!",
        "You booped Mochi 7 times. Badge saved on this device!",
        "🏆",
        "gold"
      );
      boopTimerRef.current = window.setTimeout(
        () => setPandaMood("celebrating"),
        1400
      );
      return;
    }

    const msg = pickRandomMessage(LOGO_MESSAGES);
    const hint = count >= 4 && count < 7 ? ` (${7 - count} boops left...)` : "";
    setPandaSpeech(msg + hint);
    showToast(msg + hint, undefined, "🐼", "warm");
    updateState((prev) => ({ ...prev, logoClicks: prev.logoClicks + 1 }));

    boopTimerRef.current = window.setTimeout(() => {
      syncMoodFromCart(totalAmount);
    }, 1000);
  };

  const addStamp = (amountInr = 0, badgeLabel?: string) => {
    setLastStampedAt(Date.now());
    setPandaMood("celebrating");
    triggerWiggle();
    updateState((prev) => {
      const nextStamps = Math.min(20, prev.stamps + 1);
      const milestone = LOYALTY_MILESTONES.find((m) => m.stamps === nextStamps);
      const nextBadges =
        badgeLabel && !prev.unlockedBadges.includes(badgeLabel)
          ? [...prev.unlockedBadges, badgeLabel]
          : prev.unlockedBadges;

      if (milestone) {
        setPandaSpeech(`Unlocked "${milestone.title}"! ${milestone.perk}`);
        window.setTimeout(() => {
          showToast(
            `Milestone Unlocked: ${milestone.title}!`,
            milestone.perk,
            milestone.emoji,
            "gold"
          );
        }, 200);
      } else {
        setPandaSpeech(`Stamp #${nextStamps} punched! Thank you, friend.`);
        showToast(
          "Stamp added! (+1 self-acknowledged)",
          `You now have ${nextStamps} stamp${nextStamps === 1 ? "" : "s"} on this device.`,
          "☕",
          "sage"
        );
      }

      return {
        ...prev,
        stamps: nextStamps,
        selfReportedTodayInr: prev.selfReportedTodayInr + amountInr,
        unlockedBadges: nextBadges,
      };
    });
  };

  const handleResetStamps = () => {
    setLastStampedAt(null);
    updateState((prev) => ({
      ...prev,
      stamps: 0,
      selfReportedTodayInr: CAFE_CONFIG.demoBaselineInr,
    }));
    setPandaSpeech("Fresh card! Ready whenever you want to play.");
    showToast("Loyalty card reset.", "Ready for a fresh pot!", "🧽", "warm");
  };

  const handlePersonalityComplete = (id: PersonalityId) => {
    updateState((prev) => ({ ...prev, lastPersonalityId: id }));
    setPandaMood("happy");
    setPandaSpeech(`Aha! Classic ${PERSONALITIES[id].title} energy.`);
    showToast(
      "Caffeine personality diagnosed!",
      "Saved locally for your next visit.",
      "🧠",
      "sage"
    );
  };

  const handleAddWallEntry = (entry: {
    nickname: string;
    message: string;
    tierId: TierId | "custom";
    tierLabel: string;
    amount: number;
    anonymous: boolean;
  }) => {
    const next = saveWallEntry(entry);
    setWallEntries(next);
    setPandaMood("happy");
    setPandaSpeech("Pinned your preview note to my corkboard!");
    showToast(
      "Preview note pinned!",
      "Stored locally in your browser.",
      "📌",
      "sage"
    );
  };

  const handleDeleteWallEntry = (id: string) => {
    setWallEntries(deleteWallEntry(id));
  };

  const shortPersonalityLabel = cafeState.lastPersonalityId
    ? PERSONALITIES[cafeState.lastPersonalityId].title.replace(/^The /, "")
    : "Take Quiz";

  const firstTierId =
    (Object.keys(tierQuantities)[0] as TierId | undefined) ?? "custom";

  return (
    <div className="min-h-screen paper-grain pb-24 lg:pb-12">
      <CursorAccent />
      <ToastBanner toast={toast} onClose={() => setToast(null)} />

      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-4 sm:pt-5">
        {/* Top Header */}
        <header className="flex items-center justify-between gap-3 mb-4 sm:mb-5">
          <button
            type="button"
            onClick={handleBoopPanda}
            className="group flex items-center gap-2 text-left cursor-pointer focus:outline-none min-w-0"
            title="Tap to boop Mochi!"
          >
            <span className="font-serif text-2xl sm:text-4xl font-extrabold tracking-tight text-espresso leading-none group-hover:text-caramel-dark transition-colors">
              {CAFE_CONFIG.brandName}
            </span>
            <span className="rounded-full border-2 border-espresso bg-soft-yellow px-2 py-0.5 text-[9px] sm:text-[10px] font-mono font-bold uppercase leading-none shadow-[0px_2px_0px_#23201E] shrink-0">
              Tip Jar
            </span>
          </button>

          <nav aria-label="Quick navigation" className="flex items-center gap-2 shrink-0">
            <a
              href="#menu"
              title="Tip Jar"
              className="nondo-pill-btn inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center bg-white text-espresso hover:bg-soft-yellow"
            >
              <Inbox className="h-4 w-4" />
            </a>
            <a
              href="#loyalty"
              title="Loyalty Card"
              className="nondo-pill-btn inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center bg-white text-espresso hover:bg-soft-yellow"
            >
              <Repeat className="h-4 w-4" />
            </a>
          </nav>
        </header>

        {/* Compact, balanced Hero with Mochi + Right Quick Actions & Live Mood */}
        <section className="mb-6 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6 rounded-[26px] border-2 border-espresso bg-white px-5 py-4 sm:px-6 sm:py-5 shadow-[0px_4px_0px_#23201E]">
          {/* Left: Mochi + Speech */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 flex-1 min-w-0">
            <div className="shrink-0 animate-bob">
              <PandaMascot
                mood={pandaMood}
                wiggle={pandaWiggle}
                onBoop={handleBoopPanda}
                tipTotal={totalAmount}
                className="w-28 h-28 sm:w-32 sm:h-32"
                showCup
              />
            </div>

            <div className="flex-1 text-center sm:text-left min-w-0">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-caramel-dark">
                  <Sparkles className="h-3.5 w-3.5" />
                  {hydrated && isReturning
                    ? `Welcome back · Visit #${cafeState.visitCount}`
                    : "Mochi, your panda barista"}
                </span>
                {hydrated && cafeState.secretUnlocked && (
                  <span className="rounded-full border border-espresso bg-sage text-white px-2 py-0.5 text-[10px] font-bold">
                    Secret Barista Mode
                  </span>
                )}
              </div>

              <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-espresso leading-snug">
                Help Mochi get me a coffee ☕
              </h1>

              <div className="mt-2 w-full rounded-2xl border-2 border-espresso bg-cream px-4 py-2 text-sm font-medium text-espresso shadow-[0px_2px_0px_#23201E]">
                &ldquo;{pandaSpeech}&rdquo;
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-center sm:justify-start gap-1.5 text-[11px]">
                <span className="rounded-full border border-espresso/20 bg-cream px-2.5 py-0.5 font-medium text-coffee">
                  100% direct UPI
                </span>
                <span className="rounded-full border border-espresso/20 bg-cream px-2.5 py-0.5 font-medium text-coffee">
                  No login needed
                </span>
                <span className="rounded-full border border-espresso/20 bg-cream px-2.5 py-0.5 font-medium text-coffee">
                  Boop Mochi 7×
                </span>
                {hydrated &&
                  cafeState.unlockedBadges.map((b) => (
                    <span
                      key={b}
                      className="inline-flex items-center gap-1 rounded-full border border-espresso/30 bg-soft-yellow/70 px-2.5 py-0.5 font-semibold text-espresso"
                    >
                      <Award className="h-3 w-3" />
                      {b}
                    </span>
                  ))}
              </div>
            </div>
          </div>

          {/* Right: Purposeful Quick-Tip & Mood Panel (fills desktop hero space cleanly) */}
          <div className="lg:w-[300px] xl:w-[330px] shrink-0 rounded-2xl border-2 border-espresso/15 bg-cream p-3.5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="block text-[10px] font-mono uppercase text-coffee leading-none">
                  Mochi&apos;s Mood
                </span>
                <span className="font-semibold text-sm text-espresso capitalize">
                  {pandaMood === "sleepy" && "😴 Sleepy"}
                  {pandaMood === "curious" && "🧐 Curious"}
                  {pandaMood === "happy" && "😊 Happy"}
                  {pandaMood === "hyped" && "🤩 Hyped"}
                  {pandaMood === "celebrating" && "🎉 Celebrating"}
                  {pandaMood === "booped" && "😳 Booped!"}
                </span>
              </div>
              <div className="text-right shrink-0">
                <span className="block text-[10px] font-mono uppercase text-coffee leading-none">
                  Current Tip
                </span>
                <span className="font-mono text-xl font-bold text-espresso">
                  ₹{totalAmount}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleQuickSurprise}
                className="nondo-pill-btn bg-soft-yellow px-3 py-2 text-xs font-bold text-espresso hover:brightness-95 cursor-pointer"
              >
                🎲 Surprise me
              </button>
              <a
                href="#personality"
                className="nondo-pill-btn bg-white px-3 py-2 text-xs font-bold text-espresso text-center hover:bg-cream-dark"
              >
                ✨ Take quiz
              </a>
            </div>

            <button
              type="button"
              onClick={() => {
                if (cartItems.length === 0) {
                  document
                    .getElementById("menu")
                    ?.scrollIntoView({ behavior: "smooth" });
                } else {
                  setCheckoutOpen(true);
                }
              }}
              className="nondo-pill-btn w-full inline-flex items-center justify-center gap-1.5 bg-espresso px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-espresso-soft cursor-pointer"
            >
              <span>
                {cartItems.length > 0
                  ? `Send ₹${totalAmount} Tip via UPI`
                  : "Pick a Tip Below"}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>

        {/* Responsive Bento Grid: dense 8/4 layout on desktop */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
          {/* Primary Column: 2-col Tip Jar + Lucky Draw + Wall */}
          <div className="lg:col-span-8 space-y-5 min-w-0">
            <CoffeeMenu
              tierQuantities={tierQuantities}
              customEnabled={customEnabled}
              customAmount={customAmount}
              customQuantity={customQuantity}
              cartItems={cartItems}
              totalAmount={totalAmount}
              contextualMessage={contextualMessage}
              pandaMood={pandaMood}
              onBoopPanda={handleBoopPanda}
              onToggleTier={handleToggleTier}
              onChangeTierQty={handleChangeTierQty}
              onToggleCustom={handleToggleCustom}
              onChangeCustomAmount={handleChangeCustomAmount}
              onChangeCustomQty={handleChangeCustomQty}
              onClearCart={handleClearCart}
              onQuickSurprise={handleQuickSurprise}
              onProceedToPay={() => setCheckoutOpen(true)}
            />

            <LuckyDrawButton
              onAcceptTier={(tier, msg) => {
                setTierQuantities((prev) => ({
                  ...prev,
                  [tier.id]: Math.min(
                    CAFE_CONFIG.maxQuantity,
                    (prev[tier.id] ?? 0) + 1
                  ),
                }));
                setContextualMessage(msg);
                setPandaSpeech(`Added ${tier.name}! ${msg}`);
                syncMoodFromCart(totalAmount + tier.amount);
                triggerWiggle();
                showToast(
                  `Added ${tier.name} (₹${tier.amount})!`,
                  "Adjust count anytime in the Tip Jar.",
                  "🎲",
                  "gold"
                );
              }}
              onSpinStateChange={(spinning) => {
                if (spinning) {
                  setPandaMood("curious");
                  setPandaSpeech("Rolling the giant coffee dice...");
                }
              }}
            />
          </div>

          {/* Secondary Column: 3 Stat Cards + Daily Meter + Habit Loyalty Card */}
          <div className="lg:col-span-4 space-y-5 min-w-0">
            <DailyCoffeeMeter
              selfReportedInr={cafeState.selfReportedTodayInr}
              previewAddInr={totalAmount}
              stamps={cafeState.stamps}
              personalityLabel={shortPersonalityLabel}
              goalInr={CAFE_CONFIG.dailyGoalInr}
            />

            <LoyaltyCard
              stamps={cafeState.stamps}
              lastStampedAt={lastStampedAt}
              onSelfStamp={() => addStamp(0)}
              onResetStamps={handleResetStamps}
            />
          </div>

          {/* Bottom Pair: Personality Quiz + Wall of Fame */}
          <div className="lg:col-span-6 min-w-0">
            <PersonalityQuiz
              savedPersonalityId={cafeState.lastPersonalityId}
              onComplete={handlePersonalityComplete}
              onSelectRecommendedTier={(tier) => {
                handleChangeTierQty(tier, (tierQuantities[tier.id] ?? 0) + 1);
                document
                  .getElementById("menu")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              onNotify={showToast}
            />
          </div>

          <div className="lg:col-span-6 min-w-0">
            <WallOfFame
              entries={wallEntries}
              defaultTierId={firstTierId}
              defaultAmount={totalAmount || 150}
              onAddEntry={handleAddWallEntry}
              onDeleteEntry={handleDeleteWallEntry}
            />
          </div>
        </main>

        <footer className="mt-12 pt-6 border-t-2 border-dashed border-espresso/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-coffee text-center sm:text-left">
          <p>
            <strong className="text-espresso">{CAFE_CONFIG.brandName}</strong> ·
            Mochi&apos;s fun little tip jar · Direct UPI only
          </p>
          <p className="font-mono text-[11px]">
            UPI:{" "}
            <span className="text-espresso font-semibold">
              {CAFE_CONFIG.upiId}
            </span>
            {" · "}Boop Mochi 7 times
          </p>
        </footer>
      </div>

      {/* Floating Safe-Area Responsive Bottom Dock (Mobile / Tablet only) */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-30 pointer-events-none px-3.5 sm:px-4 pb-[max(0.875rem,env(safe-area-inset-bottom))]">
        <div className="pointer-events-auto mx-auto flex max-w-md items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={handleQuickSurprise}
            title="Let Mochi toss in a random tip"
            aria-label="Add a random tip"
            className="nondo-pill-btn flex h-12 w-12 shrink-0 items-center justify-center bg-white text-espresso hover:bg-soft-yellow cursor-pointer"
          >
            <Plus className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (cartItems.length === 0) {
                document
                  .getElementById("menu")
                  ?.scrollIntoView({ behavior: "smooth" });
              } else {
                setCheckoutOpen(true);
              }
            }}
            className="nondo-pill-btn flex h-12 flex-1 items-center justify-between gap-2 bg-white px-4 sm:px-5 text-xs sm:text-sm font-semibold text-espresso hover:bg-cream cursor-pointer min-w-0"
          >
            <span className="truncate text-coffee">
              {cartItems.length === 0 ? (
                "Pick a tip to start"
              ) : (
                <>
                  Tip{" "}
                  <strong className="text-espresso">
                    {totalCount} item{totalCount === 1 ? "" : "s"}
                  </strong>
                </>
              )}
            </span>
            <span className="inline-flex items-center gap-1 font-mono font-bold text-espresso shrink-0">
              {cartItems.length > 0 && `₹${totalAmount}`}
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>

      {/* Direct UPI Tip Modal */}
      {checkoutOpen && cartItems.length > 0 && (
        <UpiCheckoutModal
          key={`${totalAmount}-${totalCount}`}
          open={checkoutOpen}
          onClose={() => setCheckoutOpen(false)}
          cartItems={cartItems}
          totalAmount={totalAmount}
          contextualMessage={contextualMessage}
          onAcknowledgeSupport={(amount, badgeLabel) =>
            addStamp(amount, badgeLabel)
          }
        />
      )}
    </div>
  );
}
