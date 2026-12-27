import { About } from "@/components/About";
import { CafeFilm } from "@/components/CafeFilm";
import { DishModal } from "@/components/DishModal";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { IntroCurtain } from "@/components/IntroCurtain";
import { Location } from "@/components/Location";
import { Marquee } from "@/components/Marquee";
import { MenuList } from "@/components/MenuList";
import { MenuSection } from "@/components/MenuSection";
import { Navbar } from "@/components/Navbar";
import { Reviews } from "@/components/Reviews";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Signature } from "@/components/Signature";
import { StoreProvider } from "@/components/store/StoreProvider";

export default function HomePage() {
  return (
    <StoreProvider>
      <IntroCurtain />
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Signature />
        <CafeFilm />
        <MenuSection />
        <MenuList />
        <Gallery />
        <Reviews />
        <Location />
      </main>
      <Footer />
      <FloatingActions />
      <DishModal />
    </StoreProvider>
  );
}
