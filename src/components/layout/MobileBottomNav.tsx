import React from 'react';
import { motion } from 'motion/react';
import { Home, LayoutGrid, FilePlus2, Briefcase, Phone } from 'lucide-react';
import { routeToPath } from '../../utils/routes';

interface MobileBottomNavProps {
  currentRoute: string;
  navigate: (route: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ currentRoute, navigate }) => {
  const handleNav = (route: string, e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isActive = (id: string) => {
    if (id === 'services' && currentRoute.startsWith('service-')) return true;
    return currentRoute === id;
  };

  const quoteActive = isActive('request-quotation');

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0098D1] drop-shadow-[0_-6px_18px_rgba(24,32,44,0.16)] pb-[env(safe-area-inset-bottom)]"
    >
      {/* Single-Wave Top Curve */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-full w-full h-4 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 32"
          preserveAspectRatio="none"
          className="w-full h-full block"
        >
          <path
            d="M0,32 L0,22 C360,-2 1080,34 1440,12 L1440,32 Z"
            fill="#0098D1"
          />
          <path
            d="M0,22 C360,-2 1080,34 1440,12"
            fill="none"
            stroke="#007DAB"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="relative z-10 grid grid-cols-5 items-end h-16 px-1 max-w-lg mx-auto">
        {/* 1. Home */}
        <a
          href={routeToPath('home')}
          onClick={(e) => handleNav('home', e)}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors ${
            isActive('home') ? 'text-white' : 'text-white/85 hover:text-white'
          }`}
        >
          <Home className="w-5 h-5" strokeWidth={isActive('home') ? 2.5 : 1.9} />
          <span className={`text-[10px] mt-1 tracking-tight ${isActive('home') ? 'font-bold' : 'font-medium'}`}>
            Home
          </span>
        </a>

        {/* 2. Services */}
        <a
          href={routeToPath('services')}
          onClick={(e) => handleNav('services', e)}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors ${
            isActive('services') ? 'text-white' : 'text-white/85 hover:text-white'
          }`}
        >
          <LayoutGrid className="w-5 h-5" strokeWidth={isActive('services') ? 2.5 : 1.9} />
          <span className={`text-[10px] mt-1 tracking-tight ${isActive('services') ? 'font-bold' : 'font-medium'}`}>
            Services
          </span>
        </a>

        {/* 3. Center Bigger Action: Request a Quote with Elevated Halo & Spring Effect */}
        <div className="flex flex-col items-center justify-end h-full pb-1.5 relative">
          <motion.a
            href={routeToPath('request-quotation')}
            onClick={(e) => handleNav('request-quotation', e)}
            aria-label="Request a Quote"
            whileHover={{ y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            className={`relative z-20 -mt-7 w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-colors ${
              quoteActive
                ? 'bg-[#EAF8FE] text-[#007DAB] ring-4 ring-white shadow-black/20'
                : 'bg-white text-[#0098D1] hover:bg-[#EAF8FE] ring-4 ring-[#0098D1] shadow-black/20'
            }`}
          >
            {/* Subtle ambient pulse halo on the center button */}
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.2, 1], opacity: [0.45, 0, 0.45] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-0 rounded-2xl bg-white"
            />
            <FilePlus2 className="w-6 h-6 relative z-10" strokeWidth={2.3} />
          </motion.a>
          <span
            className={`text-[10px] mt-1 tracking-tight ${
              quoteActive ? 'text-white font-bold' : 'text-white font-semibold'
            }`}
          >
            Quote
          </span>
        </div>

        {/* 4. Portfolio */}
        <a
          href={routeToPath('portfolio')}
          onClick={(e) => handleNav('portfolio', e)}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors ${
            isActive('portfolio') ? 'text-white' : 'text-white/85 hover:text-white'
          }`}
        >
          <Briefcase className="w-5 h-5" strokeWidth={isActive('portfolio') ? 2.5 : 1.9} />
          <span className={`text-[10px] mt-1 tracking-tight ${isActive('portfolio') ? 'font-bold' : 'font-medium'}`}>
            Portfolio
          </span>
        </a>

        {/* 5. Contact */}
        <a
          href={routeToPath('contact')}
          onClick={(e) => handleNav('contact', e)}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors ${
            isActive('contact') ? 'text-white' : 'text-white/85 hover:text-white'
          }`}
        >
          <Phone className="w-5 h-5" strokeWidth={isActive('contact') ? 2.5 : 1.9} />
          <span className={`text-[10px] mt-1 tracking-tight ${isActive('contact') ? 'font-bold' : 'font-medium'}`}>
            Contact
          </span>
        </a>
      </div>
    </nav>
  );
};
