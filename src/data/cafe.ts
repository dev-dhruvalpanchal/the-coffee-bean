export const cafe = {
  name: "The Coffee Bean",
  shortName: "TCB",
  category: "Café",
  locality: "Borivali West, Mumbai",
  tagline: "Late-night brews. Big flavour.",
  description:
    "A neighbourhood café on IC Colony Road in Borivali West, serving espresso, slow brews, matcha, shakes, comfort plates and desserts until midnight.",
  address: {
    line1: "Shop No. 6, Rishabh Raj Astral",
    line2: "IC Colony Road No. 3, Borivali West",
    city: "Mumbai",
    state: "Maharashtra",
    postalCode: "400103",
    country: "India",
  },
  addressOneLine:
    "Shop No. 6, Rishabh Raj Astral, IC Colony Road No. 3, Borivali West, Mumbai, Maharashtra 400103",
  plusCode: "6RWX+R9 Mumbai, Maharashtra",
  geo: { lat: 19.2470706, lng: 72.84862284 },
  phoneDisplay: "+91 93092 17938",
  phoneHref: "+919309217938",
  // The phone number is verified from the Google Business Profile.
  // Confirm that this number accepts WhatsApp orders before public launch.
  whatsappNumber: "919309217938",
  hours: {
    opens: "11:00",
    closes: "00:00",
    display: "11:00 AM – 12:00 AM",
    shortDisplay: "11 AM – 12 AM",
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
  },
  rating: {
    value: 5.0,
    count: 4,
    source: "Google Business Profile",
    checked: "26 Dec 2026",
  },
  links: {
    googleProfile:
      "https://www.google.com/maps/place/?cid=6761464689447211579",
    googleReviews:
      "https://www.google.com/maps/place/?cid=6761464689447211579",
    googleWriteReview:
      "https://www.google.com/search?hl=en&q=The+Coffee+Bean+Borivali+West&ludocid=6761464689447211579#lrd=0x3be7b160cfa611cf:0x5dd58c4fafd9123b,3",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=The+Coffee+Bean%2C+Shop+No.+6%2C+Rishabh+Raj+Astral%2C+IC+Colony+Road+No.+3%2C+Borivali+West%2C+Mumbai%2C+Maharashtra+400103",
    mapEmbed:
      "https://www.google.com/maps?q=The+Coffee+Bean%2C+Shop+No.+6%2C+Rishabh+Raj+Astral%2C+IC+Colony+Road+No.+3%2C+Borivali+West%2C+Mumbai%2C+Maharashtra+400103&output=embed",
    officialWebsite: "https://www.thecoffeebean.in/",
    zomato: "https://www.zomato.com/mumbai/the-coffee-bean-dahisar-west",
    zomatoOrder:
      "https://www.zomato.com/mumbai/the-coffee-bean-dahisar-west/order",
  },
  menuSource: {
    label: "Zomato ordering page",
    checked: "26 Dec 2026",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
] as const;
