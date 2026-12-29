export type TierId =
  | "tiny-tip"
  | "chai-break"
  | "almost-coffee"
  | "actual-coffee"
  | "developer-fuel"
  | "ceo-of-caffeine"
  | "absolute-legend";

export interface CoffeeTier {
  id: TierId;
  name: string;
  amount: number;
  description: string;
  badge?: string;
  featured?: boolean;
  cupFillPercent: number;
  accentColor: string;
  hoverStyle: "tilt-left" | "steam-burst" | "bounce" | "glow" | "spark" | "crown" | "shake";
  contextualMessages: string[];
}

export const COFFEE_TIERS: CoffeeTier[] = [
  {
    id: "tiny-tip",
    name: "Tiny Tip",
    amount: 21,
    description: "You believe in me. That's suspicious.",
    cupFillPercent: 18,
    accentColor: "#E8C4B8",
    hoverStyle: "tilt-left",
    contextualMessages: [
      "Okay, that's technically not a coffee. But we love the energy.",
      "That buys approximately 3.5 coffee beans and massive moral support.",
      "Suspiciously kind. Are you sure you aren't my mom's alt account?",
    ],
  },
  {
    id: "chai-break",
    name: "Chai Break",
    amount: 49,
    description: "A little kindness goes a long way.",
    cupFillPercent: 34,
    accentColor: "#F4D58D",
    hoverStyle: "steam-burst",
    contextualMessages: [
      "Chai is a respectable financial decision.",
      "One cutting chai and a brief pause to contemplate semicolons.",
      "Certified adrak-elaichi diplomacy. Thank you, friend.",
    ],
  },
  {
    id: "almost-coffee",
    name: "Almost Coffee",
    amount: 99,
    description: "You're getting dangerously generous.",
    cupFillPercent: 52,
    accentColor: "#D9B99B",
    hoverStyle: "bounce",
    contextualMessages: [
      "You're dangerously close to becoming a regular.",
      "Just one rupee shy of a hundred. Peak psychological pricing.",
      "Halfway to espresso enlightenment, fully into good vibes.",
    ],
  },
  {
    id: "actual-coffee",
    name: "Actual Coffee",
    amount: 150,
    description: "The coffee. The legend. The reason.",
    badge: "House Favorite",
    featured: true,
    cupFillPercent: 72,
    accentColor: "#C58B54",
    hoverStyle: "glow",
    contextualMessages: [
      "A person of culture. Excellent choice.",
      "The exact mathematical ratio of warmth to productivity.",
      "Barista nod of profound respect incoming.",
    ],
  },
  {
    id: "developer-fuel",
    name: "Developer Fuel",
    amount: 251,
    description: "One less bug. Hopefully.",
    cupFillPercent: 84,
    accentColor: "#768B68",
    hoverStyle: "spark",
    contextualMessages: [
      "Developer fuel acquired. Bugs remain undefeated.",
      "May your console be empty and your coffee never lukewarm.",
      "Scientists confirm this delays existential refactoring by 4 hours.",
    ],
  },
  {
    id: "ceo-of-caffeine",
    name: "CEO of Caffeine",
    amount: 501,
    description: "You now own imaginary shares in my coffee machine.",
    badge: "Board Member",
    cupFillPercent: 93,
    accentColor: "#F4D58D",
    hoverStyle: "crown",
    contextualMessages: [
      "Excuse me, are you hiring?",
      "Your imaginary equity vesting schedule starts immediately.",
      "The espresso machine just called you 'Boss'.",
    ],
  },
  {
    id: "absolute-legend",
    name: "Absolute Legend",
    amount: 999,
    description: "I have no words. Just respect.",
    badge: "Mythic Tier",
    cupFillPercent: 100,
    accentColor: "#C58B54",
    hoverStyle: "shake",
    contextualMessages: [
      "BRO. ARE YOU OKAY? WE APPRECIATE YOU.",
      "Frame this moment. Hang it in the Louvre beside a spilled latte.",
      "The café bell is ringing so hard it woke up the neighbor.",
    ],
  },
];

