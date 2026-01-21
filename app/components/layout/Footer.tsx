// src/components/layout/Footer.tsx
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-[#9a3d50] pt-16 pb-8 text-white">
      <div className="container mx-auto max-w-6xl px-4">
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12">
          
          {/* Column 1: Brand & Description */}
          <div className="md:col-span-5 space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="relative w-8 h-8">
                <span className="text-3xl">🍨</span>
              </div>
              <span className="text-3xl font-display font-bold text-brand-pink">
                ScoopJoy
              </span>
            </Link>
            
            <p className="text-white/80 text-sm leading-relaxed pr-4">
              ScoopJoy is all about spreading happiness, one scoop at a time.
              We serve creamy, flavour-packed ice cream made with love.
            </p>
          </div>

          {/* Column 2: Short Links */}
          <div className="md:col-span-3">
            <h3 className="text-xl font-display font-medium mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {["Home", "Products", "About Us", "Testimonials"].map((link) => (
                <li key={link}>
                  <Link 
                    href="#" 
                    className="text-white/80 hover:text-brand-pink transition-colors text-sm font-medium"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Gallery */}
          <div className="md:col-span-4">
            <h3 className="text-xl font-display font-medium mb-6">
              Scoop Gallery
            </h3>
            <div className="flex gap-4">
              {[1, 2, 3].map((num) => (
                <div key={num} className="relative w-20 h-20 rounded-xl overflow-hidden bg-white/10">
                  <Image
                    src={`/images/cup-${num}.jpeg`}
                    alt="ScoopJoy Ice Cream"
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Unified Bottom Bar (Single Border) */}
        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/60">
          
          {/* Left: Copyright */}
          <p className="order-2 md:order-1 text-center md:text-left">
            © 2025 ScoopJoy Ice Cream.
          </p>

          {/* Center: Developer Credit */}
          <p className="order-1 md:order-2 text-center">
            Built by{" "}
            <a 
              href="mailto:obulken10@gmail.com" 
              className="text-white/90 hover:text-brand-pink font-medium transition-colors"
              title="Fullstack Veteran Developer"
            >
              Kenneth Obul (obulken10@gmail.com)
            </a>
          </p>

          {/* Right: Legal Links */}
          <div className="order-3 flex gap-6">
            <Link href="#" className="hover:text-brand-pink transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-brand-pink transition-colors">Terms</Link>
          </div>

        </div>

      </div>
    </footer>
  );
}