// src/components/layout/Navbar.tsx
import Link from "next/link";
import { Search, ShoppingCart } from "lucide-react";
import MobileMenu from "./MobileMenu"; // Import the new component

export default function Navbar() {
  const navLinks = ["Home", "Product", "About us", "Testimonials"];

  return (
    // Added 'relative' here so absolute positioning in MobileMenu works relative to this container
    <nav className="relative w-full py-6 px-4 md:px-0">
      <div className="container mx-auto max-w-7xl flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="relative w-8 h-8">
            <span className="text-3xl">🍦</span>
          </div>
          <span className="text-3xl font-display font-bold text-brand-pink">
            Cream
          </span>
        </Link>

        {/* Links - Hidden on mobile, visible on desktop */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link} 
              href="#" 
              className="text-brand-muted font-medium hover:text-brand-pink transition-colors"
            >
              {link}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <button className="text-brand-muted hover:text-brand-pink transition-colors">
            <Search className="w-5 h-5" />
          </button>
          
          <button className="text-brand-muted hover:text-brand-pink transition-colors">
            <ShoppingCart className="w-5 h-5" />
          </button>

          {/* Desktop Contact Button */}
          <Link 
            href="/contact"
            className="hidden sm:block px-8 py-3 bg-brand-pink text-white font-medium rounded shadow-lg shadow-brand-pink/30 hover:bg-[#FF337A] transition-all duration-300"
          >
            Contact us
          </Link>

          {/* Mobile Menu Trigger */}
          <MobileMenu navLinks={navLinks} />
        </div>
      </div>
    </nav>
  );
}