import type { PersonalityId, TierId } from "./coffee-data";
import { CAFE_CONFIG } from "./config";

export interface CafeStorageState {
  visitCount: number;
  stamps: number;
  lastPersonalityId: PersonalityId | null;
  preferredTierId: TierId;
  unlockedBadges: string[];
  logoClicks: number;
  secretUnlocked: boolean;
  selfReportedTodayInr: number;
  lastVisitDate: string;
}

const STORAGE_KEY = "buyk10_cafe_state_v1";

export const DEFAULT_CAFE_STATE: CafeStorageState = {
  visitCount: 1,
  stamps: 0,
  lastPersonalityId: null,
  preferredTierId: "actual-coffee",
  unlockedBadges: [],
  logoClicks: 0,
  secretUnlocked: false,
  selfReportedTodayInr: CAFE_CONFIG.demoBaselineInr,
  lastVisitDate: "",
};

export function getTodayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate()
  ).padStart(2, "0")}`;
}

export function loadCafeState(): CafeStorageState {
  if (typeof window === "undefined") return DEFAULT_CAFE_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CAFE_STATE;
    const parsed = JSON.parse(raw) as Partial<CafeStorageState>;
    const today = getTodayKey();
    const isSameDay = parsed.lastVisitDate === today;
    return {
      ...DEFAULT_CAFE_STATE,
      ...parsed,
      selfReportedTodayInr: isSameDay
        ? parsed.selfReportedTodayInr ?? CAFE_CONFIG.demoBaselineInr
        : CAFE_CONFIG.demoBaselineInr,
    };
  } catch {
    return DEFAULT_CAFE_STATE;
  }
}

export function saveCafeState(state: CafeStorageState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}
