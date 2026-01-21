// src/components/sections/AboutSection.tsx
import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="w-full py-20 bg-brand-bg">
      <div className="container mx-auto max-w-6xl px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Text Content */}
        <div className="space-y-6 animate-fade-in-up">
          {/* Subheading */}
          <h3 className="text-xl md:text-2xl font-medium text-[#C48B9F]">
            About ScoopJoy
          </h3>
          
          {/* Main Heading */}
          <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-pink leading-[1.2]">
            Crafted to Chill You <br />
            Scoop by Scoop
          </h2>
          
          {/* Paragraph */}
          <p className="text-brand-muted text-lg leading-relaxed max-w-lg">
            ScoopJoy was born from a love for all things sweet and joyful. We blend
            premium ingredients with playful creativity to create ice cream that
            delights your taste buds and cools your soul. Every bowl is carefully
            crafted to turn simple moments into unforgettable, creamy memories.
          </p>

          {/* Button */}
          <div className="pt-2">
            <button className="px-10 py-3.5 bg-brand-pink text-white font-medium rounded shadow-lg shadow-brand-pink/20 hover:bg-[#FF337A] hover:scale-105 transition-all duration-300">
              Discover Our Story
            </button>
          </div>
        </div>

        {/* Right Column: Image */}
        <div className="relative h-[350px] md:h-[500px] w-full flex justify-center lg:justify-end items-center">
          <div className="relative w-full h-full max-w-md">
            <Image
              src="/images/bowl-ice-cream.png"
              alt="ScoopJoy Creamy Ice Cream Bowl"
              fill
              className="object-contain drop-shadow-xl"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
