import Navbar from "@/components/coffee/Navbar";
import Hero from "@/components/coffee/Hero";
import FeatureCards from "@/components/coffee/FeatureCards";
import MenuSection from "@/components/coffee/MenuSection";
import PromoBanner from "@/components/coffee/PromoBanner";
import ReviewsSection from "@/components/coffee/ReviewsSection";
import AboutSection from "@/components/coffee/AboutSection";
import CoffeeProcess from "@/components/coffee/CoffeeProcess";
import ContactSection from "@/components/coffee/ContactSection";
import LocationSection from "@/components/coffee/LocationSection";
import Footer from "@/components/coffee/Footer";
import BackToTop from "@/components/coffee/BackToTop";
import DessertBreakfast3DRing from "@/components/coffee/DessertBreakfast3DRing";
export default function Home() {
  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:bg-espresso focus:text-cream focus:px-4 focus:py-2 focus:rounded-full"
      >
        Skip to main content
      </a>
      <Navbar />
      <main>
        <Hero />
        <FeatureCards />
        <DessertBreakfast3DRing />
        <MenuSection />
        <PromoBanner />
        <ReviewsSection />
        <AboutSection />
        <CoffeeProcess />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
