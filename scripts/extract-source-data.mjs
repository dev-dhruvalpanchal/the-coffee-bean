import fs from "node:fs";
import path from "node:path";

const dir = process.argv[2];
if (!dir) throw new Error("Pass the source directory");

function readState(file) {
  const html = fs.readFileSync(path.join(dir, file), "utf8");
  const match = html.match(/JSON\.parse\("([\s\S]*?)"\)\s*;?\s*<\/script>/);
  if (!match) throw new Error(`No preloaded state in ${file}`);
  return JSON.parse(JSON.parse(`"${match[1]}"`));
}

const order = readState("cb-zomato.html");
const photos = readState("cb-photos.html");
const restaurant = order.pages.restaurant[22720566];

const menu = restaurant.order.menuList.menus.map(({ menu: section }) => ({
  name: section.name,
  items: section.categories.flatMap(({ category }) =>
    category.items.map(({ item }) => ({
      id: item.id,
      name: item.name,
      price: item.display_price ?? item.price,
      minPrice: item.min_price,
      maxPrice: item.max_price,
      description: item.desc || "",
      veg: (item.dietary_slugs || []).includes("veg"),
      dietary: item.dietary_slugs || [],
      tags: item.tag_slugs || [],
      image: item.item_image_url || "",
      thumb: item.item_image_thumb_url || "",
      rating: item.rating,
      media: item.media || [],
      tagTexts: item.tag_texts || [],
      foodLegends: item.food_legends || null,
    }))
  ),
}));

const gallery = photos.pages.restaurant[22720566].sections.SECTION_GALLERY_PHOTOS;
const imageIds = gallery.entities.flatMap((entity) => entity.entity_ids || []);
const galleryImages = imageIds.map((id) => ({ id, ...photos.entities.IMAGES[id] }));

const out = {
  menu,
  galleryImages,
  meta: {
    name: restaurant.sections?.SECTION_RES_HEADER_DETAILS?.name,
    sections: Object.keys(restaurant.sections || {}),
  },
};

fs.mkdirSync(path.join(dir, "extracted"), { recursive: true });
fs.writeFileSync(path.join(dir, "extracted", "source.json"), JSON.stringify(out, null, 2));
console.log(
  JSON.stringify(
    {
      categories: menu.length,
      items: menu.reduce((sum, section) => sum + section.items.length, 0),
      withPhotos: menu.reduce(
        (sum, section) => sum + section.items.filter((item) => item.image).length,
        0
      ),
      galleryImages: galleryImages.length,
    },
    null,
    2
  )
);
