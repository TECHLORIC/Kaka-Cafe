import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Home', title: 'Kaka Cafe Yelahanka Home' },
  { to: '/about', label: 'About', title: 'About Kaka Cafe Pure Veg Heritage' },
  { to: '/#offerings', label: 'Offerings', title: 'North Indian, Rajasthani & Punjabi Offerings' },
  { to: '/menu', label: 'Menu', title: 'Pure Veg, Vegan & Strict Jain Menu' },
  { to: '/gallery', label: 'Gallery', title: 'Kaka Cafe Photos & Google Reviews' },
  { to: '/kitty-party', label: 'Kitty Party', title: 'Host Birthday & Kitty Parties in Yelahanka' },
  { to: '/catering', label: 'Catering', title: 'The Kaka Group Pure Veg Catering Bengaluru' },
  { to: '/contact', label: 'Contact', title: 'Kaka Cafe Yelahanka Location, Hours & FAQs' },
];

export default function Navbar({ onOpenOrderOnline }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const normalizedPath =
    location.pathname.length > 1
      ? location.pathname.replace(/\/+$/, '')
      : '/';

  const isLinkActive = (to) => {
    if (to === '/#offerings') {
      return normalizedPath === '/' && location.hash === '#offerings';
    }
    if (to === '/') {
      return normalizedPath === '/' && location.hash !== '#offerings';
    }
    return normalizedPath === to;
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (to) => {
    setIsOpen(false);
    if (to === '/' && normalizedPath === '/' && !location.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (to === '/#offerings' && normalizedPath === '/' && location.hash === '#offerings') {
      const el = document.getElementById('offerings');
      if (el) {
        const y = el.getBoundingClientRect().top + window.pageYOffset - 85;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-kaka-charcoal/95 backdrop-blur-md shadow-2xl border-b border-kaka-gold/50 py-2.5'
          : 'bg-black/75 backdrop-blur-md shadow-xl border-b border-kaka-gold/30 py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Left Zone: Brand Logo with Handlebar Moustache */}
        <Link
          to="/"
          onClick={() => handleNavClick('/')}
          className="flex items-center gap-3.5 cursor-pointer group select-none shrink-0"
        >
          <div className="relative w-[50px] h-[50px] sm:w-[58px] sm:h-[58px] rounded-full bg-[#FFFDF7] p-1.5 border-2 border-[#FAB818] flex items-center justify-center overflow-hidden shadow-[0_0_15px_rgba(250,184,24,0.4)] group-hover:scale-105 transition-transform shrink-0">
            <img
              src="/assets/logo.png"
              alt="Kaka Cafe Yelahanka — Pure Veg North Indian & Rajasthani Restaurant Logo"
              width={58}
              height={58}
              decoding="async"
              className="w-full h-full object-contain filter drop-shadow-sm"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-black text-xl sm:text-2xl tracking-wider text-white group-hover:text-kaka-ochre transition-colors flex items-center gap-1.5 leading-tight">
              KAKA CAFE
              <span className="w-2.5 h-2.5 rounded-full bg-sattvic-green" title="100% Pure Veg" />
            </span>
            <span className="text-[10px] sm:text-[11px] tracking-widest text-[#FAB818] uppercase font-sans font-bold">
              Pure Veg - Jain - Vegan
            </span>
          </div>
        </Link>

        {/* Center Zone: Centered Navigation Links */}
        <nav aria-label="Main Navigation" className="hidden lg:flex flex-1 items-center justify-center gap-1 xl:gap-1.5">
          {NAV_LINKS.map((link) => {
            const isActive = isLinkActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                title={link.title}
                onClick={() => handleNavClick(link.to)}
                className={`whitespace-nowrap px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-sans font-semibold tracking-wide transition-all ${
                  isActive
                    ? 'text-kaka-ochre bg-white/10 shadow-sm border border-kaka-gold/30 font-bold'
                    : 'text-white/90 hover:text-kaka-ochre hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Zone: Order Online CTA + Mobile Hamburger */}
        <div className="flex items-center justify-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenOrderOnline}
            className="hidden sm:inline-flex items-center justify-center py-2.5 px-5 sm:px-6 rounded-xl bg-gradient-to-r from-kaka-ochre via-[#F5B418] to-kaka-gold text-kaka-charcoal font-sans font-extrabold text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95 border border-kaka-gold"
          >
            Order Online
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-xl bg-black/50 text-kaka-ochre hover:bg-black/70 transition-colors border border-kaka-gold/40"
            aria-label="Toggle Navigation Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-down Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-kaka-charcoal/98 backdrop-blur-xl border-b-2 border-kaka-gold px-4 py-6 shadow-2xl max-h-[calc(100dvh-76px)] overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-2">
              {NAV_LINKS.map((link) => {
                const isActive = isLinkActive(link.to);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    title={link.title}
                    onClick={() => handleNavClick(link.to)}
                    className={`block text-left px-4 py-3 rounded-xl font-sans text-sm font-bold transition-all ${
                      isActive
                        ? 'bg-kaka-ochre text-kaka-charcoal font-extrabold shadow-sm'
                        : 'text-white hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-4 border-t border-kaka-gold/20 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenOrderOnline();
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-kaka-ochre via-[#FFD050] to-kaka-gold text-kaka-charcoal font-sans font-bold text-sm text-center shadow-md active:scale-95 transition-transform"
                >
                  Order Online (Zomato • Swiggy • WhatsApp)
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
