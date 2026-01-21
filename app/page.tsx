// src/app/page.tsx
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import ProductGrid from "./components/sections/ProductGrid";
import ExploreSection from "./components/sections/ExploreSection";
import AboutSection from "./components/sections/AboutSection";
import TestimonialsSection from "./components/sections/TestimonialSection";
import SubscribeSection from "./components/sections/SubscribeSection";
import Footer from "./components/layout/Footer";
export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Navbar />
      <Hero />
      <ProductGrid />
      <ExploreSection />
      <AboutSection />
      <TestimonialsSection />
      <SubscribeSection />
      <Footer />
    </main>
  );
}
