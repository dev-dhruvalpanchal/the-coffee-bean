import { cafe } from "@/data/cafe";
import { siteImages } from "@/data/images";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.thecoffeebean.in"
).replace(/\/$/, "");

export function getStructuredData() {
  const schemaDays = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  return {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "@id": `${siteUrl}/#cafe`,
    name: cafe.name,
    url: siteUrl,
    description: cafe.description,
    image: [
      `${siteUrl}${siteImages.hero}`,
      `${siteUrl}${siteImages.signaturePour}`,
      `${siteUrl}/og-image.jpg`,
    ],
    logo: `${siteUrl}${siteImages.logoBadge}`,
    telephone: cafe.phoneHref,
    hasMap: cafe.links.googleProfile,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${cafe.address.line1}, ${cafe.address.line2}`,
      addressLocality: cafe.address.city,
      addressRegion: cafe.address.state,
      postalCode: cafe.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: cafe.geo.lat,
      longitude: cafe.geo.lng,
    },
    openingHoursSpecification: schemaDays.map((day) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${day}`,
      opens: cafe.hours.opens,
      closes: cafe.hours.closes,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: cafe.rating.value.toFixed(1),
      reviewCount: cafe.rating.count,
      bestRating: "5",
      worstRating: "1",
    },
    servesCuisine: ["Cafe", "Coffee", "Desserts", "Fast Food"],
    hasMenu: cafe.links.zomatoOrder,
    sameAs: [
      cafe.links.officialWebsite,
      cafe.links.zomato,
      cafe.links.googleProfile,
    ],
  };
}
