import type { Metadata } from "next";
import { Fraunces, DM_Sans, Caveat, JetBrains_Mono } from "next/font/google";
import { WakeupProvider } from "@/components/WakeupContext";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "wakeupk10 — Help Wake Up k10 With Coffee",
  description:
    "A playful panda-guided tip jar to help wake up k10 with coffee. Free caffeine personality quiz, lucky draw, self-acknowledged loyalty stamps, and direct UPI tips.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} ${caveat.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-cream text-espresso font-sans selection:bg-soft-yellow selection:text-espresso">
        <WakeupProvider>
          <AppShell>{children}</AppShell>
        </WakeupProvider>
      </body>
    </html>
  );
}
