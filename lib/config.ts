export const CAFE_CONFIG = {
  brandName: "buyk10",
  tagline: "Internet Coffee Shop & Questionable Life Advice",
  // Replace with your real UPI ID via NEXT_PUBLIC_UPI_ID in .env.local
  upiId: process.env.NEXT_PUBLIC_UPI_ID || "buyk10@upi",
  payeeName: process.env.NEXT_PUBLIC_PAYEE_NAME || "buyk10 Coffee Shop",
  // Daily coffee meter settings (configurable!)
  dailyGoalInr: Number(process.env.NEXT_PUBLIC_DAILY_GOAL_INR) || 750,
  // Explicitly labeled demo baseline for visual illustration — NOT verified payments
  demoBaselineInr: 150,
  minCustomAmount: 10,
  maxQuantity: 20,
} as const;

export function buildUpiUri(amount: number, note: string): string {
  const safeAmount = Math.max(CAFE_CONFIG.minCustomAmount, Math.round(amount));
  const params = new URLSearchParams({
    pa: CAFE_CONFIG.upiId,
    pn: CAFE_CONFIG.payeeName,
    am: String(safeAmount),
    cu: "INR",
    tn: note.slice(0, 60),
  });
  return `upi://pay?${params.toString()}`;
}
