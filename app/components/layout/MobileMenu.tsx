"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

interface MobileMenuProps {
  navLinks: string[];
}

export default function MobileMenu({ navLinks }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="md:hidden">
      {/* Toggle Button */}
      <button
        onClick={toggleMenu}
        aria-label="Toggle menu"
        className="text-brand-muted hover:text-brand-pink transition-colors p-1"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Menu Overlay */}
      <div
        className={`absolute top-[88px] left-0 w-full bg-white shadow-xl border-t border-gray-100 p-6 flex flex-col gap-6 transition-all duration-300 ease-in-out origin-top z-50 ${
          isOpen
            ? "opacity-100 scale-y-100 translate-y-0"
            : "opacity-0 scale-y-0 -translate-y-5 pointer-events-none"
        }`}
      >
        {/* Navigation Links */}
        <div className="flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link}
              href="#"
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-brand-muted hover:text-brand-pink hover:translate-x-2 transition-all"
            >
              {link}
            </Link>
          ))}
        </div>

        {/* Mobile CTA Button (Since the desktop one is hidden on sm screens) */}
        <div className="pt-4 border-t border-gray-100">
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center px-8 py-3 bg-brand-pink text-white font-medium rounded shadow-lg shadow-brand-pink/30 hover:bg-[#FF337A] transition-all duration-300"
          >
            Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}