export const CUSTOM_TIER_MESSAGES = [
  "Custom order! Very mysterious, very indie barista energy.",
  "Off-menu pricing? We respect a rebel.",
  "Hand-picked amount. The coffee machine is intrigued.",
];

export const THANK_YOU_MESSAGES = [
  "You've officially funded 0.3% of my questionable decisions.",
  "My future self thanks you.",
  "The coffee machine has acknowledged your existence.",
  "Somewhere, a developer just smiled.",
  "Your contribution has increased my motivation by an entirely unscientific 73%.",
  "Today's bug fix is informally dedicated to you.",
  "The barista just drew a tiny lopsided heart in imaginary latte foam.",
];

export const APPRECIATION_BADGES = [
  { id: "bean-believer", label: "Bean Believer", emoji: "🫘" },
  { id: "foam-vip", label: "Foam VIP", emoji: "🥛" },
  { id: "good-vibes-officer", label: "Chief Vibes Officer", emoji: "✨" },
  { id: "bug-truce", label: "Bug Truce Sponsor", emoji: "🐛" },
  { id: "espresso-patron", label: "Espresso Patron", emoji: "☕" },
  { id: "chai-diplomat", label: "Chai Diplomat", emoji: "🫖" },
  { id: "midnight-ally", label: "Midnight Ally", emoji: "🌙" },
];

export const LOGO_MESSAGES = [
  "Careful, that's a fresh roast.",
  "Yes, we are technically open 24/7.",
  "No WiFi password needed — just vibes.",
  "Powered by beans and mild optimism.",
  "Keep clicking if you enjoy pressing buttons.",
  "Psst... one more click might spill the beans.",
];

export interface LoyaltyMilestone {
  stamps: number;
  title: string;
  perk: string;
  emoji: string;
}

export const LOYALTY_MILESTONES: LoyaltyMilestone[] = [
  { stamps: 1, title: "First Sip", perk: "You officially found the secret café.", emoji: "☕" },
  { stamps: 3, title: "Regular Customer", perk: "We remember your imaginary usual order.", emoji: "🥐" },
  { stamps: 5, title: "Caffeine Addict", perk: "Your pulse is now synced to Lo-Fi beats.", emoji: "⚡" },
  { stamps: 10, title: "Coffee Royalty", perk: "You get the good mug with no chips.", emoji: "👑" },
  { stamps: 20, title: "Certified Legend", perk: "Hall of Foam status achieved forever.", emoji: "🏆" },
];

export interface QuizOption {
  label: string;
  personalityId: PersonalityId;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
}

export type PersonalityId =
  | "sleep-deprived-dev"
  | "ceo-procrastination"
  | "emotionally-unavailable-prog"
  | "caffeine-overlord"
  | "professional-overthinker"
  | "weekend-debugger";

export interface PersonalityResult {
  id: PersonalityId;
  title: string;
  subtitle: string;
  description: string;
  recommendedTierId: TierId;
  drinkOrder: string;
  accentColor: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "morning",
    prompt: "How do you start your morning?",
    options: [
      { label: "Negotiating with my 6th alarm", personalityId: "sleep-deprived-dev" },
      { label: "Checking memes before my brain boots", personalityId: "ceo-procrastination" },
      { label: "Staring at the ceiling in silent compilation", personalityId: "emotionally-unavailable-prog" },
      { label: "Coffee first. Sentences later.", personalityId: "caffeine-overlord" },
    ],
  },
  {
    id: "deadlines",
    prompt: "What's your relationship with deadlines?",
    options: [
      { label: "They're just gentle suggestions, right?", personalityId: "ceo-procrastination" },
      { label: "I love the whooshing sound they make at 2 AM", personalityId: "sleep-deprived-dev" },
      { label: "I plan 4 weeks early, then rewrite on Sunday", personalityId: "professional-overthinker" },
      { label: "I finish them on Saturday with suspicious energy", personalityId: "weekend-debugger" },
    ],
  },
  {
    id: "coffees",
    prompt: "How many coffees are too many?",
    options: [
      { label: "When my eyebrows start vibrating", personalityId: "caffeine-overlord" },
      { label: "I don't understand the question", personalityId: "sleep-deprived-dev" },
      { label: "Is tea allowed? I'm spiraling over the ratio", personalityId: "professional-overthinker" },
      { label: "Exactly as many as the current bug requires", personalityId: "weekend-debugger" },
    ],
  },
  {
    id: "broken-code",
    prompt: "What do you do when your code doesn't work?",
    options: [
      { label: "Add 14 console.logs and blame the browser", personalityId: "emotionally-unavailable-prog" },
      { label: "Close the laptop and decide it's a tomorrow problem", personalityId: "ceo-procrastination" },
      { label: "Spend 3 hours wondering if I picked the wrong font", personalityId: "professional-overthinker" },
      { label: "Fix it effortlessly on Sunday at 11 PM", personalityId: "weekend-debugger" },
    ],
  },
];

