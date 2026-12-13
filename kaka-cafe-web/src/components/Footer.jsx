import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ExternalLink, ShieldCheck, Heart, Sparkles, ArrowUp } from 'lucide-react';

export default function Footer({ onOpenKakaGroup }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-kaka-charcoal text-kaka-cream border-t-4 border-kaka-gold relative overflow-hidden pt-20 pb-28 md:pb-16">
      {/* Subtle jaali dark pattern overlay */}
      <div className="absolute inset-0 bg-jaali-dark opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 space-y-14">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Col 1: Brand & Moustache (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-kaka-cream p-1.5 border-2 border-kaka-gold flex items-center justify-center shadow-md">
                <img
                  src="/assets/logo.png"
                  alt="Kaka Cafe Royal Handlebar Moustache"
                  width={44}
                  height={44}
                  loading="lazy"
                  decoding="async"
                  className="w-11 h-11 object-contain"
                />
              </div>
              <div>
                <h3 className="font-serif font-black text-2xl tracking-wider text-kaka-cream">
                  KAKA CAFE
                </h3>
                <p className="text-xs font-sans font-bold text-kaka-gold uppercase tracking-widest">
                  Pure Veg - Jain - Vegan
                </p>
              </div>
            </div>

            <p className="text-xs text-kaka-parchment/80 leading-6 font-sans max-w-sm">
              We are engineers who traded blueprints for the belan to bring honest, dignified homestyle food to Yelahanka. Prepared exclusively with pure desi ghee, zero palm oil, and strict Jain friendly protocols.
            </p>

            {/* Sattvic Purity Badges */}
            <div className="flex flex-wrap gap-2.5 pt-2 text-[11px] font-bold">
              <span className="px-2.5 py-1 rounded-full bg-sattvic-green/20 text-sattvic-green border border-sattvic-green/30">
                🌿 100% Pure Veg
              </span>
              <span className="px-2.5 py-1 rounded-full bg-kaka-ochre/20 text-kaka-ochre border border-kaka-ochre/30">
                🧈 Pure Desi Ghee
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 text-kaka-cream border border-white/20">
                🚫 Zero Palm Oil
              </span>
              <Link
                to="/jain-food"
                className="px-2.5 py-1 rounded-full bg-jain-amber/20 text-jain-amber border border-jain-amber/30 hover:bg-jain-amber/30 transition-colors"
              >
                Strict Jain [J]
              </Link>
              <Link
                to="/vegan-food"
                className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30 transition-colors"
              >
                Vegan [V]
              </Link>
            </div>
          </div>

          {/* Col 2: Navigation Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-serif font-bold uppercase tracking-widest text-kaka-gold">
              Quick Portals
            </h4>
            <ul className="space-y-3 text-xs text-kaka-parchment/80 font-medium">
              <li>
                <Link to="/" className="hover:text-kaka-ochre transition-colors">
                  1. Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-kaka-ochre transition-colors">
                  2. About Heritage
                </Link>
              </li>
              <li>
                <Link to="/#offerings" className="hover:text-kaka-ochre transition-colors">
                  Cuisines &amp; Offerings
                </Link>
              </li>
              <li>
                <Link to="/#must-try" className="hover:text-kaka-ochre transition-colors">
                  Must-Try Best Sellers
                </Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-kaka-ochre transition-colors">
                  3. Shahi Menu Catalog
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-kaka-ochre transition-colors">
                  4. Photo Gallery &amp; Reviews
                </Link>
              </li>
              <li>
                <Link to="/kitty-party" className="hover:text-kaka-ochre transition-colors">
                  5. Kitty Party &amp; Micro Events
                </Link>
              </li>
              <li>
                <Link to="/catering" className="hover:text-kaka-ochre transition-colors">
                  6. Grand Outdoor Catering
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-kaka-ochre transition-colors">
                  7. Location &amp; Contact
                </Link>
              </li>
              <li>
                <Link to="/contact#faq" className="hover:text-kaka-ochre transition-colors">
                  8. Local FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Sister Syndicate: The Kaka Group (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-serif font-bold uppercase tracking-widest text-kaka-gold">
              Event Syndicate
            </h4>
            <ul className="space-y-3 text-xs text-kaka-parchment/80 font-medium">
              <li>
                <button
                  onClick={onOpenKakaGroup}
                  className="text-kaka-ochre hover:underline flex items-center gap-1 font-bold"
                >
                  <span>The Kaka Group</span>
                  <Sparkles className="w-3 h-3 text-kaka-gold" />
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenKakaGroup}
                  className="hover:text-kaka-ochre flex items-center gap-1.5 text-left text-xs cursor-pointer"
                >
                  <span>thekakagroup.in</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-kaka-gold/20 text-kaka-ochre font-bold">
                    Coming Soon
                  </span>
                </button>
              </li>
              <li>Outdoor Banquets</li>
              <li>Turnkey Mandap Decor</li>
              <li>Wedding Live Counters</li>
              <li>Corporate Galas</li>
              <li>100 to 2,000+ Guests</li>
            </ul>
          </div>

          {/* Col 4: Visit & Timings (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-serif font-bold uppercase tracking-widest text-kaka-gold">
              Visit Kaka Cafe
            </h4>
            <div className="space-y-3 text-xs text-kaka-parchment/80 leading-relaxed">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-kaka-terracotta shrink-0 mt-0.5" />
                <span>Shop No 5, Maruthi Nagar, Harohalli, Beside Sobha Althea, 5th Main Rd, Yelahanka, Bengaluru 560064</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sattvic-green shrink-0" />
                <a href="tel:+917022470962" className="text-kaka-ochre font-bold hover:underline">
                  +91 7022470962
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-kaka-gold shrink-0" />
                <a href="mailto:kakacafe.blr@gmail.com" className="hover:underline">
                  kakacafe.blr@gmail.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <svg className="w-4 h-4 text-pink-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
                <a
                  href="https://www.instagram.com/kakacafe.blr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  @kakacafe.blr
                </a>
              </p>
              <p className="text-[11px] text-kaka-gold font-serif pt-1">
                Open Daily: 10:00 AM – 10:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Regional Service Summary */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white/5 border border-kaka-gold/30 text-[11px] text-kaka-parchment/75 leading-6">
          <strong className="text-kaka-gold uppercase font-serif block mb-2">
            North Bengaluru Pure Veg Dining &amp; Outdoor Catering:
          </strong>
          <p>
            Visit Kaka Cafe beside Sobha Althea in Maruthi Nagar, Harohalli, Yelahanka for authentic pure desi ghee North Indian food, Rajasthani Dal Bati Churma, stuffed tawa parathas, Sindhi Dal Pakwaan, and Strict Jain [J] or Vegan [V] meals. Welcoming dine-in guests, delivery orders, and The Kaka Group catering bookings within 25 km across Yelahanka New Town, Jakkur, Sahakar Nagar, Vidyaranyapura, Thanisandra, Hebbal, Manyata Tech Park, Hennur, RT Nagar, Bagalur, and Kempegowda International Airport Road (Devanahalli).
          </p>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 border-t border-kaka-gold/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-kaka-parchment/60">
          <div>
            © {new Date().getFullYear()} Kaka Cafe & The Kaka Group. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-kaka-gold/20 text-kaka-ochre hover:bg-kaka-gold/30 transition-colors flex items-center gap-1.5 font-serif font-bold text-xs"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
