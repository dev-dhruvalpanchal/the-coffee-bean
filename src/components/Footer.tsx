import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Star,
} from "lucide-react";
import Image from "next/image";
import { cafe, navLinks } from "@/data/cafe";
import { siteImages } from "@/data/images";
import { menuStats } from "@/lib/menu";
import { FooterTopButton } from "./FooterTopButton";
import { QrCodeCard } from "./QrCodeCard";

const menuHighlights = [
  { label: "TCB Special", href: "#signature" },
  { label: "Full digital menu", href: "#menu" },
  { label: "Full menu list", href: "#menu-list" },
  { label: "House picks & pairings", href: "#signature" },
  { label: "Gallery", href: "#gallery" },
];

export function Footer() {
  return (
    <footer className="grain relative overflow-hidden border-t border-concrete/30 bg-ink">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: `url(${siteImages.footerBand})`,
          backgroundSize: "cover",
          backgroundPosition: "center 65%",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-ink via-ink/95 to-ink"
      />
      <div
        aria-hidden="true"
        className="blueprint absolute inset-0 opacity-30"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-10 pt-16 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#home" className="group inline-flex items-center gap-3">
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-1 ring-burnt/70 transition-transform duration-500 group-hover:rotate-6">
                <Image
                  src={siteImages.logoBadge}
                  alt="The Coffee Bean house badge"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <span className="font-display text-[2.2rem] leading-none tracking-[0.035em] text-ivory">
                THE COFFEE <span className="text-burnt">BEAN</span>
              </span>
            </a>
            <p className="mt-5 max-w-md font-editorial text-xl italic leading-snug text-ivory/70">
              Late-night brews. Big flavour. On IC Colony Road, Borivali West.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/50">
              {menuStats.items} menu items across {menuStats.categories}{" "}
              categories. Open daily from {cafe.hours.display}.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-heading text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ivory/60">
              <span className="inline-flex items-center gap-2">
                <Star size={13} className="fill-burnt text-burnt" aria-hidden="true" />
                {cafe.rating.value.toFixed(1)} on Google · {cafe.rating.count} reviews
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock size={13} className="text-burnt-light" aria-hidden="true" />
                {cafe.hours.shortDisplay}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="font-heading text-[0.58rem] font-bold uppercase tracking-[0.22em] text-burnt-light">
                Explore
              </p>
              <ul className="mt-4 grid gap-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="font-heading text-[0.82rem] font-medium text-ivory/65 transition-colors hover:text-burnt-light"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-heading text-[0.58rem] font-bold uppercase tracking-[0.22em] text-burnt-light">
                Menu
              </p>
              <ul className="mt-4 grid gap-2.5">
                {menuHighlights.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-heading text-[0.82rem] font-medium text-ivory/65 transition-colors hover:text-burnt-light"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="font-heading text-[0.58rem] font-bold uppercase tracking-[0.22em] text-burnt-light">
                Contact
              </p>
              <ul className="mt-4 grid gap-3 text-[0.82rem] text-ivory/65">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    size={15}
                    className="mt-0.5 shrink-0 text-burnt-light"
                    aria-hidden="true"
                  />
                  <a
                    href={cafe.links.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="leading-relaxed transition-colors hover:text-burnt-light"
                  >
                    {cafe.addressOneLine}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone
                    size={15}
                    className="shrink-0 text-burnt-light"
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:${cafe.phoneHref}`}
                    className="transition-colors hover:text-burnt-light"
                  >
                    {cafe.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <ArrowUpRight
                    size={15}
                    className="mt-0.5 shrink-0 text-burnt-light"
                    aria-hidden="true"
                  />
                  <span className="grid gap-2">
                    <a
                      href={cafe.links.zomatoOrder}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-burnt-light"
                    >
                      Menu listing on Zomato
                      <ExternalLink size={11} aria-hidden="true" />
                    </a>
                    <a
                      href={cafe.links.officialWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-burnt-light"
                    >
                      thecoffeebean.in
                      <ExternalLink size={11} aria-hidden="true" />
                    </a>
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 border-t border-concrete/25 pt-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <QrCodeCard />
          </div>
          <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
            <p className="max-w-sm text-[0.72rem] leading-relaxed text-ivory/45 lg:text-right">
              We did not find a verified Instagram or Facebook page for this
              café, so no social links are shown.
            </p>
            <FooterTopButton />
          </div>
        </div>

        <div className="mt-10 grid gap-3 border-t border-concrete/20 pt-6 text-[0.68rem] leading-relaxed text-ivory/40 md:grid-cols-2">
          <p>
            © {new Date().getFullYear()} {cafe.name}, Borivali West. Site built
            to present the café&apos;s verified public information.
          </p>
          <p className="md:text-right">
            Menu names and prices: {cafe.menuSource.label}, checked{" "}
            {cafe.menuSource.checked}. Dish photos: café photos and free
            licensed photos (Wikimedia Commons). Background videos: free-license
            stock coffee clips from Pexels. Café photos: shared by the café.
            Ratings and hours: {cafe.rating.source}, checked{" "}
            {cafe.rating.checked}. Ingredients are a general guide. Prices and
            availability can change. Confirm with the café.
          </p>
        </div>
      </div>
    </footer>
  );
}
