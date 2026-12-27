export type MenuItem = {
  id: string;
  name: string;
  price: number;
  description: string;
  ingredients: string;
  image: string | null;
  category: string;
  categoryId: string;
  veg: boolean;
  notVegan: boolean;
  spicy: boolean;
  kidFriendly: boolean;
  houseSpecial: boolean;
};

export type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
};

// Raw menu rows before the ingredient guide is attached in src/lib/menu.ts.
export type RawMenuItem = Omit<MenuItem, "ingredients">;

export type RawMenuCategory = {
  id: string;
  name: string;
  items: RawMenuItem[];
};

export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: "Cafe" | "Coffee & drinks";
  span: "portrait" | "landscape" | "square";
};
