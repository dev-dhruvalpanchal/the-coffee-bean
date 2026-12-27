import type { Metadata, Viewport } from "next";
import {
  Bebas_Neue,
  Cormorant_Garamond,
  Inter,
  Space_Grotesk,
} from "next/font/google";
import { cafe } from "@/data/cafe";
import { siteImages } from "@/data/images";
import { getStructuredData, siteUrl } from "@/lib/seo";
import "./globals.css";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const pageTitle = "The Coffee Bean | Café & Digital Menu in Borivali West, Mumbai";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: pageTitle,
    template: "%s | The Coffee Bean",
  },
  description: cafe.description,
  applicationName: cafe.name,
  keywords: [
    "The Coffee Bean",
    "café in Borivali West",
    "coffee shop Borivali West",
    "IC Colony cafe",
    "digital menu",
    "Mumbai cafe",
    "late night coffee Mumbai",
  ],
  authors: [{ name: cafe.name }],
  creator: cafe.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: cafe.name,
    title: pageTitle,
    description: cafe.description,
    images: [
      {
        url: siteImages.ogImage,
        width: 1200,
        height: 630,
        alt: "The Coffee Bean, Borivali West — café counter at night",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: cafe.description,
    images: [siteImages.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: { telephone: true, address: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#202326",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${bebas.variable} ${inter.variable} ${spaceGrotesk.variable} ${cormorant.variable}`}
    >
      <body className="site-body bg-charcoal font-sans text-ivory antialiased">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getStructuredData()).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
