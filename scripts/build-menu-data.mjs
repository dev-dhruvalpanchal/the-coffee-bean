import fs from "node:fs";
import path from "node:path";

const sourceFile = process.argv[2];
if (!sourceFile) throw new Error("Pass the extracted source.json path");
const data = JSON.parse(fs.readFileSync(sourceFile, "utf8"));

const slug = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const dishDir = path.resolve("public/images/source/dish");

const categories = data.menu.map((section) => {
  const categoryId = slug(section.name);
  return {
    id: categoryId,
    name: section.name,
    items: section.items.map((item) => {
      const base = path.join(dishDir, slug(item.name));
      const imageFile = [".jpg", ".jpeg", ".png", ".webp"].find((ext) =>
        fs.existsSync(`${base}${ext}`)
      );
      const tags = item.tags || [];
      return {
        id: `${categoryId}--${slug(item.name)}`,
        name: item.name,
        price: item.price,
        description: (item.description || "").replace(/\s+/g, " ").trim(),
        image: imageFile ? `/images/source/dish/${path.basename(base)}${imageFile}` : null,
        category: section.name,
        categoryId,
        veg: Boolean(item.veg),
        notVegan: tags.includes("sf-not-vegan"),
        spicy: tags.includes("sf-spicy"),
        kidFriendly: tags.includes("sf-kid-friendly"),
        houseSpecial: section.name === "TCB Special",
      };
    }),
  };
});

const header = `// AUTO-GENERATED from the café's public Zomato ordering page (checked 26 Dec 2026).
// Item names, categories, prices and descriptions are kept as listed. Missing descriptions are left empty.
// Source: https://www.zomato.com/mumbai/the-coffee-bean-dahisar-west/order
import type { MenuCategory } from "@/lib/types";

`;

const body = `export const menuCategories: MenuCategory[] = ${JSON.stringify(categories, null, 2)};\n`;

fs.mkdirSync("src/data", { recursive: true });
fs.writeFileSync("src/data/menu.ts", header + body);
console.log(
  `Wrote src/data/menu.ts: ${categories.length} categories, ${categories.reduce(
    (sum, category) => sum + category.items.length,
    0
  )} items`
);
