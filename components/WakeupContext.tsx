"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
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
import type { TipCartItem } from "./CoffeeMenu";
import type { PandaMood } from "./PandaMascot";
import type { ToastMessage } from "./ToastBanner";

const FEATURED_TIER = COFFEE_TIERS.find((t) => t.featured) ?? COFFEE_TIERS[3];

function getMoodForAmount(amount: number): PandaMood {
  if (amount <= 0) return "sleepy";
  if (amount >= 501) return "celebrating";
  if (amount >= 251) return "hyped";
  if (amount >= 99) return "happy";
  if (amount >= 49) return "curious";
  return "sleepy";
}

interface WakeupContextValue {
  hydrated: boolean;
  cafeState: CafeStorageState;
  isReturning: boolean;
  wallEntries: WallEntry[];
  // Tip jar cart
  tierQuantities: Partial<Record<TierId, number>>;
  customEnabled: boolean;
  customAmount: number;
  customQuantity: number;
  cartItems: TipCartItem[];
  totalAmount: number;
  totalCount: number;
  contextualMessage: string;
  // Panda guide state
  pandaMood: PandaMood;
  pandaWiggle: boolean;
  pandaSpeech: string;
  setPandaMood: (m: PandaMood) => void;
  setPandaSpeech: (s: string) => void;
  // Mini wake-up interaction on Home
  wakePokes: number;
  pokeK10: () => void;
  // Actions
  boopPanda: () => void;
  toggleTier: (tier: CoffeeTier) => void;
  changeTierQty: (tier: CoffeeTier, nextQty: number) => void;
  addTierItem: (tier: CoffeeTier, customMsg?: string) => void;
  toggleCustom: () => void;
  changeCustomAmount: (amount: number) => void;
  changeCustomQty: (nextQty: number) => void;
  clearCart: () => void;
  quickSurprise: () => void;
  addStamp: (amountInr?: number, badgeLabel?: string) => void;
  lastStampedAt: number | null;
  resetStamps: () => void;
  completePersonality: (id: PersonalityId) => void;
  addWallEntry: (entry: {
    nickname: string;
    message: string;
    tierId: TierId | "custom";
    tierLabel: string;
    amount: number;
    anonymous: boolean;
  }) => void;
  removeWallEntry: (id: string) => void;
  // Modal & toast
  checkoutOpen: boolean;
  openCheckout: () => void;
  closeCheckout: () => void;
  toast: ToastMessage | null;
  dismissToast: () => void;
  showToast: (
    title: string,
    body?: string,
    emoji?: string,
    tone?: "warm" | "sage" | "gold"
  ) => void;
}

const WakeupContext = createContext<WakeupContextValue | null>(null);

