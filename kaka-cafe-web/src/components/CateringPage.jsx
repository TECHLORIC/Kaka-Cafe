import React from 'react';
import { Phone, Sparkles, ExternalLink, ShieldCheck, Flame, UtensilsCrossed } from 'lucide-react';

export default function CateringPage({ onOpenKakaGroup, standalone = true }) {
  const HeadingTag = standalone ? 'h1' : 'h2';

  return (
    <section
      id="catering"
      className={`${
        standalone ? 'pt-28 sm:pt-36 pb-24' : 'pt-12 pb-24 border-t border-kaka-gold/30 scroll-mt-20'
      } px-4 md:px-8 bg-gradient-to-b from-kaka-cream via-kaka-parchment/70 to-kaka-cream relative overflow-hidden`}
    >
      {/* Decorative Jaali Pattern */}
      <div className="absolute inset-0 bg-jaali-light opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="bg-gradient-to-r from-kaka-charcoal via-[#231A16] to-kaka-charcoal text-kaka-cream rounded-3xl p-8 sm:p-14 border-2 border-kaka-gold shadow-2xl relative overflow-hidden">
          {/* Jaali dots */}
          <div className="absolute inset-0 bg-jaali-dark opacity-30 pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto space-y-10">
            <div className="text-center space-y-4">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-kaka-ochre/20 text-kaka-ochre text-xs font-serif font-bold uppercase tracking-wider border border-kaka-gold/40">
                <Sparkles className="w-3.5 h-3.5 text-kaka-gold" />
                <span>Operational Tier 02 • Large Outdoor Gatherings</span>
              </span>

              <HeadingTag className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-kaka-cream tracking-wide">
                The Kaka Group — <span className="gold-shine-text">Pure Veg &amp; Jain Catering in North Bengaluru</span>
              </HeadingTag>

              <p className="text-sm md:text-base text-kaka-parchment/80 max-w-2xl mx-auto leading-relaxed">
                For large-scale events with <strong>100 to 2,000+ guests</strong>, The Kaka Group takes charge of your milestone celebration anywhere in Bangalore.
              </p>
            </div>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-kaka-gold/30 backdrop-blur-sm space-y-3">
                <div className="flex items-center gap-2 text-kaka-ochre font-serif font-bold text-base">
                  <UtensilsCrossed className="w-5 h-5 text-kaka-gold" />
                  <span>Royal Rajasthani Banquets</span>
                </div>
                <p className="text-xs text-kaka-parchment/80 leading-6">
                  Authentic sit-down Marwari thalis served with traditional warmth, or modern buffet spreads featuring live bati roasting, kadhi, kaju curries, and hot jalebi-churma counters.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-kaka-gold/30 backdrop-blur-sm space-y-3">
                <div className="flex items-center gap-2 text-kaka-ochre font-serif font-bold text-base">
                  <Flame className="w-5 h-5 text-kaka-terracotta" />
                  <span>Grand Punjabi Rasoi Counters</span>
                </div>
                <p className="text-xs text-kaka-parchment/80 leading-6">
                  Live tandoor and tawa paratha setups, authentic Punjabi chole kulche, rich paneer curries, and rich lassi bars.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-kaka-gold/30 backdrop-blur-sm space-y-3">
                <div className="flex items-center gap-2 text-kaka-ochre font-serif font-bold text-base">
                  <ShieldCheck className="w-5 h-5 text-sattvic-green" />
                  <span>Sattvic & Jain Wedding Protocols</span>
                </div>
                <p className="text-xs text-kaka-parchment/80 leading-6">
                  Dedicated separate production kitchens guaranteeing strict non-cross-contaminated vegetarianism with zero onion-garlic or alcohol service.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-kaka-gold/30 backdrop-blur-sm space-y-3">
                <div className="flex items-center gap-2 text-kaka-ochre font-serif font-bold text-base">
                  <Sparkles className="w-5 h-5 text-kaka-gold" />
                  <span>Turnkey Decor & Production</span>
                </div>
                <p className="text-xs text-kaka-parchment/80 leading-6">
                  Integrated floral mandaps, Rajputana heritage arches, lighting, sound setups, and guest management under a single consolidated window.
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={onOpenKakaGroup}
                className="w-full sm:w-auto py-3.5 px-8 rounded-2xl bg-gradient-to-r from-kaka-ochre to-[#ECA012] text-kaka-charcoal font-sans font-extrabold text-sm shadow-xl hover:shadow-2xl transition-transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Explore The Kaka Group Dossier</span>
                <ExternalLink className="w-4 h-4" />
              </button>

              <a
                href={`https://wa.me/917022470962?text=${encodeURIComponent(
                  'Namaste The Kaka Group! I would like a catering and event quote for 100-2,000+ guests in Bengaluru.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto py-3.5 px-8 rounded-2xl bg-white/10 hover:bg-white/15 text-kaka-gold border border-kaka-gold/40 font-serif font-bold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Request Large-Event Quote on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
