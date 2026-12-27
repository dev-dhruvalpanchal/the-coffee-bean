import { menuCategories as rawCategories } from "@/data/menu";
import dishImages from "@/data/dish-images.json";
import { ingredientsById } from "@/data/ingredients";
import type { MenuCategory, MenuItem } from "./types";

import { normalizeText } from "./utils";

const extraImages = dishImages as Record<string, string>;

// Fill in the ingredient guide and the licensed dish photo for items that have
// no photo on the café's public ordering page.
export const menuCategories: MenuCategory[] = rawCategories.map((category) => ({
  ...category,
  items: category.items.map((item) => ({
    ...item,
    image: item.image ?? extraImages[item.id] ?? null,
    ingredients:
      ingredientsById[item.id] ?? "Ask the café for ingredients and allergens.",
  })),
}));

export const allMenuItems: MenuItem[] = menuCategories.flatMap(
  (category) => category.items
);

export const menuItemById = new Map<string, MenuItem>(
  allMenuItems.map((item) => [item.id, item])
);

export const categoryById = new Map(
  menuCategories.map((category) => [category.id, category])
);

export const menuStats = {
  categories: menuCategories.length,
  items: allMenuItems.length,
  withPhotos: allMenuItems.filter((item) => item.image).length,
};

export const searchIndex = allMenuItems.map((item) => ({
  item,
  haystack: normalizeText(
    `${item.name} ${item.category} ${item.description} ${item.ingredients} ${item.houseSpecial ? "signature house special" : ""}`
  ),
}));

export const photoBackedPickIds = [
  "classics-hot-coffee--cappuccino",
  "iced-black-brews--iced-spanish-latte",
  "classics-cold-coffee--mocha-cold-coffee",
  "protien-bowls--almond-raisins-bowl",
];

export const pairingSeeds = [
  "classics-hot-coffee--cappuccino",
  "classics-cold-coffee--mocha-cold-coffee",
  "protien-bowls--almond-raisins-bowl",
  "dessert--chocolate-ooze",
  "classics-hot-coffee--cafe-latte",
  "tcb-special--chicory-velvet",
];

export const NO_DESCRIPTION_COPY =
  "No description listed on the café's ordering page. Ask the café for ingredients and allergens.";
