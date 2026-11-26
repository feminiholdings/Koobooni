import React from 'react';
import { Phone, MessageSquare, MapPin, Clock, Mail, ArrowUpRight, Lock } from 'lucide-react';
import { BusinessConfig, ServiceItem } from '../../types';
import { routeToPath } from '../../utils/routes';

interface FooterProps {
  navigate: (route: string) => void;
  config: BusinessConfig;
  services: ServiceItem[];
}

export const Footer: React.FC<FooterProps> = ({ navigate, config, services }) => {
  const openWhatsApp = () => {
    const text = encodeURIComponent('Hello Koobooni, I would like to inquire about your printing services.');
    window.open(`https://wa.me/254113382823?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleNav = (route: string, e?: React.MouseEvent) => {
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)) {
      return;
    }
    e?.preventDefault();
    navigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const logoSrc = config.logoUrl?.trim() || '/assets/koobooni-logo.png';

  return (
    <footer className="bg-[#F4FBFF] text-[#4F5D73] pt-8 pb-24 md:pt-16 md:pb-10 border-t border-[#CBEBFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Simplified Mobile Footer */}
        <div className="md:hidden space-y-4 pb-6 border-b border-[#CBEBFB]">
          <div className="flex items-center justify-between gap-3">
            <a
              href={routeToPath('home')}
              onClick={(e) => handleNav('home', e)}
              aria-label="Koobooni Home"
              className="inline-flex items-center"
            >
              <img
                src={logoSrc}
                alt={config.name || 'Koobooni'}
                className="h-9 w-auto object-contain"
              />
            </a>
            <span className="text-[11px] font-medium text-[#64748B] truncate">
              GHE Plaza · Jogoo Rd
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={`tel:${config.phone}`}
              className="flex items-center justify-center gap-2 py-2.5 px-3 bg-white border border-[#CBEBFB] text-[#18202C] rounded-xl font-semibold text-xs min-h-[42px]"
            >
              <Phone className="w-3.5 h-3.5 text-[#0098D1]" />
              <span className="tabular-nums">{config.phone}</span>
            </a>
            <button
              type="button"
              onClick={openWhatsApp}
              className="flex items-center justify-center gap-2 py-2.5 px-3 bg-[#0098D1] hover:bg-[#007DAB] text-white rounded-xl font-semibold text-xs min-h-[42px]"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Full Desktop Footer Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#CBEBFB]">
          {/* Brand Info */}
          <div className="space-y-4">
            <a
              href={routeToPath('home')}
              onClick={(e) => handleNav('home', e)}
              aria-label="Koobooni Home"
              className="inline-flex items-center text-left group"
            >
              <img
                src={logoSrc}
                alt={config.name || 'Koobooni'}
                className="h-12 lg:h-[52px] w-auto max-w-none object-contain group-hover:opacity-90 transition-opacity"
              />
            </a>
            <p className="text-sm text-[#4F5D73] leading-relaxed">
              {config.tagline} Professional printing, photocopying, graphic design, lamination, and apparel customization in Nairobi.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={openWhatsApp}
                className="bg-[#0098D1] hover:bg-[#007DAB] text-white px-4 py-2 rounded-lg transition-colors inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="text-[#18202C] font-heading font-bold text-sm mb-4">
              Explore Studio
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About Koobooni' },
                { id: 'services', label: 'All Services' },
                { id: 'portfolio', label: 'Completed Portfolio' },
                { id: 'request-quotation', label: 'Request a Quote' },
                { id: 'blog', label: 'Resource Centre' },
                { id: 'faq', label: 'Frequently Asked Questions' },
                { id: 'local-seo', label: 'Nairobi Printing Hub' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={routeToPath(link.id)}
                    onClick={(e) => handleNav(link.id, e)}
                    className="hover:text-[#0098D1] transition-colors inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-[#18202C] font-heading font-bold text-sm mb-4">
              Printing & Creative Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href={routeToPath(`service-${service.slug}`)}
                    onClick={(e) => handleNav(`service-${service.slug}`, e)}
                    className="hover:text-[#0098D1] transition-colors inline-block truncate max-w-full"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={routeToPath('services')}
                  onClick={(e) => handleNav('services', e)}
                  className="text-[#0098D1] hover:underline font-semibold text-xs pt-1 inline-flex items-center gap-1"
                >
                  <span>View all services</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Location & Contact */}
          <div>
            <h3 className="text-[#18202C] font-heading font-bold text-sm mb-4">
              Visit & Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0098D1] shrink-0 mt-0.5" />
                <span>
                  {config.location}, {config.street}, {config.landmark}, {config.city}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0098D1] shrink-0" />
                <a href={`tel:${config.phone}`} className="hover:text-[#0098D1] transition-colors tabular-nums font-medium text-[#18202C]">
                  {config.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0098D1] shrink-0" />
                <a href={`mailto:${config.email}`} className="hover:text-[#0098D1] transition-colors">
                  {config.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#0098D1] shrink-0 mt-0.5" />
                <span>{config.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Attribution Row */}
        <div className="pt-5 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4 text-xs text-[#64748B]">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2.5 gap-y-1 text-center">
            <p>© {new Date().getFullYear()} Koobooni.</p>
            <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
            <p>
              Powered by{' '}
              <a
                href="https://urbantechdev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0098D1] hover:underline"
              >
                urbantechdev
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 md:gap-6">
            <a href={routeToPath('privacy-policy')} onClick={(e) => handleNav('privacy-policy', e)} className="hover:text-[#0098D1] transition-colors">
              Privacy
            </a>
            <a href={routeToPath('terms-and-conditions')} onClick={(e) => handleNav('terms-and-conditions', e)} className="hover:text-[#0098D1] transition-colors">
              Terms
            </a>
            <a href={routeToPath('local-seo')} onClick={(e) => handleNav('local-seo', e)} className="hover:text-[#0098D1] transition-colors">
              Nairobi Hub
            </a>
            <button
              type="button"
              onClick={() => handleNav('admin')}
              aria-label="Studio portal"
              title="Staff portal"
              className="inline-flex items-center justify-center p-1 rounded text-[#94A3B8] opacity-25 hover:opacity-80 hover:text-[#0098D1] focus-visible:opacity-100 transition-opacity"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
