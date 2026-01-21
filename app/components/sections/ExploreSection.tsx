// src/components/sections/ExploreSection.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

// Data Structure: Mapping categories to their specific images
const categoryImages = {
  cup:  ["/images/cup-1.jpeg", "/images/cup-2.jpeg", "/images/cup-3.jpeg"],
  cone: ["/images/cone-1.jpeg", "/images/cone-2.jpeg", "/images/cone-3.jpeg"],
  cake: ["/images/cake-1.jpeg", "/images/cake-2.jpeg", "/images/cake-3.jpeg"],
};

// Define available categories type
type Category = "cone" | "cup" | "cake";

export default function ExploreSection() {
  // State 1: Which category is selected? (Default to 'cup' per screenshot)
  const [activeCategory, setActiveCategory] = useState<Category>("cup");
  
  // State 2: Which image index (0, 1, or 2) is currently showing?
  const [currentIndex, setCurrentIndex] = useState(0);

  // Get the array of 3 images for the current category
  const currentImages = categoryImages[activeCategory];

  // Handlers
  const handleNext = () => {
    setCurrentIndex((prev) => (prev === currentImages.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? currentImages.length - 1 : prev - 1));
  };

  const switchCategory = (category: Category) => {
    setActiveCategory(category);
    setCurrentIndex(0); // Reset to first image when switching categories
  };

  return (
    <section className="w-full py-20 bg-brand-bg">
      <div className="container mx-auto max-w-4xl px-4 flex flex-col items-center">
        
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-display font-semibold text-[#A06E7E] mb-12">
          Explore The Coolest Cream
        </h2>

        {/* Carousel Area */}
        <div className="flex items-center gap-4 md:gap-12 w-full justify-center mb-12">
          
          {/* Left Arrow (Outlined Pink) */}
          <button 
            onClick={handlePrev}
            className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center border border-brand-pink text-brand-pink rounded hover:bg-brand-pink hover:text-white transition-all duration-300"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>

          {/* Main Image Display */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-xl bg-white">
            <Image
              key={`${activeCategory}-${currentIndex}`} // Key forces re-render for animation
              src={currentImages[currentIndex]}
              alt={`${activeCategory} view ${currentIndex + 1}`}
              fill
              className="object-cover animate-fade-in" 
            />
          </div>

          {/* Right Arrow (Filled Pink) */}
          <button 
            onClick={handleNext}
            className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center bg-brand-pink text-white rounded shadow-lg shadow-brand-pink/30 hover:scale-105 transition-all duration-300"
          >
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>

        {/* Category Selectors (Pills) */}
        <div className="flex items-center gap-6">
          {(["cone", "cup", "cake"] as Category[]).map((cat) => (
            <button
              key={cat}
              onClick={() => switchCategory(cat)}
              className={`
                px-8 py-2.5 rounded-full font-medium transition-all duration-300 capitalize min-w-[100px]
                ${activeCategory === cat 
                  ? "bg-brand-pink text-white shadow-md shadow-brand-pink/30" 
                  : "border border-brand-pink/40 text-[#A06E7E] hover:border-brand-pink hover:text-brand-pink bg-transparent"}
              `}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}