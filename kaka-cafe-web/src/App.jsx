import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroDashboard from './components/HeroDashboard';
import AboutSection from './components/AboutSection';
import OfferingsSection from './components/OfferingsSection';
import MustTrySection from './components/MustTrySection';
import MenuSection from './components/MenuSection';
import GallerySection from './components/GallerySection';
import KittyPartyPage from './components/KittyPartyPage';
import CateringPage from './components/CateringPage';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import TableReservationModal from './components/TableReservationModal';
import KakaGroupModal from './components/KakaGroupModal';
import OrderOnlineModal from './components/OrderOnlineModal';
import MobileStickyDock from './components/MobileStickyDock';
import { SEO_ROUTES, SEO_ROUTES_BY_PATH } from './data/seoRoutes';

const FOOD_SUBROUTES = SEO_ROUTES.filter((r) => r.categoryFilter || r.dietFilter);

function setMetaContent(selector, content) {
  const el = document.querySelector(selector);
  if (el && content) {
    el.setAttribute('content', content);
  }
}

function setLinkHref(selector, href) {
  const el = document.querySelector(selector);
  if (el && href) {
    el.setAttribute('href', href);
  }
}

function RouteManager() {
  const location = useLocation();

  useEffect(() => {
    const normalizedPath =
      location.pathname.length > 1
        ? location.pathname.replace(/\/+$/, '')
        : '/';
    const routeMeta =
      SEO_ROUTES_BY_PATH[normalizedPath] || SEO_ROUTES_BY_PATH['/'];

    document.title = routeMeta.title;
    setMetaContent('meta[name="description"]', routeMeta.description);
    setMetaContent('meta[name="keywords"]', routeMeta.keywords);
    setMetaContent('meta[property="og:type"]', routeMeta.ogType);
    setMetaContent('meta[property="og:url"]', routeMeta.canonical);
    setMetaContent('meta[property="og:title"]', routeMeta.title);
    setMetaContent('meta[property="og:description"]', routeMeta.description);
    setMetaContent('meta[name="twitter:title"]', routeMeta.title);
    setMetaContent('meta[name="twitter:description"]', routeMeta.description);

    setLinkHref('link[rel="canonical"]', routeMeta.canonical);
    setLinkHref('link[rel="alternate"][hreflang="en-IN"]', routeMeta.canonical);
    setLinkHref('link[rel="alternate"][hreflang="x-default"]', routeMeta.canonical);

    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          const yOffset = -85;
          const y =
            el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 80);
      return () => clearTimeout(timer);
    }

    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return null;
}

export default function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isKakaGroupOpen, setIsKakaGroupOpen] = useState(false);
  const [isOrderOnlineOpen, setIsOrderOnlineOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#1A1412] font-sans antialiased selection:bg-[#FAB818] selection:text-[#1A1412]">
      <RouteManager />

      {/* 1. Persistent Sticky Top Navbar */}
      <Navbar onOpenOrderOnline={() => setIsOrderOnlineOpen(true)} />

      {/* 2. Route-Focused Pages */}
      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HeroDashboard
                  onOpenKakaGroup={() => setIsKakaGroupOpen(true)}
                  onOpenOrderOnline={() => setIsOrderOnlineOpen(true)}
                />
                <AboutSection standalone={false} />
                <OfferingsSection />
                <MustTrySection />
                <MenuSection standalone={false} />
                <GallerySection standalone={false} />
                <KittyPartyPage standalone={false} />
                <CateringPage
                  standalone={false}
                  onOpenKakaGroup={() => setIsKakaGroupOpen(true)}
                />
                <ContactSection
                  standalone={false}
                  onOpenReservation={() => setIsReservationOpen(true)}
                  onOpenKakaGroup={() => setIsKakaGroupOpen(true)}
                />
              </>
            }
          />
          <Route path="/about" element={<AboutSection />} />
          <Route path="/menu" element={<MenuSection key="/menu" />} />
          {FOOD_SUBROUTES.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={
                <MenuSection
                  key={route.path}
                  standalone={true}
                  categoryFilter={route.categoryFilter || null}
                  dietFilter={route.dietFilter || null}
                  headingPrefix={route.h1Prefix}
                  headingHighlight={route.h1Highlight}
                  headingSubtitle={route.subtitle}
                />
              }
            />
          ))}
          <Route path="/gallery" element={<GallerySection />} />
          <Route path="/kitty-party" element={<KittyPartyPage />} />
          <Route
            path="/catering"
            element={<CateringPage onOpenKakaGroup={() => setIsKakaGroupOpen(true)} />}
          />
          <Route
            path="/contact"
            element={
              <ContactSection
                onOpenReservation={() => setIsReservationOpen(true)}
                onOpenKakaGroup={() => setIsKakaGroupOpen(true)}
              />
            }
          />
          <Route path="/host" element={<Navigate to="/kitty-party" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* 3. Midnight Haveli Slate Footer */}
      <Footer onOpenKakaGroup={() => setIsKakaGroupOpen(true)} />

      {/* 4. Sticky Bottom Dock for Mobile Viewports under 768px */}
      <MobileStickyDock
        onOpenReservation={() => setIsReservationOpen(true)}
        onOpenOrderOnline={() => setIsOrderOnlineOpen(true)}
      />

      {/* Interactive Modals */}
      <TableReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      <KakaGroupModal
        isOpen={isKakaGroupOpen}
        onClose={() => setIsKakaGroupOpen(false)}
      />

      <OrderOnlineModal
        isOpen={isOrderOnlineOpen}
        onClose={() => setIsOrderOnlineOpen(false)}
      />
    </div>
  );
}
