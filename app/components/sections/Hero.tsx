// src/components/sections/Hero.tsx
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center pt-8 pb-20">
      <div className="container mx-auto max-w-7xl px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="space-y-6 animate-fade-in-up">
          <h3 className="text-xl md:text-2xl font-medium text-[#C48B9F]">
            Discover happiness in every scoop
          </h3>
          
          <h1 className="text-5xl md:text-7xl font-bold font-display leading-[1.15] text-brand-text">
            <span className="text-brand-pink">Scoop</span> the <span className="text-brand-pink">Joy</span> of <br />
            <span className="text-brand-pink">Sweet</span> & creamy <span className="text-brand-pink">Moments</span>
          </h1>
          
          <p className="text-brand-muted text-lg leading-relaxed max-w-lg">
            ScoopJoy brings you irresistibly smooth ice cream made to lift your mood. 
            From classic favourites to bold new flavours, every scoop is crafted to 
            melt stress away and turn ordinary days into sweet celebrations.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-4">
            <button className="px-10 py-4 bg-brand-pink text-white font-semibold rounded shadow-xl shadow-brand-pink/30 hover:scale-105 transition-transform duration-300">
              Order ScoopJoy
            </button>
            <button className="px-10 py-4 border border-brand-pink/50 text-brand-text font-medium rounded hover:bg-brand-pink/5 transition-colors">
              How We Make Joy
            </button>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-12 pt-8">
            <div>
              <h4 className="text-2xl font-bold text-brand-text">200+</h4>
              <p className="text-brand-text font-medium">Flavours</p>
            </div>
            <div>
              <h4 className="text-2xl font-bold text-brand-text">20+</h4>
              <p className="text-brand-text font-medium">Sweet Deals</p>
            </div>
            <div>
              <h4 className="text-2xl font-bold text-brand-text">300+</h4>
              <p className="text-brand-text font-medium">Happy Scoopers</p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative w-full h-[500px] md:h-[650px] flex justify-center lg:justify-end items-center">
          <div className="relative w-full h-full">
            <Image
              src="/images/ice-cream-bg.png" 
              alt="ScoopJoy Ice Cream Splash"
              fill
              className="object-contain drop-shadow-2xl"
              priority
            />
            
            {/* Decorative Splashes */}
            <div className="absolute top-20 right-20 w-4 h-4 bg-blue-400 rounded-full blur-sm" />
            <div className="absolute bottom-40 left-20 w-6 h-6 bg-yellow-400 rounded-full blur-sm" />
            <div className="absolute top-1/2 left-10 w-3 h-3 bg-pink-500 rounded-full blur-sm" />
          </div>
        </div>

      </div>
    </section>
  );
}
