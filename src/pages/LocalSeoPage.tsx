import React from 'react';
import { MapPin, Phone, MessageSquare, CheckCircle2, ArrowRight, Clock } from 'lucide-react';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { PageHeader } from '../components/layout/PageHeader';
import { BusinessConfig } from '../types';
import { routeToPath } from '../utils/routes';

interface LocalSeoPageProps {
  navigate: (route: string) => void;
  config: BusinessConfig;
}

export const LocalSeoPage: React.FC<LocalSeoPageProps> = ({ navigate, config }) => {
  const openWhatsApp = () => {
    const text = encodeURIComponent('Hello Koobooni, I found your Nairobi printing services hub and would like assistance.');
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

  const serviceLinks = [
    { label: 'Digital Printing & Color Document Production', route: 'service-printing-services' },
    { label: 'Graphic Design, Logos & Corporate Branding', route: 'service-graphic-design' },
    { label: 'High-Speed Photocopying & PDF Scanning', route: 'service-photocopy-scanning' },
    { label: 'Lamination & Hardcover Thesis Binding', route: 'service-lamination-binding' },
    { label: 'Direct-to-Film (DTF) Full-Color Transfers', route: 'service-dtf-printing' },
    { label: 'Sublimation Mugs, Bottles & Corporate Gifts', route: 'service-sublimation-printing' },
    { label: 'Custom T-Shirt, Polo & Uniform Printing', route: 'service-t-shirt-printing' },
    { label: 'CBE / CBC School Homework & Learning Charts', route: 'service-cbe-school-homework' },
  ];

  const areasServed = [
    'Jogoo Road',
    'Uhuru Market',
    'Makadara',
    'Buruburu',
    'Bahati & Maringo',
    'Donholm',
    'Industrial Area',
    'Nairobi CBD',
  ];

  return (
    <div className="bg-white pb-20">
      <Breadcrumbs items={[{ label: 'Nairobi Local SEO & Printing Hub' }]} navigate={navigate} />

      <PageHeader
        kicker="Local Nairobi Discovery Hub"
        title="Printing Services in Nairobi & Jogoo Road"
        description="Your accessible African-owned printing studio for document production, graphic design, thesis binding, and custom apparel at GHE Plaza, Opposite Shell – Uhuru Market."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs sm:text-sm font-semibold text-[#0098D1]">
              Jogoo Road &amp; Uhuru Market Hub
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#18202C] font-heading leading-tight">
              Conveniently Located at {config.location}, {config.street}
            </h2>
            <p className="text-[#4F5D73] text-base leading-relaxed">
              Looking for fast, crisp printing services near Uhuru Market, Jogoo Road, Makadara, or Nairobi Eastlands? Koobooni provides express digital printing, thesis binding, graphic design, DTF garment branding, and CBC school materials under one roof with transparent pricing.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {serviceLinks.map((item) => (
                <a
                  key={item.route}
                  href={routeToPath(item.route)}
                  onClick={(e) => handleNav(item.route, e)}
                  className="flex items-start gap-2.5 p-3 rounded-xl border border-[#CBEBFB] bg-[#F4FBFF] hover:bg-[#EAF8FE] hover:border-[#0098D1]/60 transition-colors group"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0098D1] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-[#18202C] group-hover:text-[#0098D1]">
                    {item.label}
                  </span>
                </a>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-3.5">
              <a
                href={routeToPath('request-quotation')}
                onClick={(e) => handleNav('request-quotation', e)}
                className="bg-[#0098D1] hover:bg-[#007DAB] text-white px-7 py-3.5 rounded-xl font-semibold text-sm shadow-md transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>Request Quotation Online</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={openWhatsApp}
                className="bg-[#EAF8FE] hover:bg-[#CBEBFB] text-[#0098D1] px-7 py-3.5 rounded-xl font-semibold text-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp ({config.phone})</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F4FBFF] p-8 rounded-2xl border border-[#CBEBFB] space-y-6">
            <h3 className="text-xl font-bold text-[#18202C] font-heading">Studio Location &amp; Quick Facts</h3>
            <ul className="space-y-4 text-sm text-[#4F5D73]">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0098D1] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#18202C] font-heading">Physical Studio Address</strong>
                  <span>{config.location}, {config.street}</span>
                  <span className="block text-xs text-[#64748B] mt-0.5">{config.landmark} · {config.city}</span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#0098D1] shrink-0" />
                <div>
                  <strong className="block text-[#18202C] font-heading">Telephone &amp; M-Pesa / WhatsApp</strong>
                  <a href={`tel:${config.phone}`} className="text-[#0098D1] hover:underline tabular-nums font-medium">
                    {config.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#0098D1] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#18202C] font-heading">Opening Hours</strong>
                  <span>{config.hours}</span>
                </div>
              </li>
            </ul>

            <div className="pt-2 border-t border-[#CBEBFB] space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0098D1]">
                Nairobi Areas We Serve Daily
              </h4>
              <p className="text-xs text-[#4F5D73] leading-relaxed">
                {areasServed.join(' · ')}
              </p>
            </div>

            <a
              href={routeToPath('contact')}
              onClick={(e) => handleNav('contact', e)}
              className="block w-full text-center bg-[#0098D1] hover:bg-[#007DAB] text-white py-3 rounded-xl font-semibold text-sm transition-colors"
            >
              View Full Contact &amp; Directions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