export function WakeupProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [cafeState, setCafeState] =
    useState<CafeStorageState>(DEFAULT_CAFE_STATE);
  const [isReturning, setIsReturning] = useState(false);
  const [wallEntries, setWallEntries] = useState<WallEntry[]>([]);

  const [tierQuantities, setTierQuantities] = useState<
    Partial<Record<TierId, number>>
  >({ [FEATURED_TIER.id]: 1 });
  const [customEnabled, setCustomEnabled] = useState(false);
  const [customAmount, setCustomAmount] = useState(120);
  const [customQuantity, setCustomQuantity] = useState(1);
  const [contextualMessage, setContextualMessage] = useState(
    FEATURED_TIER.contextualMessages[0]
  );

  const [pandaMood, setPandaMood] = useState<PandaMood>("sleepy");
  const [pandaWiggle, setPandaWiggle] = useState(false);
  const [pandaSpeech, setPandaSpeech] = useState(
    "Shh... k10 is running on 2% battery. Help me wake him up with coffee!"
  );
  const [wakePokes, setWakePokes] = useState(0);

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [lastStampedAt, setLastStampedAt] = useState<number | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const boopTimerRef = useRef<number | null>(null);
  const logoClickCountRef = useRef(0);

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
      }, 3800);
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

      const preferred = COFFEE_TIERS.find(
        (t) => t.id === updated.preferredTierId
      );
      if (preferred) {
        setTierQuantities({ [preferred.id]: 1 });
        setContextualMessage(preferred.contextualMessages[0]);
      }
      if (returning) {
        setPandaSpeech("Back again? k10 still hasn't had enough coffee.");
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

  const triggerWiggle = useCallback(() => {
    setPandaWiggle(true);
    window.setTimeout(() => setPandaWiggle(false), 420);
  }, []);

  const pokeK10 = useCallback(() => {
    setWakePokes((prev) => {
      const next = prev + 1;
      triggerWiggle();
      if (next === 1) {
        setPandaMood("curious");
        setPandaSpeech("...k10 squinted at his screen. Keep going!");
      } else if (next === 3) {
        setPandaMood("happy");
        setPandaSpeech("Almost awake! He definitely needs real caffeine now.");
      } else if (next >= 5) {
        setPandaMood("hyped");
        setPandaSpeech("Alarm failed! Only a tiny tip for coffee can save him.");
      }
      return next;
    });
  }, [triggerWiggle]);

  const boopPanda = useCallback(() => {
    logoClickCountRef.current += 1;
    const count = logoClickCountRef.current;
    setPandaMood("booped");
    triggerWiggle();
    if (boopTimerRef.current) window.clearTimeout(boopTimerRef.current);

    if (count === 7) {
      setPandaSpeech("Secret Barista Mode unlocked! k10 salutes you.");
      updateState((prev) => ({
        ...prev,
        logoClicks: prev.logoClicks + 1,
        secretUnlocked: true,
        unlockedBadges: prev.unlockedBadges.includes("🐼 Secret Barista")
          ? prev.unlockedBadges
          : [...prev.unlockedBadges, "🐼 Secret Barista"],
      }));
      showToast(
        "EASTER EGG: Secret Barista Mode!",
        "You booped the panda 7 times.",
        "🏆",
        "gold"
      );
      boopTimerRef.current = window.setTimeout(
        () => setPandaMood("celebrating"),
        1200
      );
      return;
    }

    const msg = pickRandomMessage(LOGO_MESSAGES);
    const hint = count >= 4 && count < 7 ? ` (${7 - count} left...)` : "";
    setPandaSpeech(msg + hint);
    showToast(msg + hint, undefined, "🐼", "warm");
    updateState((prev) => ({ ...prev, logoClicks: prev.logoClicks + 1 }));
    boopTimerRef.current = window.setTimeout(
      () => setPandaMood(getMoodForAmount(totalAmount)),
      950
    );
  }, [showToast, totalAmount, triggerWiggle, updateState]);

  const computeNextTotal = useCallback(
    (
      nextTiers: Partial<Record<TierId, number>>,
      cEnabled: boolean,
      cAmt: number,
      cQty: number
    ) =>
      Object.entries(nextTiers).reduce((sum, [id, q]) => {
        const found = COFFEE_TIERS.find((t) => t.id === id);
        return sum + (found?.amount ?? 0) * (q ?? 0);
      }, 0) + (cEnabled ? Math.max(CAFE_CONFIG.minCustomAmount, cAmt) * cQty : 0),
    []
  );

  const toggleTier = useCallback(
    (tier: CoffeeTier) => {
      setTierQuantities((prev) => {
        const next = { ...prev };
        if ((prev[tier.id] ?? 0) > 0) {
          delete next[tier.id];
        } else {
          next[tier.id] = 1;
          const msg = pickRandomMessage(tier.contextualMessages, contextualMessage);
          setContextualMessage(msg);
          setPandaSpeech(msg);
          updateState((s) => ({ ...s, preferredTierId: tier.id }));
        }
        setPandaMood(
          getMoodForAmount(
            computeNextTotal(next, customEnabled, customAmount, customQuantity)
          )
        );
        triggerWiggle();
        return next;
      });
    },
    [
      computeNextTotal,
      contextualMessage,
      customAmount,
      customEnabled,
      customQuantity,
      triggerWiggle,
      updateState,
    ]
  );

  const changeTierQty = useCallback(
    (tier: CoffeeTier, nextQty: number) => {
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
              ? `${nextQty}× ${tier.name}?! k10 will never sleep again.`
              : msg
          );
        }
        setPandaMood(
          getMoodForAmount(
            computeNextTotal(next, customEnabled, customAmount, customQuantity)
          )
        );
        triggerWiggle();
        return next;
      });
    },
    [
      computeNextTotal,
      contextualMessage,
      customAmount,
      customEnabled,
      customQuantity,
      triggerWiggle,
    ]
  );

  const addTierItem = useCallback(
    (tier: CoffeeTier, customMsg?: string) => {
      setTierQuantities((prev) => {
        const next = {
          ...prev,
          [tier.id]: Math.min(CAFE_CONFIG.maxQuantity, (prev[tier.id] ?? 0) + 1),
        };
        const msg = customMsg ?? pickRandomMessage(tier.contextualMessages);
        setContextualMessage(msg);
        setPandaSpeech(`Added ${tier.name}! ${msg}`);
        setPandaMood(
          getMoodForAmount(
            computeNextTotal(next, customEnabled, customAmount, customQuantity)
          )
        );
        triggerWiggle();
        return next;
      });
    },
    [computeNextTotal, customAmount, customEnabled, customQuantity, triggerWiggle]
  );

  const toggleCustom = useCallback(() => {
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
  }, [contextualMessage, triggerWiggle]);

  const changeCustomAmount = useCallback(
    (amount: number) => {
      setCustomAmount(amount);
      if (customEnabled) {
        setPandaMood(
          getMoodForAmount(
            computeNextTotal(tierQuantities, true, amount, customQuantity)
          )
        );
      }
    },
    [computeNextTotal, customEnabled, customQuantity, tierQuantities]
  );

  const changeCustomQty = useCallback((nextQty: number) => {
    if (nextQty <= 0) {
      setCustomEnabled(false);
      setCustomQuantity(1);
    } else {
      setCustomQuantity(Math.min(CAFE_CONFIG.maxQuantity, nextQty));
    }
  }, []);

  const clearCart = useCallback(() => {
    setTierQuantities({});
    setCustomEnabled(false);
    setCustomQuantity(1);
    setPandaMood("sleepy");
    setPandaSpeech("Jar cleared! Take your time picking a tip for k10.");
  }, []);

  const quickSurprise = useCallback(() => {
    const randomTier =
      COFFEE_TIERS[Math.floor(Math.random() * COFFEE_TIERS.length)];
    addTierItem(randomTier);
    showToast(
      `Tossed in ${randomTier.name} (₹${randomTier.amount})!`,
      "Adjust or remove it anytime in the Tip Jar.",
      "🎲",
      "gold"
    );
  }, [addTierItem, showToast]);

  const addStamp = useCallback(
    (amountInr = 0, badgeLabel?: string) => {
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
              `Milestone: ${milestone.title}!`,
              milestone.perk,
              milestone.emoji,
              "gold"
            );
          }, 200);
        } else {
          setPandaSpeech(`Stamp #${nextStamps} punched! k10 appreciates you.`);
          showToast(
            "Stamp added! (+1 self-acknowledged)",
            `${nextStamps} stamps saved on this device.`,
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
    },
    [showToast, triggerWiggle, updateState]
  );

  const resetStamps = useCallback(() => {
    setLastStampedAt(null);
    updateState((prev) => ({
      ...prev,
      stamps: 0,
      selfReportedTodayInr: CAFE_CONFIG.demoBaselineInr,
    }));
    setPandaSpeech("Fresh loyalty card! Ready whenever you are.");
    showToast("Loyalty card reset.", undefined, "🧽", "warm");
  }, [showToast, updateState]);

  const completePersonality = useCallback(
    (id: PersonalityId) => {
      updateState((prev) => ({ ...prev, lastPersonalityId: id }));
      setPandaMood("happy");
      setPandaSpeech(`Classic ${PERSONALITIES[id].title} vibes!`);
      showToast(
        "Caffeine personality diagnosed!",
        "Saved locally on this device.",
        "🧠",
        "sage"
      );
    },
    [showToast, updateState]
  );

  const addWallEntry = useCallback(
    (entry: {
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
      setPandaSpeech("Pinned your preview note to k10's wall!");
      showToast("Preview note pinned!", "Saved locally.", "📌", "sage");
    },
    [showToast]
  );

  const removeWallEntry = useCallback((id: string) => {
    setWallEntries(deleteWallEntry(id));
  }, []);

  const value: WakeupContextValue = {
    hydrated,
    cafeState,
    isReturning,
    wallEntries,
    tierQuantities,
    customEnabled,
    customAmount,
    customQuantity,
    cartItems,
    totalAmount,
    totalCount,
    contextualMessage,
    pandaMood,
    pandaWiggle,
    pandaSpeech,
    setPandaMood,
    setPandaSpeech,
    wakePokes,
    pokeK10,
    boopPanda,
    toggleTier,
    changeTierQty,
    addTierItem,
    toggleCustom,
    changeCustomAmount,
    changeCustomQty,
    clearCart,
    quickSurprise,
    addStamp,
    lastStampedAt,
    resetStamps,
    completePersonality,
    addWallEntry,
    removeWallEntry,
    checkoutOpen,
    openCheckout: () => setCheckoutOpen(true),
    closeCheckout: () => setCheckoutOpen(false),
    toast,
    dismissToast: () => setToast(null),
    showToast,
  };

  return (
    <WakeupContext.Provider value={value}>{children}</WakeupContext.Provider>
  );
}

export function useWakeup() {
  const ctx = useContext(WakeupContext);
  if (!ctx) {
    throw new Error("useWakeup must be used inside WakeupProvider");
  }
  return ctx;
}
