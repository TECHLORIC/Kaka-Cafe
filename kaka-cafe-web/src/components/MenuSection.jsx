import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Sparkles, MessageCircle, ShieldCheck, Flame, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';
import { CATEGORIES, MENU_ITEMS } from '../data/menuData';
import { CATEGORY_SLUG_MAP } from '../data/seoRoutes';

const INITIAL_VISIBLE = 3;

export default function MenuSection({
  standalone = true,
  categoryFilter = null,
  dietFilter = null,
  headingPrefix = null,
  headingHighlight = null,
  headingSubtitle = null,
}) {
  const HeadingTag = standalone ? 'h1' : 'h2';
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') || '';
  const [searchTerm, setSearchTerm] = useState(urlQuery);
  const [mobileTab, setMobileTab] = useState('vegan-jain');
  const [showAllVeganJain, setShowAllVeganJain] = useState(false);
  const [showAllOnlyJain, setShowAllOnlyJain] = useState(false);
  const [userToggledOtherVeg, setUserToggledOtherVeg] = useState(null);

  useEffect(() => {
    setSearchTerm(urlQuery);
  }, [urlQuery]);

  const rawCategory = categoryFilter || searchParams.get('category') || 'all';
  const selectedCategory = CATEGORIES.some((c) => c.id === rawCategory) ? rawCategory : 'all';

  const handleSelectCategory = (catId) => {
    if (!catId || catId === 'all') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ category: catId }, { replace: true });
    }
  };

  const isSearching = searchTerm.trim() !== '';

  // Filter across ALL 66 items by active diet, category, and search query
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (dietFilter === 'jain' && !item.isJain) {
        return false;
      }
      if (dietFilter === 'vegan' && !item.isVegan) {
        return false;
      }
      if (selectedCategory && selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }

      if (searchTerm.trim() !== '') {
        const query = searchTerm.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesCat = item.category.toLowerCase().includes(query);
        const matchesNote = item.dietaryNote?.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc && !matchesCat && !matchesNote) {
          return false;
        }
      }

      return true;
    });
  }, [dietFilter, selectedCategory, searchTerm]);

  // Mutually exclusive split: 16 Vegan+Jain + 21 Only Jain + 29 Pure Veg & Vegan = 66
  const veganJainItems = useMemo(
    () => filteredItems.filter((item) => item.isVegan && item.isJain),
    [filteredItems]
  );
  const onlyJainItems = useMemo(
    () => filteredItems.filter((item) => item.isJain && !item.isVegan),
    [filteredItems]
  );
  const otherVegItems = useMemo(
    () => filteredItems.filter((item) => !item.isJain),
    [filteredItems]
  );

  const autoExpandOtherVeg =
    isSearching ||
    dietFilter === 'vegan' ||
    (selectedCategory !== 'all' && veganJainItems.length === 0);
  const showOtherVegExpanded =
    userToggledOtherVeg !== null ? userToggledOtherVeg : autoExpandOtherVeg;

  const activeMobileTab =
    mobileTab === 'vegan-jain' && veganJainItems.length === 0 && onlyJainItems.length > 0
      ? 'only-jain'
      : mobileTab === 'only-jain' && onlyJainItems.length === 0 && veganJainItems.length > 0
      ? 'vegan-jain'
      : mobileTab;

  const hasActiveFilters =
    isSearching ||
    (!categoryFilter && selectedCategory && selectedCategory !== 'all') ||
    showAllVeganJain ||
    showAllOnlyJain ||
    userToggledOtherVeg === true;

  const handleReset = () => {
    setSearchTerm('');
    setMobileTab('vegan-jain');
    setShowAllVeganJain(false);
    setShowAllOnlyJain(false);
    setUserToggledOtherVeg(null);
    if (!categoryFilter) {
      handleSelectCategory('all');
    }
  };

  const renderDishCard = (item, isCollapsed) => (
    <div
      key={item.id}
      className={`${
        isCollapsed ? 'hidden' : 'flex'
      } bg-white rounded-2xl p-5 sm:p-6 border border-kaka-gold/40 shadow-sm hover:shadow-royal transition-all flex-col justify-between group hover:border-kaka-gold`}
    >
      <div className="space-y-3">
        {/* Top Row: Pure Veg Indicator & Jain/Vegan Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-4 h-4 rounded border border-sattvic-green p-0.5 flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-sattvic-green" />
            </span>
            <span className="text-[10px] font-bold text-sattvic-green uppercase tracking-wider">
              100% PURE VEG
            </span>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            {item.isJain && (
              <span
                className="px-2 py-0.5 rounded text-[10px] font-black tracking-wide text-white bg-jain-amber border border-amber-600 shadow-sm"
                title="Strict Jain Friendly Available"
              >
                JAIN [J]
              </span>
            )}
            {item.isVegan && (
              <span
                className="px-2 py-0.5 rounded text-[10px] font-black tracking-wide text-white bg-emerald-600 border border-emerald-700 shadow-sm"
                title="Vegan Friendly (100% Plant-Based / Dairy-Free Available on Request)"
              >
                VEGAN [V]
              </span>
            )}
          </div>
        </div>

        {/* Dish Name */}
        <h4 className="text-base sm:text-lg font-serif font-bold text-kaka-charcoal leading-snug group-hover:text-kaka-terracotta transition-colors">
          {item.name}
        </h4>

        {/* Ingredients Description */}
        <p className="text-xs text-kaka-charcoal/75 leading-7 font-sans">
          {item.description}
        </p>

        {/* Dietary Remark (Jain / Vegan Note) */}
        {item.dietaryNote ? (
          <div className="text-[11px] text-amber-900 bg-amber-50/90 px-3 py-2 rounded-lg border border-amber-200/80 font-medium leading-relaxed">
            🌿 {item.dietaryNote}
          </div>
        ) : (
          (item.isJain || item.isVegan) && (
            <div className="flex items-center gap-2 flex-wrap text-[10px] font-semibold text-kaka-charcoal/70">
              {item.isJain && (
                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-200">
                  ✓ Jain [J] Available
                </span>
              )}
              {item.isVegan && (
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                  ✓ Vegan [V] Available
                </span>
              )}
            </div>
          )
        )}
      </div>

      {/* Bottom Action: WhatsApp Inquiry (NO PRICES) */}
      <div className="mt-5 pt-4 border-t border-kaka-gold/20 flex flex-wrap items-center justify-between gap-3">
        <span className="text-[11px] font-serif font-bold text-kaka-gold-dark flex items-center gap-1.5">
          <Flame className="w-3.5 h-3.5 text-kaka-terracotta" />
          {item.category === 'beverages'
            ? 'Freshly Crafted'
            : item.isVegan && !item.description.toLowerCase().includes('ghee')
            ? 'Zero Palm Oil • Fresh'
            : 'Pure Desi Ghee'}
        </span>

        <a
          href={`https://wa.me/917022470962?text=${encodeURIComponent(
            `Namaste Kaka Cafe, I would like to inquire about ordering "${item.name}" from your menu.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3.5 py-2 rounded-xl bg-kaka-parchment hover:bg-kaka-ochre/30 text-kaka-terracotta hover:text-kaka-charcoal border border-kaka-gold/50 text-[11px] font-serif font-bold flex items-center gap-1.5 transition-colors shadow-sm"
          title="Inquire about this dish on WhatsApp"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>+ Inquire on WhatsApp</span>
        </a>
      </div>
    </div>
  );

  const columns = [
    {
      key: 'vegan-jain',
      title: 'Vegan + Jain [V] [J] Section',
      subtitle: '100% Plant-Based • Dairy-Free • Strict Jain (No Onion, Garlic, or Root Veg)',
      borderClass: 'border-emerald-600/40',
      dotClass: 'bg-emerald-600',
      badgeClass: 'bg-emerald-600 border-emerald-700',
      items: veganJainItems,
      showAll: showAllVeganJain,
      onToggle: () => setShowAllVeganJain(!showAllVeganJain),
      moreLabel: `Show More Vegan + Jain Dishes (+${veganJainItems.length - INITIAL_VISIBLE} more)`,
      lessLabel: 'Show Less Vegan + Jain Dishes',
      emptyLabel: 'No Vegan + Jain [V][J] dishes match your current filter or search query.',
    },
    {
      key: 'only-jain',
      title: 'Only Jain [J] Section',
      subtitle: 'Strict Jain (No Onion, Garlic, or Root Veg) • Pure Desi Ghee & Dairy',
      borderClass: 'border-jain-amber/40',
      dotClass: 'bg-jain-amber',
      badgeClass: 'bg-jain-amber border-amber-600',
      items: onlyJainItems,
      showAll: showAllOnlyJain,
      onToggle: () => setShowAllOnlyJain(!showAllOnlyJain),
      moreLabel: `Show More Only Jain Dishes (+${onlyJainItems.length - INITIAL_VISIBLE} more)`,
      lessLabel: 'Show Less Only Jain Dishes',
      emptyLabel: 'No Only Jain [J] dishes match your current filter or search query.',
    },
  ];

  return (
    <section
      id="menu"
      className={`${
        standalone ? 'pt-28 sm:pt-36 pb-24' : 'py-24 scroll-mt-20'
      } px-4 md:px-8 bg-kaka-parchment/80 relative overflow-hidden`}
    >
      {/* Decorative jaali backdrop */}
      <div className="absolute inset-0 bg-jaali-light opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-kaka-ochre/25 text-kaka-charcoal text-xs font-serif font-bold uppercase tracking-wider border border-kaka-gold/50 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-kaka-terracotta" />
            <span>Pure Desi Ghee Gastronomy</span>
          </div>

          <HeadingTag className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-kaka-charcoal tracking-tight">
            {headingPrefix || 'Complete'}{' '}
            <span className="text-kaka-terracotta">
              {headingHighlight || 'Pure Veg, Vegan & Jain Menu'}
            </span>
          </HeadingTag>

          <p className="text-sm md:text-base text-kaka-charcoal/80 leading-relaxed">
            {headingSubtitle ||
              'Authentic preparations crafted without commercial shortcuts. Freshly cooked, never reheated from deep freezes.'}
          </p>
        </div>

        {/* Pure Veg Assurance Banner */}
        <div className="mb-12 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-kaka-charcoal via-[#2A1D18] to-kaka-charcoal text-kaka-cream border-2 border-kaka-gold/50 shadow-royal flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4 text-center md:text-left">
            <span className="p-2.5 rounded-xl bg-sattvic-green/20 text-sattvic-green border border-sattvic-green/40 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </span>
            <div className="space-y-1">
              <div className="text-sm font-serif font-black text-kaka-ochre tracking-wide">
                100% SATTVIC ASSURANCE • ZERO PALM OIL POLICY
              </div>
              <div className="text-xs text-kaka-parchment/80 leading-relaxed">
                Segregated preparation tables for strict Jain [J] and 100% plant-based Vegan [V] patrons. Zero artificial colors or MSG.
              </div>
            </div>
          </div>

          <div className="flex items-center flex-wrap justify-center gap-2.5 text-xs font-bold font-serif">
            <span className="px-3 py-1 rounded-full bg-white/10 text-sattvic-green border border-sattvic-green/30">
              ✓ 100% Pure Veg
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 text-kaka-ochre border border-kaka-ochre/30">
              ✓ Pure Desi Ghee
            </span>
            <Link
              to="/jain-food"
              className="px-3 py-1 rounded-full bg-white/10 text-jain-amber border border-jain-amber/30 hover:bg-white/20 transition-colors"
            >
              ✓ Strict Jain [J]
            </Link>
            <Link
              to="/vegan-food"
              className="px-3 py-1 rounded-full bg-white/10 text-emerald-400 border border-emerald-400/30 hover:bg-white/20 transition-colors"
            >
              ✓ Vegan [V] Options
            </Link>
          </div>
        </div>

        {/* Search Bar & Category Filter Controls */}
        <div className="mb-10 space-y-6">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-kaka-gold-dark pointer-events-none" />
            <input
              type="text"
              aria-label="Search North Indian, Rajasthani, Vegan, and Strict Jain menu items"
              placeholder="Search delicacies (e.g. Dal Bati, Paratha, Paneer, Maggi, Lassi)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-white border-2 border-kaka-gold/60 focus:border-kaka-terracotta focus:ring-2 focus:ring-kaka-terracotta/20 text-kaka-charcoal placeholder-kaka-charcoal/50 text-sm shadow-sm outline-none transition-all"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-kaka-charcoal/50 hover:text-kaka-charcoal p-1"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="-mx-4 px-4 sm:mx-0 sm:px-0 flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORIES.map((cat) => {
              const isActive = (selectedCategory || 'all') === cat.id;
              const pillClass = `px-4 py-2 rounded-xl text-xs font-serif font-bold whitespace-nowrap transition-all shadow-sm ${
                isActive
                  ? 'bg-gradient-to-r from-kaka-terracotta to-kaka-terracotta-dark text-white border border-kaka-terracotta shadow-md scale-105'
                  : 'bg-white hover:bg-kaka-cream text-kaka-charcoal/80 border border-kaka-gold/40 hover:border-kaka-gold'
              }`;

              if (standalone && !dietFilter) {
                const targetTo = cat.id === 'all' ? '/menu' : CATEGORY_SLUG_MAP[cat.id];
                return (
                  <Link key={cat.id} to={targetTo} className={pillClass}>
                    {cat.label}
                  </Link>
                );
              }

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={pillClass}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Counter & Reset */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-kaka-charcoal/70 px-1">
          <span>
            Showing <strong className="text-kaka-charcoal">{veganJainItems.length}</strong> Vegan + Jain [V][J],{' '}
            <strong className="text-kaka-charcoal">{onlyJainItems.length}</strong> Only Jain [J]
            {otherVegItems.length > 0 && (
              <>
                , and <strong className="text-kaka-charcoal">{otherVegItems.length}</strong> Pure Veg &amp; Vegan
              </>
            )}{' '}
            delicacies
            {searchTerm && ` matching "${searchTerm}"`}
          </span>

          {hasActiveFilters && (
            <button
              onClick={handleReset}
              className="text-kaka-terracotta hover:underline font-serif font-bold flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" />
              Reset All Filters
            </button>
          )}
        </div>

        {/* Two-Column Menu Layout: Left = Vegan + Jain [V][J], Right = Only Jain [J] */}
        {filteredItems.length > 0 ? (
          <>
            {/* Mobile Switcher Tabs (Phones switch between Vegan + Jain and Only Jain in 1 tap; both stay in DOM) */}
            {!isSearching && (
              <div className="lg:hidden grid grid-cols-2 gap-2.5 mb-6">
                <button
                  type="button"
                  onClick={() => setMobileTab('vegan-jain')}
                  className={`min-h-[44px] py-2.5 px-3 rounded-xl font-serif font-bold text-xs border-2 transition-colors flex items-center justify-center gap-1.5 ${
                    activeMobileTab === 'vegan-jain'
                      ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                      : 'bg-white text-kaka-charcoal border-kaka-gold/50'
                  }`}
                >
                  <span>Vegan + Jain ({veganJainItems.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMobileTab('only-jain')}
                  className={`min-h-[44px] py-2.5 px-3 rounded-xl font-serif font-bold text-xs border-2 transition-colors flex items-center justify-center gap-1.5 ${
                    activeMobileTab === 'only-jain'
                      ? 'bg-jain-amber text-white border-amber-600 shadow-sm'
                      : 'bg-white text-kaka-charcoal border-kaka-gold/50'
                  }`}
                >
                  <span>Only Jain ({onlyJainItems.length})</span>
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start">
              {columns.map((col) => (
                <div
                  key={col.key}
                  className={!isSearching && activeMobileTab !== col.key ? 'hidden lg:block' : 'block'}
                >
                  <div className={`bg-white rounded-2xl p-5 sm:p-6 border-2 ${col.borderClass} shadow-sm mb-6 space-y-2`}>
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <div className="flex items-center gap-2.5">
                        <span className={`w-3 h-3 rounded-full ${col.dotClass} shrink-0`} />
                        <h3 className="text-base sm:text-lg font-serif font-bold text-kaka-charcoal">
                          {col.title}
                        </h3>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-black tracking-wide text-white ${col.badgeClass} border shadow-sm`}>
                        {col.items.length} Dishes
                      </span>
                    </div>
                    <p className="text-xs text-kaka-charcoal/75 leading-relaxed font-sans">
                      {col.subtitle}
                    </p>
                  </div>

                  {col.items.length > 0 ? (
                    <>
                      <div className="space-y-5">
                        {col.items.map((item, idx) =>
                          renderDishCard(item, idx >= INITIAL_VISIBLE && !col.showAll && !isSearching)
                        )}
                      </div>

                      {col.items.length > INITIAL_VISIBLE && !isSearching && (
                        <button
                          type="button"
                          onClick={col.onToggle}
                          className="mt-6 min-h-[44px] w-full py-3 px-5 rounded-2xl bg-white hover:bg-kaka-cream text-kaka-terracotta border-2 border-kaka-gold/60 font-serif font-bold text-xs shadow-sm transition-colors flex items-center justify-center gap-2"
                        >
                          {col.showAll ? (
                            <>
                              <span>{col.lessLabel}</span>
                              <ChevronUp className="w-4 h-4" />
                            </>
                          ) : (
                            <>
                              <span>{col.moreLabel}</span>
                              <ChevronDown className="w-4 h-4" />
                            </>
                          )}
                        </button>
                      )}
                    </>
                  ) : (
                    <div className="bg-white rounded-2xl p-8 text-center border border-kaka-gold/40 text-xs text-kaka-charcoal/70 leading-relaxed">
                      {col.emptyLabel}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Pure Veg & Vegan Specials (Collapsed by default; auto-expands on search or Vegan/Pure-Veg focus) */}
            {otherVegItems.length > 0 && (
              <div className="mt-10">
                <button
                  type="button"
                  onClick={() => setUserToggledOtherVeg(!showOtherVegExpanded)}
                  className="min-h-[44px] w-full py-3.5 px-6 rounded-2xl bg-white hover:bg-kaka-cream text-kaka-charcoal border-2 border-kaka-gold/60 font-serif font-bold text-xs shadow-sm transition-colors flex items-center justify-between gap-3"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-sattvic-green shrink-0" />
                    <span>
                      {showOtherVegExpanded
                        ? `Hide Pure Veg & Vegan Specials (${otherVegItems.length} Dishes)`
                        : `Show Pure Veg & Vegan Specials (${otherVegItems.length} Dishes)`}
                    </span>
                  </span>
                  {showOtherVegExpanded ? (
                    <ChevronUp className="w-4 h-4 text-kaka-terracotta shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-kaka-terracotta shrink-0" />
                  )}
                </button>

                <div
                  className={`grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 ${
                    showOtherVegExpanded ? '' : 'hidden'
                  }`}
                >
                  {otherVegItems.map((item) => renderDishCard(item, false))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border-2 border-dashed border-kaka-gold/60 max-w-md mx-auto space-y-4">
            <span className="text-4xl">🥘</span>
            <h3 className="text-lg font-serif font-bold text-kaka-charcoal">No Dishes Found</h3>
            <p className="text-xs text-kaka-charcoal/70 leading-relaxed">
              We couldn't find any dishes matching your current filter or search query.
            </p>
            <button
              onClick={handleReset}
              className="mt-2 py-2 px-5 rounded-xl bg-kaka-terracotta text-white font-serif font-bold text-xs"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
