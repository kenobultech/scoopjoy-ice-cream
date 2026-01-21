// src/components/sections/TestimonialsSection.tsx
import Image from "next/image";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Jiske Keaty",
    image: "/images/testimonial-1.jpeg",
    rating: 5,
    text: "ScoopJoy’s Red Velvet Swirl is a real mood lifter. Smooth, rich, and just the right sweetness — perfect after a long Nairobi day."
  },
  {
    id: 2,
    name: "Rob Philly",
    image: "/images/testimonial-2.jpeg",
    rating: 5,
    text: "That Vanilla Bean is something else. Fresh, creamy, and very satisfying. You can tell it’s made with care — worth every shilling."
  },
  {
    id: 3,
    name: "Urmi Dhana",
    image: "/images/testimonial-3.jpeg",
    rating: 4,
    text: "The vibe at ScoopJoy is calm and welcoming. Great flavours, friendly service, and the perfect place to chill with friends."
  }
];

export default function TestimonialsSection() {
  return (
    <section className="w-full py-24 bg-brand-bg">
      <div className="container mx-auto max-w-6xl px-4">
        
        {/* elegant Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-semibold text-[#A06E7E]">
            What Our Customers Say
          </h2>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div 
              key={item.id} 
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center"
            >
              
              {/* Avatar */}
              <div className="relative w-24 h-24 mb-6 rounded-full overflow-hidden border-2 border-brand-bg">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Name */}
              <h3 className="text-xl font-display font-bold text-brand-pink mb-2">
                {item.name}
              </h3>

              {/* Stars */}
              <div className="flex gap-1 mb-4 text-[#FF8A00]">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < item.rating ? "fill-current" : "text-gray-300"}`} 
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-brand-muted text-sm leading-relaxed max-w-xs">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* Read More Button */}
        <div className="flex justify-center mt-16">
          <button className="px-12 py-4 bg-brand-pink text-white font-medium rounded shadow-lg shadow-brand-pink/30 hover:bg-[#FF337A] hover:scale-105 transition-transform duration-300">
            See More Reviews
          </button>
        </div>

      </div>
    </section>
  );
}
