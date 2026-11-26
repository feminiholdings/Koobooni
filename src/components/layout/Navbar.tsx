import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageSquare, Menu, X, ArrowRight, MapPin } from 'lucide-react';
import { BusinessConfig } from '../../types';
import { routeToPath } from '../../utils/routes';

interface NavbarProps {
  currentRoute: string;
  navigate: (route: string) => void;
  config: BusinessConfig;
}

const MENU_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Our Services' },
  { id: 'portfolio', label: 'Our Portfolio' },
  { id: 'about', label: 'About Us' },
  { id: 'blog', label: 'Resource Centre' },
  { id: 'faq', label: 'FAQs' },
  { id: 'contact', label: 'Contact Us' },
  { id: 'request-quotation', label: 'Request a Quote' },
] as const;

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, navigate, config }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleNav = (route: string, e?: React.MouseEvent) => {
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)) {
      return;
    }
    e?.preventDefault();
    navigate(route);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openWhatsApp = () => {
    const text = encodeURIComponent('Hello Koobooni, I would like to inquire about your printing and creative services.');
    window.open(`https://wa.me/254113382823?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const isRouteActive = (id: string) => {
    if (id === 'services' && currentRoute.startsWith('service-')) return true;
    if (id === 'blog' && currentRoute.startsWith('blog-')) return true;
    return currentRoute === id;
  };

  const logoSrc = config.logoUrl?.trim() || '/assets/koobooni-logo.png';

  return (
    <>
      <header className="sticky top-0 z-50 bg-white">
        {/* Silent Scanner Sweep Effect */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden"
        >
          <motion.div
            initial={{ x: '-25%' }}
            animate={{ x: '105%' }}
            transition={{
              duration: 6.5,
              repeat: Infinity,
              repeatDelay: 2.5,
              ease: [0.4, 0, 0.2, 1],
            }}
            className="absolute inset-y-0 left-0 w-full flex items-stretch"
          >
            <div className="relative w-36 sm:w-64 h-full bg-gradient-to-r from-transparent via-[#0098D1]/10 to-transparent">
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1.5px] bg-[#0098D1]/30 shadow-[0_0_12px_rgba(0,152,209,0.25)]" />
            </div>
          </motion.div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 sm:gap-8 h-14 sm:h-[72px] md:h-[76px]">
            {/* Brand Logo */}
            <motion.a
              href={routeToPath('home')}
              onClick={(e) => handleNav('home', e)}
              aria-label="Koobooni Home"
              initial={{ opacity: 0, y: -4, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0098D1]"
            >
              <span className="relative inline-block drop-shadow-[0_2px_6px_rgba(0,152,209,0.12)] group-hover:drop-shadow-[0_6px_14px_rgba(0,152,209,0.28)] transition-[filter] duration-300">
                <img
                  src={logoSrc}
                  alt={config.name || 'Koobooni'}
                  className="block h-9 sm:h-11 md:h-12 lg:h-[52px] w-auto max-w-none object-contain"
                />
                <span
                  aria-hidden="true"
                  className="koobooni-logo-sheen pointer-events-none absolute inset-0 motion-reduce:hidden"
                />
              </span>
            </motion.a>

            {/* Primary Desktop Sitelinks */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
              {[
                { id: 'services', label: 'Services' },
                { id: 'portfolio', label: 'Portfolio' },
                { id: 'about', label: 'About Us' },
                { id: 'blog', label: 'Guides' },
                { id: 'contact', label: 'Contact' },
              ].map((link) => {
                const active = isRouteActive(link.id);
                return (
                  <a
                    key={link.id}
                    href={routeToPath(link.id)}
                    onClick={(e) => handleNav(link.id, e)}
                    aria-current={active ? 'page' : undefined}
                    className={`text-sm font-semibold transition-colors whitespace-nowrap py-1 border-b-2 ${
                      active
                        ? 'text-[#0098D1] border-[#0098D1]'
                        : 'text-[#4F5D73] border-transparent hover:text-[#0098D1]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Right Actions: Primary CTA + Hamburger Menu Trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <motion.a
                href={routeToPath('request-quotation')}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => handleNav('request-quotation', e)}
                className="hidden sm:inline-flex items-center justify-center bg-[#0098D1] hover:bg-[#007DAB] text-white px-5 py-2.5 rounded-lg font-semibold text-sm shadow-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0098D1]"
              >
                Request a Quote
              </motion.a>

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-[#CBEBFB] bg-[#F4FBFF] hover:bg-[#EAF8FE] text-[#18202C] transition-colors min-h-[42px] min-w-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0098D1]"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                aria-controls="header-navigation-drawer"
              >
                {menuOpen ? (
                  <X className="w-5 h-5 text-[#0098D1]" />
                ) : (
                  <Menu className="w-5 h-5 text-[#0098D1]" />
                )}
                <span className="hidden sm:inline text-sm font-semibold">Menu</span>
              </button>
            </div>
          </div>
        </div>

        {/* Single-Wave Bottom Curve with Thick Brand Border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-full w-full h-4 sm:h-7 overflow-hidden"
        >
          <svg
            viewBox="0 0 1440 32"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <path
              d="M0,0 L1440,0 L1440,12 C1080,30 360,2 0,18 Z"
              fill="#FFFFFF"
            />
            <path
              d="M0,18 C360,2 1080,30 1440,12"
              fill="none"
              stroke="#0098D1"
              strokeWidth="4.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      </header>

      {/* Slide-Over Hamburger Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-[#18202C]/40 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            {/* Drawer Panel */}
            <motion.aside
              id="header-navigation-drawer"
              aria-label="Site navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-sm bg-white h-full border-l border-[#CBEBFB] shadow-2xl flex flex-col justify-between"
            >
              {/* Drawer Header */}
              <div className="px-6 h-16 sm:h-[76px] border-b border-[#CBEBFB] flex items-center justify-between shrink-0">
                <a
                  href={routeToPath('home')}
                  onClick={(e) => handleNav('home', e)}
                  aria-label="Koobooni Home"
                  className="inline-flex items-center whitespace-nowrap"
                >
                  <img
                    src={logoSrc}
                    alt={config.name || 'Koobooni'}
                    className="h-9 md:h-11 w-auto max-w-none object-contain"
                  />
                </a>

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 rounded-lg text-[#4F5D73] hover:text-[#18202C] hover:bg-[#EAF8FE] transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-2">
                {MENU_ITEMS.map((item) => {
                  const active = isRouteActive(item.id);
                  return (
                    <a
                      key={item.id}
                      href={routeToPath(item.id)}
                      onClick={(e) => handleNav(item.id, e)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all min-h-[44px] ${
                        active
                          ? 'text-[#0098D1] bg-[#EAF8FE] shadow-[-5px_4px_16px_-2px_rgba(0,152,209,0.36),inset_4px_0_0_#0098D1]'
                          : 'text-[#18202C] bg-white shadow-[-4px_2px_12px_-2px_rgba(0,152,209,0.22),inset_3px_0_0_rgba(0,152,209,0.55)] hover:bg-[#F4FBFF] hover:text-[#0098D1] hover:shadow-[-5px_4px_16px_-2px_rgba(0,152,209,0.34),inset_4px_0_0_#0098D1]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className={`w-4 h-4 transition-opacity ${
                          active ? 'opacity-100 text-[#0098D1]' : 'opacity-40'
                        }`}
                      />
                    </a>
                  );
                })}
              </nav>

              {/* Drawer Footer Contact */}
              <div className="p-5 bg-[#F4FBFF] border-t border-[#CBEBFB] space-y-3 shrink-0">
                <p className="text-xs text-[#4F5D73] flex items-start gap-2 leading-relaxed">
                  <MapPin className="w-3.5 h-3.5 text-[#0098D1] shrink-0 mt-0.5" />
                  <span>{config.location}, {config.street}</span>
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${config.phone}`}
                    className="flex items-center justify-center gap-2 py-2.5 bg-white border border-[#CBEBFB] hover:bg-[#EAF8FE] text-[#0098D1] rounded-xl font-semibold text-xs min-h-[42px] transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span className="tabular-nums">{config.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={openWhatsApp}
                    className="flex items-center justify-center gap-2 py-2.5 bg-[#0098D1] hover:bg-[#007DAB] text-white rounded-xl font-semibold text-xs min-h-[42px] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
