import type { GalleryImage } from "@/lib/types";
import { siteImages } from "./images";

// Photos shared by the café, plus the real photos on its public Zomato listing
// and official website.
export const galleryImages: GalleryImage[] = [
  {
    id: "shopfront-night",
    src: siteImages.footerBand,
    alt: "The Coffee Bean shopfront on IC Colony Road at night, with fairy lights and the round house sign",
    caption: "The shopfront at night",
    category: "Cafe",
    span: "landscape",
  },
  {
    id: "cafe-interior",
    src: siteImages.aboutInterior,
    alt: "Wooden tables and chairs inside The Coffee Bean, with a blue ceiling and a Mumbai skyline mural",
    caption: "Seats and counter inside",
    category: "Cafe",
    span: "portrait",
  },
  {
    id: "house-sign",
    src: siteImages.aboutSign,
    alt: "The Coffee Bean round sign with a garland of leaves and yellow fairy lights",
    caption: "The house sign",
    category: "Cafe",
    span: "portrait",
  },
  {
    id: "sunset-mural",
    src: siteImages.signatureMural,
    alt: "Wall art of a steaming coffee cup at sunset beside the sea, with The Coffee Bean logo on the cup",
    caption: "The sunset coffee mural",
    category: "Cafe",
    span: "portrait",
  },
  {
    id: "coffee-grinder",
    src: siteImages.signaturePour,
    alt: "Coffee grinder filled with roasted beans beside the Gateway of India mural at The Coffee Bean",
    caption: "Fresh beans at the grinder",
    category: "Coffee & drinks",
    span: "portrait",
  },
  {
    id: "iced-coffee-badge",
    src: siteImages.aboutCup,
    alt: "Iced coffee in a glass with The Coffee Bean's green house badge",
    caption: "Iced coffee with the house badge",
    category: "Coffee & drinks",
    span: "portrait",
  },
  {
    id: "sunset-iced-pour",
    src: "/images/source/gallery/gallery-3.jpg",
    alt: "A sunset-coloured iced drink in a glass with The Coffee Bean badge",
    caption: "A sunset-coloured iced pour",
    category: "Coffee & drinks",
    span: "portrait",
  },
  {
    id: "hot-cup-badge",
    src: "/images/source/gallery/gallery-1.jpeg",
    alt: "A hot cup of coffee with The Coffee Bean's round sticker",
    caption: "A hot cup with the house badge",
    category: "Coffee & drinks",
    span: "square",
  },
];

export const galleryFilters = ["All", "Cafe", "Coffee & drinks"] as const;
