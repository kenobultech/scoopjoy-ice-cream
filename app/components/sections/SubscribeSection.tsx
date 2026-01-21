// src/components/sections/SubscribeSection.tsx
"use client"; // <--- Required for interactivity

import { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

export default function SubscribeSection() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Simulate an API call
      setTimeout(() => {
        setIsSubscribed(true);
      }, 500);
    }
  };

  return (
    <section className="w-full py-20 bg-brand-bg">
      <div className="container mx-auto max-w-6xl px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Image */}
        <div className="relative h-[300px] md:h-[450px] w-full flex justify-center lg:justify-start items-center order-2 lg:order-1">
          <div className="relative w-full h-full max-w-lg">
            <Image
              src="/images/3-ice-cream.png"
              alt="ScoopJoy Ice Cream Selection"
              fill
              className="object-contain drop-shadow-xl"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Right Column: Text Content */}
        <div className="space-y-6 animate-fade-in-up order-1 lg:order-2">
          <h3 className="text-xl md:text-2xl font-medium text-[#C48B9F]">
            Join the ScoopJoy Club
          </h3>
          
          <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-pink leading-[1.2]">
            Stay Cool With <br />
            Sweet Updates & Deals
          </h2>
          
          <p className="text-brand-muted text-lg leading-relaxed max-w-lg">
            Get first dibs on new flavours, special offers, and ScoopJoy exclusives.
            From weekend treats to surprise discounts, we’ll keep you updated so
            you never miss out on something sweet.
          </p>

          {/* Interactive Subscribe Form */}
          <div className="pt-6">
            {!isSubscribed ? (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-6 py-4 rounded-lg border border-brand-pink/30 bg-white text-brand-text outline-none focus:border-brand-pink focus:ring-2 focus:ring-brand-pink/20 transition-all placeholder:text-gray-400"
                />
                <button 
                  type="submit"
                  className="px-8 py-4 bg-brand-pink text-white font-medium rounded-lg shadow-lg shadow-brand-pink/20 hover:bg-[#FF337A] hover:scale-105 transition-all duration-300 whitespace-nowrap"
                >
                  Join Now
                </button>
              </form>
            ) : (
              /* Success State */
              <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg border border-green-200 max-w-md animate-fade-in">
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white shrink-0">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-green-700">You’re In!</h4>
                  <p className="text-green-600 text-sm">
                    Karibu ScoopJoy — sweet updates coming your way 🍦
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
