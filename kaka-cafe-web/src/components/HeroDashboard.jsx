import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Utensils, PartyPopper, Phone, Mail, Clock, ArrowRight, Sparkles, X } from 'lucide-react';

export default function HeroDashboard({ onOpenKakaGroup, onOpenOrderOnline }) {
  const [hoverBox1, setHoverBox1] = useState(false);
  const [hoverBox2, setHoverBox2] = useState(false);
  const lastPointerTypeRef = useRef('mouse');

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTileClick = (isExpanded, setThis, setOther, navigateAction) => {
    const isTouch =
      typeof window !== 'undefined' &&
      (window.matchMedia('(hover: none)').matches || lastPointerTypeRef.current !== 'mouse');

    if (isTouch && !isExpanded) {
      setThis(true);
      setOther(false);
      return;
    }

    setThis(false);
    navigateAction();
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col justify-between items-center text-white overflow-x-clip pt-24 sm:pt-32 pb-8 sm:pb-10 px-4 sm:px-6 z-10"
    >
      {/* 1. Majestic Hawa Mahal / Rajasthani Palace Heritage Background (Constant & Locked) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src="/assets/hawa_mahal_heritage.webp"
          alt="Hawa Mahal Royal Rajasthani Heritage Backdrop — Kaka Cafe Pure Veg North Indian Restaurant Yelahanka Bengaluru"
          width={1376}
          height={768}
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-center filter brightness-[0.6] contrast-[1.12]"
        />
        {/* Cinematic rich dark gradient & vignette overlay for maximum contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/85" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.75)_100%)]" />
      </div>

      {/* 2. Center Hero Section Content (z-10 on top of background) */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex-1 flex flex-col items-center justify-center text-center my-auto py-6">

        {/* Welcoming Top Tag */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-4"
        >
          <span className="inline-block text-xs sm:text-sm font-serif font-black uppercase tracking-[0.3em] text-[#FAB818] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] bg-black/60 px-4 py-1.5 rounded-full border border-kaka-gold/40">
            ✦ WELCOME TO ✦
          </span>
        </motion.div>

        {/* Main Title Heading with Deep Drop Shadow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center justify-center"
        >
          <h1 className="flex flex-col items-center">
            <span className="text-3xl sm:text-5xl md:text-6xl font-serif font-black tracking-wide text-white drop-shadow-[0_5px_15px_rgba(0,0,0,0.95)]">
              Kaka Cafe
            </span>
            <span className="mt-2 text-sm sm:text-base md:text-lg font-serif italic font-normal text-[#FAB818] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] tracking-wide">
              (A Venture of The Kaka Group)
            </span>
            <span className="mt-3 text-xs sm:text-base text-[#FDFBF7] font-sans font-semibold max-w-2xl leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] tracking-normal">
              Best North Indian &amp; Royal Rajasthani Pure Veg Restaurant in Yelahanka, Bengaluru
            </span>
          </h1>
        </motion.div>

        {/* Two Compact Tile Boxes (Pop Up Bigger on Hover/Tap Over Their Slot Without Shifting Section or Background) */}
        <div className="relative z-20 w-full grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-8 sm:mt-10 max-w-4xl items-start">
          {/* Tile 1: Kaka Cafe */}
          <div
            onPointerDown={(e) => {
              lastPointerTypeRef.current = e.pointerType;
            }}
            onPointerEnter={(e) => {
              lastPointerTypeRef.current = e.pointerType;
              if (e.pointerType === 'mouse') {
                setHoverBox1(true);
                setHoverBox2(false);
              }
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') {
                setHoverBox1(false);
              }
            }}
            onClick={() => handleTileClick(hoverBox1, setHoverBox1, setHoverBox2, () => scrollTo('offerings'))}
            className={`relative cursor-pointer text-left ${hoverBox1 ? 'z-30' : 'z-10'}`}
          >
            {/* Compact Base Card (sized tightly to short text) */}
            <div className="rounded-3xl p-6 sm:p-7 border-2 bg-black/70 border-kaka-gold/60 shadow-[0_10px_30px_rgba(0,0,0,0.8)] relative overflow-hidden backdrop-blur-xl">
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-kaka-ochre/25 via-transparent to-transparent pointer-events-none" />

              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FAB818] to-[#C85A32] flex items-center justify-center text-white shadow-xl border border-kaka-gold shrink-0">
                  <Utensils className="w-6 h-6 text-[#1A1412]" />
                </div>
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-serif font-black text-white tracking-wide flex items-center gap-2 drop-shadow">
                    Kaka Cafe
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" title="100% Pure Veg" />
                  </h2>
                  <p className="text-xs font-serif font-black text-[#FAB818] uppercase tracking-wider">
                    Yelahanka Dine-in & Hangout
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <p className="text-xs sm:text-sm text-white/90 font-sans font-medium leading-6">
                  Daily homestyle comfort food, crisp Punjab de parathe, Dal Pakwaan &amp; pure desi ghee thalis.
                </p>
                <div className="flex items-center gap-1.5 text-xs font-serif font-bold text-[#FAB818] pt-1">
                  <span className="sm:hidden">Tap to explore cafe experience</span>
                  <span className="hidden sm:inline">Hover to explore cafe experience</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            {/* Hover / Tap Pop-Up Expanded Card (overlay: pops bigger without moving page or background) */}
            <div
              className={`absolute top-0 inset-x-0 rounded-3xl p-6 sm:p-7 border-2 bg-black/95 border-[#FAB818] shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_25px_rgba(250,184,24,0.3)] overflow-hidden backdrop-blur-xl transition-all duration-300 origin-top ${
                hoverBox1
                  ? 'opacity-100 scale-[1.01] sm:scale-[1.03] pointer-events-auto'
                  : 'opacity-0 scale-95 pointer-events-none'
              }`}
            >
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-kaka-ochre/25 via-transparent to-transparent pointer-events-none" />

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setHoverBox1(false);
                }}
                aria-label="Close card preview"
                className="md:hidden absolute top-4 right-4 z-10 p-1.5 rounded-full bg-white/10 text-kaka-parchment hover:bg-white/20 border border-kaka-gold/40"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-4 mb-3 pr-8 md:pr-0" aria-hidden="true">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FAB818] to-[#C85A32] flex items-center justify-center text-white shadow-xl border border-kaka-gold shrink-0">
                  <Utensils className="w-6 h-6 text-[#1A1412]" />
                </div>
                <div className="space-y-1">
                  <div className="text-xl sm:text-2xl font-serif font-black text-white tracking-wide flex items-center gap-2 drop-shadow">
                    Kaka Cafe
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <p className="text-xs font-serif font-black text-[#FAB818] uppercase tracking-wider">
                    Yelahanka Dine-in & Hangout
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <p className="text-xs sm:text-sm text-[#FDFBF7] leading-7 font-sans font-medium">
                  Your cozy culinary corner for daily comfort food. Drop by for rich north indian breakfast dishes, crisp punjab de parathe, street-style dal pakwaan, refreshing beverages, and soulful north indian thali spreads. Perfect for college students, working professionals, and weekend family outings.
                </p>
                <div className="pt-3 flex items-center justify-between gap-2 flex-wrap border-t border-kaka-gold/40 text-xs font-serif font-bold text-[#FAB818]">
                  <span className="flex items-center gap-1.5 underline">
                    Explore Cafe Experience <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-white/80 text-[11px]">
                    <span className="sm:hidden">Tap again to jump to dishes</span>
                    <span className="hidden sm:inline">Click to jump to dishes</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Tile 2: The Kaka Group */}
          <div
            onPointerDown={(e) => {
              lastPointerTypeRef.current = e.pointerType;
            }}
            onPointerEnter={(e) => {
              lastPointerTypeRef.current = e.pointerType;
              if (e.pointerType === 'mouse') {
                setHoverBox2(true);
                setHoverBox1(false);
              }
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') {
                setHoverBox2(false);
              }
            }}
            onClick={() => handleTileClick(hoverBox2, setHoverBox2, setHoverBox1, onOpenKakaGroup)}
            className={`relative cursor-pointer text-left ${hoverBox2 ? 'z-30' : 'z-10'}`}
          >
            {/* Compact Base Card (sized tightly to short text) */}
            <div className="rounded-3xl p-6 sm:p-7 border-2 bg-black/70 border-kaka-gold/60 shadow-[0_10px_30px_rgba(0,0,0,0.8)] relative overflow-hidden backdrop-blur-xl">
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-kaka-terracotta/25 via-transparent to-transparent pointer-events-none" />

              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#C85A32] to-[#A33C1E] flex items-center justify-center text-[#FAB818] shadow-xl border border-kaka-gold shrink-0">
                  <PartyPopper className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-serif font-black text-white tracking-wide flex items-center gap-2 drop-shadow">
                    The Kaka Group
                    <Sparkles className="w-3.5 h-3.5 text-[#FAB818]" />
                  </h2>
                  <p className="text-xs font-serif font-black text-[#FAB818] uppercase tracking-wider">
                    Catering, Decor & Large Events
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <p className="text-xs sm:text-sm text-white/90 font-sans font-medium leading-6">
                  Grand outdoor catering, Rajputana floral mandaps &amp; live vegetarian rasoi counters for 100 to 2,000+ guests.
                </p>
                <div className="flex items-center gap-1.5 text-xs font-serif font-bold text-[#FAB818] pt-1">
                  <span className="sm:hidden">Tap to explore catering details</span>
                  <span className="hidden sm:inline">Hover to explore catering syndicate details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            {/* Hover / Tap Pop-Up Expanded Card (overlay: pops bigger without moving page or background) */}
            <div
              className={`absolute top-0 inset-x-0 rounded-3xl p-6 sm:p-7 border-2 bg-black/95 border-[#FAB818] shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_25px_rgba(250,184,24,0.3)] overflow-hidden backdrop-blur-xl transition-all duration-300 origin-top ${
                hoverBox2
                  ? 'opacity-100 scale-[1.01] sm:scale-[1.03] pointer-events-auto'
                  : 'opacity-0 scale-95 pointer-events-none'
              }`}
            >
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-kaka-terracotta/25 via-transparent to-transparent pointer-events-none" />

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setHoverBox2(false);
                }}
                aria-label="Close card preview"
                className="md:hidden absolute top-4 right-4 z-10 p-1.5 rounded-full bg-white/10 text-kaka-parchment hover:bg-white/20 border border-kaka-gold/40"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-4 mb-3 pr-8 md:pr-0" aria-hidden="true">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#C85A32] to-[#A33C1E] flex items-center justify-center text-[#FAB818] shadow-xl border border-kaka-gold shrink-0">
                  <PartyPopper className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <div className="text-xl sm:text-2xl font-serif font-black text-white tracking-wide flex items-center gap-2 drop-shadow">
                    The Kaka Group
                    <Sparkles className="w-3.5 h-3.5 text-[#FAB818]" />
                  </div>
                  <p className="text-xs font-serif font-black text-[#FAB818] uppercase tracking-wider">
                    Catering, Decor & Large Events
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <p className="text-xs sm:text-sm text-[#FDFBF7] leading-7 font-sans font-medium">
                  Planning a milestone gathering, wedding reception, griha pravesh, or corporate gala? The Kaka Group delivers end-to-end event management, royal banquet catering, theme mandap decor, and live food counters across Bangalore. We specialize in dry, non-alcoholic, 100% pure vegetarian spreads featuring authentic rajasthani bhojan, luxury punjabi food items, and contemporary live counters (additional dishes as per request).
                </p>
                <div className="pt-3 flex items-center justify-between gap-2 flex-wrap border-t border-kaka-gold/40 text-xs font-serif font-bold text-[#FAB818]">
                  <span className="flex items-center gap-1.5 underline">
                    Explore Grand Catering &amp; Decor <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-white/80 text-[11px]">
                    <span className="sm:hidden">Tap again to open details</span>
                    <span className="hidden sm:inline">Click to open details</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Prominent Buttons Below the Two Boxes (Menu, Order Online, Host with Us) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative z-10 grid grid-cols-1 sm:flex sm:flex-wrap items-center justify-center gap-3 sm:gap-5 mt-8 sm:mt-10 w-full max-w-xl"
        >
          {/* Button 1: Menu */}
          <Link
            to="/menu"
            className="w-full sm:w-auto sm:flex-1 sm:min-w-[140px] py-3.5 px-6 rounded-2xl bg-[#C85A32] hover:bg-[#A33C1E] text-white font-sans font-bold text-sm shadow-[0_10px_25px_rgba(200,90,50,0.5)] hover:shadow-2xl transition-all hover:scale-105 active:scale-95 border-2 border-kaka-gold flex items-center justify-center gap-2"
          >
            <span>🍽️ View Menu</span>
          </Link>

          {/* Button 2: Order Online */}
          <button
            onClick={onOpenOrderOnline}
            className="w-full sm:w-auto sm:flex-1 sm:min-w-[140px] py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#FAB818] via-[#FFD050] to-[#FAB818] text-[#1A1412] font-sans font-extrabold text-sm shadow-[0_10px_25px_rgba(250,184,24,0.5)] hover:shadow-2xl transition-all hover:scale-105 active:scale-95 border-2 border-[#D4AF37] flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>🛍️ Order Online</span>
          </button>

          {/* Button 3: Host with Us */}
          <Link
            to="/kitty-party"
            className="w-full sm:w-auto sm:flex-1 sm:min-w-[140px] py-3.5 px-6 rounded-2xl bg-black/80 hover:bg-black text-white font-sans font-bold text-sm shadow-[0_10px_25px_rgba(0,0,0,0.6)] hover:shadow-2xl transition-all hover:scale-105 active:scale-95 border-2 border-kaka-gold backdrop-blur-md flex items-center justify-center gap-2"
          >
            <span>🎉 Host with Us</span>
          </Link>
        </motion.div>
      </div>

      {/* 4. Down Middle of Dashboard: Creed & Direct Helpline Bar (High Contrast) */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 w-full max-w-4xl mx-auto pt-6"
      >
        <div className="bg-black/85 backdrop-blur-xl rounded-2xl p-4 sm:p-5 border-2 border-kaka-gold/60 shadow-[0_10px_35px_rgba(0,0,0,0.9)] flex flex-col items-center justify-center gap-3.5 text-center text-xs">
          {/* Top Line: Sattvic & Purity Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-xs font-bold">
            <span className="text-emerald-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              100% Pure Vegetarian
            </span>
            <span className="text-white/40">•</span>
            <span className="text-[#FAB818]">🧈 Pure Desi Ghee</span>
            <span className="text-white/40">•</span>
            <span className="text-white">🚫 Zero Palm Oil</span>
            <span className="text-white/40">•</span>
            <span className="text-amber-400">Strict Jain [J] & Vegan [V] Available</span>
          </div>

          {/* Bottom Line: Timings, Helpline, and Email */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-[11px] sm:text-xs text-white/90 font-medium border-t border-white/20 pt-3 w-full">
            <span className="flex items-center gap-1.5 text-kaka-parchment">
              <Clock className="w-3.5 h-3.5 text-[#FAB818]" />
              Open Daily: 10:00 AM to 10:00 PM
            </span>
            <span className="text-white/40 hidden sm:inline">|</span>
            <a
              href="tel:+917022470962"
              className="flex items-center gap-1.5 text-[#FAB818] hover:text-white transition-colors font-bold"
            >
              <Phone className="w-3.5 h-3.5" />
              +91 7022470962
            </a>
            <span className="text-white/40 hidden sm:inline">|</span>
            <a
              href="mailto:kakacafe.blr@gmail.com"
              className="flex items-center gap-1.5 text-white hover:text-[#FAB818] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#FAB818]" />
              kakacafe.blr@gmail.com
            </a>
          </div>
        </div>

        {/* Subtle Animated Mouse Scroll Pill */}
        <div className="flex justify-center mt-4">
          <button
            onClick={() => scrollTo('offerings')}
            aria-label="Scroll down to content"
            className="w-6 h-9 rounded-full border-2 border-kaka-gold/80 flex items-start justify-center p-1 hover:border-[#FAB818] transition-colors bg-black/40 backdrop-blur-sm"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              className="w-1.5 h-2.5 rounded-full bg-[#FAB818]"
            />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