export const PERSONALITIES: Record<PersonalityId, PersonalityResult> = {
  "sleep-deprived-dev": {
    id: "sleep-deprived-dev",
    title: "The Sleep-Deprived Developer",
    subtitle: "Running on 4% battery and 100% vibes",
    description:
      "You've seen every hour of the night and somehow still think 'one quick fix' takes 5 minutes. Dark mode isn't an aesthetic choice anymore—it's survival.",
    recommendedTierId: "developer-fuel",
    drinkOrder: "Triple-shot iced espresso (no blinking)",
    accentColor: "#768B68",
  },
  "ceo-procrastination": {
    id: "ceo-procrastination",
    title: "The CEO of Procrastination",
    subtitle: "Founder & Chair of 'I'll do it after snacks'",
    description:
      "You reorganize your folders, change your theme twice, and read three unrelated Wikipedia articles before typing a single line of code. Honestly, iconic.",
    recommendedTierId: "chai-break",
    drinkOrder: "Slow-sipped masala chai & a 40-minute break",
    accentColor: "#F4D58D",
  },
  "emotionally-unavailable-prog": {
    id: "emotionally-unavailable-prog",
    title: "The Emotionally Unavailable Programmer",
    subtitle: "It's not you, it's a race condition",
    description:
      "You respond to life's biggest mysteries with a quiet sigh and a `git stash`. You deeply care about clean architecture and keeping feelings in a separate branch.",
    recommendedTierId: "actual-coffee",
    drinkOrder: "Black pour-over, zero small talk",
    accentColor: "#795548",
  },
  "caffeine-overlord": {
    id: "caffeine-overlord",
    title: "The Caffeine Overlord",
    subtitle: "Heart rate: jazz solo",
    description:
      "You can hear colors, type at the speed of mild panic, and treat decaf as a personal insult. Coffee doesn't wake you up—you wake the coffee up.",
    recommendedTierId: "ceo-of-caffeine",
    drinkOrder: "Double espresso over another espresso",
    accentColor: "#C58B54",
  },
  "professional-overthinker": {
    id: "professional-overthinker",
    title: "The Professional Overthinker",
    subtitle: "Still debating that variable name",
    description:
      "Before committing, you simulate 14,000,605 edge cases including a solar flare hitting the user's toaster. Your attention to detail is undefeated.",
    recommendedTierId: "almost-coffee",
    drinkOrder: "Oat latte with precisely 1.5°C tolerance",
    accentColor: "#E8C4B8",
  },
  "weekend-debugger": {
    id: "weekend-debugger",
    title: "The Weekend Debugger",
    subtitle: "Peak genius activates on Saturday",
    description:
      "You leave the gnarliest bugs untouched all week, only to solve them in 9 minutes on a Sunday afternoon while wearing slippers. Pure sorcery.",
    recommendedTierId: "actual-coffee",
    drinkOrder: "Cold brew with a side of triumph",
    accentColor: "#768B68",
  },
};

export function pickRandomMessage(messages: string[], exclude?: string): string {
  if (messages.length <= 1) return messages[0] ?? "";
  const pool = exclude ? messages.filter((m) => m !== exclude) : messages;
  const source = pool.length > 0 ? pool : messages;
  return source[Math.floor(Math.random() * source.length)];
}
