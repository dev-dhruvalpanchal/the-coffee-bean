import { menuItemById, pairingSeeds } from "./menu";
import type { MenuItem } from "./types";

type PairingRule = {
  test: (item: MenuItem) => boolean;
  picks: string[];
  note: string;
};

const HOT_COFFEE = new Set([
  "classics-hot-coffee",
  "iced-black-brews",
  "artisan-coffee",
  "classics-cold-coffee",
  "frappe",
  "tcb-special",
  "chai-latte",
  "hot-chocolates",
  "ceremonial-matcha",
]);
const SAVOURY = new Set([
  "burgers",
  "fries",
  "garlic-bread",
  "sandwich",
  "nachos",
]);
const BOWLS = new Set(["protien-bowls", "protien-series"]);
const COLD_SWEET = new Set([
  "thick-shakes",
  "real-fruit-smoothies",
  "iced-tea",
]);
const TEA = new Set(["tea", "kombucha"]);

const RULES: PairingRule[] = [
  {
    test: (item) => item.categoryId === "dessert",
    picks: [
      "tea--chamomile-lavender-tea",
      "classics-hot-coffee--americano",
      "tea--hot-honey-lime-tea",
    ],
    note: "Pair a sweet finish with a gentle tea or a clean black coffee.",
  },
  {
    test: (item) => SAVOURY.has(item.categoryId),
    picks: [
      "classics-cold-coffee--classic-cold-coffee",
      "iced-tea--lemon-ice-tea",
      "iced-black-brews--peach-sparkle-kick",
    ],
    note: "A cool drink balances a crisp, savoury plate.",
  },
  {
    test: (item) => HOT_COFFEE.has(item.categoryId),
    picks: [
      "dessert--chocoholic-cookie",
      "garlic-bread--cheese-stuffed-garlic-bread",
      "dessert--walnut-banana-cake",
    ],
    note: "Add something small and sweet, or a warm bite from the kitchen.",
  },
  {
    test: (item) => BOWLS.has(item.categoryId),
    picks: [
      "iced-black-brews--cold-brew",
      "kombucha--classic-kombucha",
      "classics-hot-coffee--cortado",
    ],
    note: "Keep it light with a cold brew, kombucha or a short coffee.",
  },
  {
    test: (item) => COLD_SWEET.has(item.categoryId),
    picks: [
      "fries--large-french-fries",
      "dessert--chocoholic-cookie",
      "sandwich--pesto-paneer-toast",
    ],
    note: "Turn a cold drink into a snack break with a plate from the kitchen.",
  },
  {
    test: (item) => TEA.has(item.categoryId),
    picks: [
      "dessert--walnut-banana-cake",
      "garlic-bread--cheese-stuffed-garlic-bread",
      "sandwich--jalapeno-mushroom-toast",
    ],
    note: "A tea-friendly bite for the table.",
  },
];

const DEFAULT_RULE: PairingRule = {
  test: () => true,
  picks: [
    "classics-hot-coffee--cappuccino",
    "dessert--chocoholic-cookie",
    "tea--chamomile-lavender-tea",
  ],
  note: "A simple pairing from another part of the menu.",
};

export type PairingSuggestion = {
  item: MenuItem;
  note: string;
};

function getRule(item: MenuItem) {
  return RULES.find((rule) => rule.test(item)) ?? DEFAULT_RULE;
}

export function getPairings(item: MenuItem, limit = 2): PairingSuggestion[] {
  const rule = getRule(item);
  const result: PairingSuggestion[] = [];
  const used = new Set<string>([item.id]);

  for (const id of [...rule.picks, ...DEFAULT_RULE.picks]) {
    if (result.length >= limit) break;
    if (used.has(id)) continue;
    const pick = menuItemById.get(id);
    if (!pick) continue;
    used.add(id);
    result.push({ item: pick, note: rule.note });
  }

  return result;
}

export function getAlternatives(item: MenuItem, limit = 3): MenuItem[] {
  const sameCategory = (
    [...(menuItemById.values())].filter(
      (candidate) =>
        candidate.categoryId === item.categoryId && candidate.id !== item.id
    ) as MenuItem[]
  ).sort((a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image)));

  return sameCategory.slice(0, limit);
}

export type SeedPair = {
  item: MenuItem;
  partner: MenuItem;
  note: string;
};

export function getSeedPair(seedId: string): SeedPair | null {
  for (const candidateId of [seedId, ...pairingSeeds]) {
    const seed = menuItemById.get(candidateId);
    if (!seed) continue;
    const partner = getPairings(seed, 1)[0];
    if (partner) {
      return { item: seed, partner: partner.item, note: partner.note };
    }
  }
  return null;
}

export function getNextSeed(currentSeedId: string, direction = 1): string {
  const index = pairingSeeds.indexOf(currentSeedId);
  const nextIndex =
    (index + direction + pairingSeeds.length) % pairingSeeds.length;
  return pairingSeeds[nextIndex];
}
