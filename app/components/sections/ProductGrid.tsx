// src/components/sections/ProductGrid.tsx
import Image from "next/image";
import { Star } from "lucide-react";

// Mock Data (Prices in Ksh)
const products = [
  {
    id: 1,
    name: "Red Velvet Swirl",
    price: 350,
    rating: 4.5,
    image: "/images/ice-1.jpeg" // Ensure this image exists
  },
  {
    id: 2,
    name: "Vanilla Cone",
    price: 250,
    rating: 4.0,
    image: "/images/ice-2.jpeg"
  },
  {
    id: 3,
    name: "Choco Hazelnut",
    price: 400,
    rating: 4.8,
    image: "/images/ice-3.jpeg"
  },
  {
    id: 4,
    name: "Strawberry Bliss",
    price: 350,
    rating: 4.2,
    image: "/images/ice-4.jpeg"
  },
  {
    id: 5,
    name: "Berry Parfait",
    price: 450,
    rating: 4.7,
    image: "/images/ice-5.jpeg"
  },
  {
    id: 6,
    name: "Fruit Delight",
    price: 300,
    rating: 4.1,
    image: "/images/ice-6.jpeg"
  }
];

export default function ProductGrid() {
  return (
    <section className="w-full py-20 bg-brand-bg">
      <div className="container mx-auto max-w-6xl px-4">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-semibold text-[#A06E7E]">
            Explore Different Flavour
          </h2>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {products.map((item) => (
            <div key={item.id} className="group flex flex-col items-center">
              
              {/* Image Container */}
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-4 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Product Info */}
              <div className="w-full space-y-2">
                
                {/* Name & Price Row */}
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-medium text-brand-text">
                    {item.name}
                  </h3>
                  <span className="text-xl font-bold text-brand-text">
                    Ksh {item.price}
                  </span>
                </div>

                {/* Ratings Row */}
                <div className="flex justify-between items-center">
                  <div className="flex gap-1 text-[#FF8A00]">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < Math.floor(item.rating) ? "fill-current" : "text-gray-300 fill-gray-300"}`} 
                      />
                    ))}
                  </div>
                  <span className="text-brand-muted font-medium">
                    {item.rating.toFixed(1)}
                  </span>
                </div>

                {/* Buttons Row */}
                <div className="flex gap-4 pt-4">
                  <button className="flex-1 py-2.5 bg-brand-pink text-white font-medium rounded shadow-md shadow-brand-pink/20 hover:bg-[#FF337A] transition-colors">
                    Buy Now
                  </button>
                  <button className="flex-1 py-2.5 border border-brand-pink text-brand-pink font-medium rounded hover:bg-brand-pink/5 transition-colors">
                    Add to Cart
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}