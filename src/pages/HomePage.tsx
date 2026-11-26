import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  MapPin,
  Phone,
  CheckCircle2,
  ShieldCheck,
  Clock,
  FileText,
  MessageSquare,
} from 'lucide-react';
import { ServiceItem, PortfolioItem, BusinessConfig } from '../types';
import { SafeImage } from '../components/ui/SafeImage';
import { HERO_STUDIO_IMAGE } from '../data/mockData';
import { routeToPath } from '../utils/routes';

interface HomePageProps {
  navigate: (route: string, param?: string) => void;
  services: ServiceItem[];
  portfolio?: PortfolioItem[];
  config: BusinessConfig;
}

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

export const HomePage: React.FC<HomePageProps> = ({ navigate, services, config }) => {
  const [hoveredService, setHoveredService] = useState<ServiceItem | null>(null);

  const openWhatsApp = (serviceName?: string) => {
    const msg = serviceName
      ? `Hello Koobooni, I am interested in your ${serviceName} service and would like more details.`
      : 'Hello Koobooni, I would like to inquire about your printing and creative services.';
    window.open(`https://wa.me/254113382823?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  const handleNav = (route: string, e?: React.MouseEvent) => {
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)) {
      return;
    }
    e?.preventDefault();
    navigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const defaultHeroImage = config.heroImageUrl?.trim() || HERO_STUDIO_IMAGE;
  const activeHeroImage = hoveredService ? hoveredService.image : defaultHeroImage;
  const activeHeroAlt = hoveredService
    ? `${hoveredService.title} at Koobooni Nairobi`
    : 'Koobooni modern digital printing and creative design studio in Nairobi';

  return (
    <div className="bg-white pb-6 md:pb-20">
      {/* 1. Hero Section with Left Studio Capabilities Side Image Menu & Full-Side Faded Image */}
      <section className="relative overflow-hidden bg-white md:border-b border-[#CBEBFB]">
        <div className="relative lg:min-h-[620px] xl:min-h-[660px] flex flex-col justify-center">
          {/* Desktop Full-Bleed Right Hero Image with Smooth White Fade Gradient */}
          <div className="hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[48%] overflow-hidden bg-[#EAF8FE]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeHeroImage}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE_CURVE }}
                className="w-full h-full"
              >
                <SafeImage
                  src={activeHeroImage}
                  alt={activeHeroAlt}
                  fallbackLabel="Koobooni Printing Studio"
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>

            {/* Smooth white fadish gradient separating white canvas from full-bleed right image */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-3/4 bg-gradient-to-r from-white via-white/85 via-35% to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/80 to-transparent"
            />
          </div>

          {/* Main Hero Grid: Left Side Image Menu + Center-Left Hero Copy */}
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 pb-4 md:pt-8 md:pb-10 lg:py-0 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
              {/* Left Side: Docked Single-Column Studio Capabilities Image Menu */}
              <motion.aside
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, ease: EASE_CURVE }}
                onMouseLeave={() => setHoveredService(null)}
                aria-label="Studio capabilities design menu"
                className="lg:col-span-4 order-2 lg:order-1 bg-white/95 backdrop-blur-md rounded-2xl lg:rounded-none border border-[#CBEBFB] lg:border-t-0 lg:border-b-0 shadow-sm lg:shadow-none overflow-hidden flex flex-col justify-between"
              >
                <div className="px-4 py-3.5 lg:pt-7 bg-[#F4FBFF] border-b border-[#CBEBFB] flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wide text-[#0098D1]">
                    Studio Capabilities
                  </span>
                  <a
                    href={routeToPath('services')}
                    onClick={(e) => handleNav('services', e)}
                    className="text-xs font-semibold text-[#4F5D73] hover:text-[#0098D1] transition-colors inline-flex items-center gap-1 whitespace-nowrap"
                  >
                    <span>View all</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <ul className="divide-y divide-[#E2F3FB] flex-1 flex flex-col justify-between">
                  {services.map((service) => {
                    const isHovered = hoveredService?.id === service.id;
                    const serviceRoute = `service-${service.slug}`;
                    return (
                      <li key={service.id} className="flex-1 flex">
                        <a
                          href={routeToPath(serviceRoute)}
                          onMouseEnter={() => setHoveredService(service)}
                          onFocus={() => setHoveredService(service)}
                          onClick={(e) => handleNav(serviceRoute, e)}
                          className="relative w-full min-h-[64px] sm:min-h-[68px] bg-white overflow-hidden flex items-center text-left transition-colors group"
                        >
                          {/* Full-Bleed Left Side Image with White Fadish Gradient Partition */}
                          <div className="pointer-events-none absolute inset-y-0 left-0 w-[44%] overflow-hidden bg-[#EAF8FE]">
                            <SafeImage
                              src={service.image}
                              alt={service.title}
                              fallbackLabel={service.title}
                              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-y-0 right-0 w-3/4 bg-gradient-to-l from-white via-white/85 via-35% to-transparent"
                            />
                          </div>

                          {/* Subtle Hover Tint on Right Text Area */}
                          <div
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-0 transition-opacity duration-200 bg-gradient-to-r from-transparent via-[#EAF8FE]/55 via-45% to-[#EAF8FE] ${
                              isHovered ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                            }`}
                          />

                          {/* Service Title & Arrow */}
                          <div className="relative z-10 w-full pl-[38%] sm:pl-[40%] pr-3.5 py-2.5 flex items-center justify-between gap-2">
                            <span
                              className={`flex-1 min-w-0 text-xs sm:text-[13px] xl:text-sm font-semibold font-heading leading-snug transition-colors ${
                                isHovered ? 'text-[#0098D1]' : 'text-[#18202C] group-hover:text-[#0098D1]'
                              }`}
                            >
                              {service.title}
                            </span>
                            <ArrowRight
                              className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                                isHovered
                                  ? 'text-[#0098D1] translate-x-0.5'
                                  : 'text-[#94A3B8] group-hover:text-[#0098D1] group-hover:translate-x-0.5'
                              }`}
                            />
                          </div>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </motion.aside>

              {/* Center-Left Hero Copy Column */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08, ease: EASE_CURVE }}
                className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-center lg:py-20 space-y-4 sm:space-y-6 bg-white/85 lg:bg-transparent rounded-2xl lg:rounded-none"
              >
                <p className="hidden md:block text-xs sm:text-sm font-semibold text-[#0098D1] tracking-wide">
                  GHE Plaza, Shop No. B006 · Jogoo Road, Nairobi
                </p>

                <h1 className="text-[clamp(1.85rem,4vw,3.5rem)] font-extrabold tracking-tight font-heading text-[#18202C] leading-[1.1]">
                  Your Ideas.{' '}
                  <span className="text-[#0098D1]">Our Printing Expertise.</span>
                </h1>

                <p className="hidden sm:block text-base sm:text-lg text-[#4F5D73] max-w-lg leading-relaxed">
                  {hoveredService
                    ? hoveredService.shortDescription
                    : 'Crisp digital printing, graphic design, photocopying, lamination, custom T-shirts, and CBE school materials produced with precision in Nairobi.'}
                </p>

                <div className="grid grid-cols-2 sm:flex sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <motion.a
                    href={routeToPath('request-quotation')}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={(e) => handleNav('request-quotation', e)}
                    className="bg-[#0098D1] hover:bg-[#007DAB] text-white px-4 sm:px-7 py-3 sm:py-3.5 rounded-xl font-semibold text-xs sm:text-base shadow-md shadow-[#0098D1]/20 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap min-h-[44px]"
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="w-4 h-4 hidden sm:inline" />
                  </motion.a>

                  <button
                    type="button"
                    onClick={() => openWhatsApp()}
                    className="sm:hidden bg-[#EAF8FE] hover:bg-[#CBEBFB] text-[#0098D1] border border-[#CBEBFB] px-4 py-3 rounded-xl font-semibold text-xs transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap min-h-[44px]"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </button>

                  <motion.a
                    href={routeToPath('services')}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={(e) => handleNav('services', e)}
                    className="hidden sm:inline-flex bg-white hover:bg-[#EAF8FE] text-[#18202C] border border-[#CBEBFB] px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base transition-colors items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <span>Explore Services</span>
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Vibrant Royal Blue Brand Advantage Band (Desktop & Tablet) */}
      <section className="hidden md:block bg-[#0098D1] text-white py-20 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-28 w-[420px] h-[420px] rounded-full bg-white/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-28 w-[360px] h-[360px] rounded-full bg-[#00688F]/40 blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: EASE_CURVE }}
              className="lg:col-span-5 space-y-5"
            >
              <p className="text-xs sm:text-sm font-semibold text-sky-100">
                Why Choose Koobooni
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading leading-tight">
                Built for Speed, Clarity & Reliable Delivery in Nairobi
              </h2>
              <p className="text-sky-50/90 text-base leading-relaxed">
                Located at GHE Plaza along Jogoo Road, our studio combines commercial-grade print equipment with responsive human support for businesses, students, and schools.
              </p>
              <div className="pt-2">
                <a
                  href={routeToPath('about')}
                  onClick={(e) => handleNav('about', e)}
                  className="bg-white text-[#0098D1] hover:bg-sky-50 px-6 py-3 rounded-xl font-semibold text-sm transition-colors inline-flex items-center gap-2"
                >
                  <span>About Our Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  icon: MapPin,
                  title: 'Convenient Location',
                  desc: 'GHE Plaza, Shop No. B006, 1st Floor, Jogoo Road — opposite Shell Uhuru Market.',
                },
                {
                  icon: CheckCircle2,
                  title: 'Sharp Color & Finish',
                  desc: 'Calibrated color reproduction, crisp text, and durable lamination & binding.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Private File Handling',
                  desc: 'Confidential corporate reports, legal documents, and school projects stay protected.',
                },
                {
                  icon: Clock,
                  title: 'Fast Quotation & Pickup',
                  desc: `Submit files online or message ${config.phone} on WhatsApp for prompt turnaround.`,
                },
              ].map((card, i) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: i * 0.07, ease: EASE_CURVE }}
                    className="bg-white/12 backdrop-blur-sm border border-white/20 rounded-2xl p-6 space-y-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center text-white">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold font-heading">{card.title}</h3>
                    <p className="text-sm text-sky-50/90 leading-relaxed">{card.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Bright Royal Blue Conversion CTA (Desktop & Tablet) */}
      <section className="hidden md:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_CURVE }}
          className="bg-gradient-to-br from-[#0098D1] to-[#00688F] text-white rounded-3xl p-8 sm:p-12 lg:p-14 shadow-xl shadow-[#0098D1]/20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs sm:text-sm font-semibold text-sky-100">
              GHE Plaza, Shop No. B006 · 1st Floor, Jogoo Road
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading leading-tight">
              Ready to Start Your Next Print Project?
            </h2>
            <p className="text-sky-50 text-base max-w-2xl leading-relaxed">
              Submit your files online for a quick quotation or chat directly with our Jogoo Road team on WhatsApp at {config.phone}.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <a
              href={routeToPath('request-quotation')}
              onClick={(e) => handleNav('request-quotation', e)}
              className="bg-white text-[#0098D1] hover:bg-sky-50 px-6 py-3.5 rounded-xl font-bold text-sm transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <FileText className="w-4 h-4" />
              <span>Request a Quote</span>
            </a>
            <button
              type="button"
              onClick={() => openWhatsApp()}
              className="bg-white/15 hover:bg-white/25 text-white border border-white/25 px-6 py-3.5 rounded-xl font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              <span>WhatsApp {config.phone}</span>
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};
