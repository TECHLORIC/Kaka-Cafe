import React, { useState, useEffect } from 'react';
import { PartyPopper, Users, Sparkles, ShieldCheck } from 'lucide-react';

export default function KittyPartyPage({ standalone = true }) {
  const HeadingTag = standalone ? 'h1' : 'h2';
  const SubHeadingTag = standalone ? 'h2' : 'h3';
  const [minDate, setMinDate] = useState('');

  useEffect(() => {
    setMinDate(new Date().toISOString().split('T')[0]);
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    occasion: 'Birthday Celebration',
    guestCount: 25,
    dietary: 'Standard Pure Veg (Desi Ghee)',
    date: '',
    notes: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Trigger confetti dynamically
    try {
      const { default: confetti } = await import('canvas-confetti');
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // Ignore confetti errors in headless or blocked environments
    }

    const message = `Namaste Kaka Cafe! 🎉\n\nI would like to inquire about hosting a micro-event at Kaka Cafe Yelahanka:\n\n• Host Name: ${formData.name}\n• Mobile: ${formData.phone}\n• Occasion: ${formData.occasion}\n• Guest Count: ${formData.guestCount} guests (15-60)\n• Dietary Preference: ${formData.dietary}\n• Preferred Date: ${formData.date || 'To be finalized'}\n• Special Notes: ${formData.notes || 'None'}\n\nPlease share availability and package options.`;

    const whatsappUrl = `https://wa.me/917022470962?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section
      id="host"
      className={`${
        standalone ? 'pt-28 sm:pt-36 pb-24' : 'pt-24 pb-12 scroll-mt-20'
      } px-4 md:px-8 bg-gradient-to-b from-kaka-cream via-kaka-parchment/70 to-kaka-cream relative overflow-hidden`}
    >
      {/* Decorative Jaali Pattern */}
      <div className="absolute inset-0 bg-jaali-light opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-kaka-terracotta/15 text-kaka-terracotta text-xs font-serif font-bold uppercase tracking-wider border border-kaka-terracotta/30">
            <PartyPopper className="w-4 h-4" />
            <span>Operational Tier 01 • In-Cafe Hosting</span>
          </div>

          <HeadingTag className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-kaka-charcoal tracking-tight">
            Host Birthday Parties, <span className="text-kaka-terracotta">Kitty Parties &amp; Events in Yelahanka</span>
          </HeadingTag>

          <p className="text-sm md:text-base text-kaka-charcoal/80 leading-relaxed">
            Finding a cozy, hygienic, 100% pure vegetarian venue for private milestone events can be difficult. Kaka Cafe offers dedicated property reservations for small gatherings of <strong>15 to 60 guests</strong> in Yelahanka.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Event Types Overview */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-2xl bg-white border border-kaka-gold/40 shadow-sm flex items-start gap-4">
              <span className="p-2.5 rounded-xl bg-kaka-ochre/20 text-kaka-charcoal shrink-0">
                <Sparkles className="w-5 h-5 text-kaka-terracotta" />
              </span>
              <div className="space-y-1.5">
                <SubHeadingTag className="text-sm font-serif font-bold text-kaka-charcoal">Kitty Parties & Ladies’ Lunches</SubHeadingTag>
                <p className="text-xs text-kaka-charcoal/75 leading-6">
                  Customized multi-course grazing menus featuring chatpata street chaats, crispy dal pakwaan, cheese parathas, mocktails, and royal desserts.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-kaka-gold/40 shadow-sm flex items-start gap-4">
              <span className="p-2.5 rounded-xl bg-kaka-terracotta/10 text-kaka-terracotta shrink-0">
                <PartyPopper className="w-5 h-5" />
              </span>
              <div className="space-y-1.5">
                <SubHeadingTag className="text-sm font-serif font-bold text-kaka-charcoal">Birthday & Anniversary Celebrations</SubHeadingTag>
                <p className="text-xs text-kaka-charcoal/75 leading-6">
                  Reserved seating, warm haveli garden ambiance, customizable pure veg buffets, and zero interference from regular cafe footfall.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-kaka-gold/40 shadow-sm flex items-start gap-4">
              <span className="p-2.5 rounded-xl bg-sattvic-green/10 text-sattvic-green shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <div className="space-y-1.5">
                <SubHeadingTag className="text-sm font-serif font-bold text-kaka-charcoal">Family Reunions & Poojas</SubHeadingTag>
                <p className="text-xs text-kaka-charcoal/75 leading-6">
                  Dedicated sattvic and strict Jain menus prepared purely without onion, garlic, or root vegetables.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-kaka-gold/40 shadow-sm flex items-start gap-4">
              <span className="p-2.5 rounded-xl bg-kaka-charcoal/10 text-kaka-charcoal shrink-0">
                <Users className="w-5 h-5 text-kaka-ochre" />
              </span>
              <div className="space-y-1.5">
                <SubHeadingTag className="text-sm font-serif font-bold text-kaka-charcoal">Corporate Team Luncheons</SubHeadingTag>
                <p className="text-xs text-kaka-charcoal/75 leading-6">
                  Fast, fresh executive thalis and live paratha spreads for technology and business teams along the Airport Road corridor.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Booking Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-10 border-2 border-kaka-gold shadow-royal">
            <div className="mb-7 space-y-1.5">
              <span className="text-xs font-serif font-bold uppercase tracking-wider text-kaka-terracotta block">
                Instant WhatsApp Booking Request
              </span>
              <SubHeadingTag className="text-xl sm:text-2xl font-serif font-black text-kaka-charcoal">
                Reserve Kaka Cafe for 15 to 60 Guests
              </SubHeadingTag>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-kaka-charcoal mb-1">
                    Host Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Pooja Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-kaka-cream border border-kaka-gold/50 focus:border-kaka-terracotta text-xs sm:text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-kaka-charcoal mb-1">
                    WhatsApp Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-kaka-cream border border-kaka-gold/50 focus:border-kaka-terracotta text-xs sm:text-sm outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-kaka-charcoal mb-1">
                    Occasion *
                  </label>
                  <select
                    value={formData.occasion}
                    onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-kaka-cream border border-kaka-gold/50 focus:border-kaka-terracotta text-xs sm:text-sm outline-none"
                  >
                    <option>Kitty Party / Ladies Lunch</option>
                    <option>Birthday Celebration</option>
                    <option>Anniversary Dinner</option>
                    <option>Family Reunion / Pooja</option>
                    <option>Corporate Team Lunch</option>
                    <option>Other Gathering</option>
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold text-kaka-charcoal">
                      Guest Count (15 to 60) *
                    </label>
                    <span className="text-xs font-serif font-black text-kaka-terracotta bg-kaka-parchment px-2 py-0.5 rounded border border-kaka-gold/30">
                      {formData.guestCount} Guests
                    </span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="60"
                    step="5"
                    value={formData.guestCount}
                    onChange={(e) => setFormData({ ...formData, guestCount: parseInt(e.target.value, 10) })}
                    className="w-full accent-kaka-terracotta cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-kaka-charcoal mb-1">
                    Dietary Mandate *
                  </label>
                  <select
                    value={formData.dietary}
                    onChange={(e) => setFormData({ ...formData, dietary: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-kaka-cream border border-kaka-gold/50 focus:border-kaka-terracotta text-xs sm:text-sm outline-none"
                  >
                    <option>Standard Pure Veg (Desi Ghee)</option>
                    <option>100% Strict Jain Only [No Onion/Garlic/Roots]</option>
                    <option>Vegan (100% Plant-Based / Dairy-Free)</option>
                    <option>Mixed (Both Regular & Jain Buffets)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-kaka-charcoal mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    min={minDate || undefined}
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-kaka-cream border border-kaka-gold/50 focus:border-kaka-terracotta text-xs sm:text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-kaka-charcoal mb-1">
                  Custom Menu Preferences / Notes
                </label>
                <textarea
                  rows="2"
                  placeholder="Specific dishes you want, seating preferences, cake cutting time..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-kaka-cream border border-kaka-gold/50 focus:border-kaka-terracotta text-xs sm:text-sm outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-kaka-terracotta to-kaka-terracotta-dark text-white font-serif font-bold text-sm shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <PartyPopper className="w-4 h-4 text-kaka-ochre" />
                <span>Submit Booking Request to WhatsApp (+91 7022470962)</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
