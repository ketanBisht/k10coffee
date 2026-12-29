import type { TierId } from "./coffee-data";

export interface WallEntry {
  id: string;
  nickname: string;
  message: string;
  tierId: TierId | "custom";
  tierLabel: string;
  amount: number;
  anonymous: boolean;
  createdAt: string;
  /** Clearly distinguishes local browser previews from future database entries */
  source: "local-preview";
}

const WALL_STORAGE_KEY = "buyk10_wall_entries_v1";

/**
 * Repository interface designed so a real database (Supabase / Postgres / Firebase)
 * can be plugged in later without rewriting UI components.
 */
export function loadWallEntries(): WallEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(WALL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as WallEntry[]) : [];
  } catch {
    return [];
  }
}

export function saveWallEntry(entry: Omit<WallEntry, "id" | "createdAt" | "source">): WallEntry[] {
  const newEntry: WallEntry = {
    ...entry,
    nickname: entry.anonymous ? "Anonymous Sipper" : entry.nickname.trim() || "Mystery Regular",
    id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    source: "local-preview",
  };
  const current = loadWallEntries();
  const next = [newEntry, ...current].slice(0, 30);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(WALL_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }
  return next;
}

export function deleteWallEntry(id: string): WallEntry[] {
  const next = loadWallEntries().filter((item) => item.id !== id);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(WALL_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }
  return next;
}
