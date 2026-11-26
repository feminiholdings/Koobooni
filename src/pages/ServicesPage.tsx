import React from 'react';
import { motion } from 'motion/react';
import {
  Printer,
  Palette,
  Copy,
  BookOpen,
  Scissors,
  Coffee,
  Shirt,
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { PageHeader } from '../components/layout/PageHeader';
import { SafeImage } from '../components/ui/SafeImage';
import { ServiceItem } from '../types';

interface ServicesPageProps {
  navigate: (route: string) => void;
  services: ServiceItem[];
}

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

export const ServicesPage: React.FC<ServicesPageProps> = ({ navigate, services }) => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Printer': return <Printer className="w-6 h-6 text-[#0098D1]" />;
      case 'Palette': return <Palette className="w-6 h-6 text-[#0098D1]" />;
      case 'Copy': return <Copy className="w-6 h-6 text-[#0098D1]" />;
      case 'BookOpen': return <BookOpen className="w-6 h-6 text-[#0098D1]" />;
      case 'Scissors': return <Scissors className="w-6 h-6 text-[#0098D1]" />;
      case 'Coffee': return <Coffee className="w-6 h-6 text-[#0098D1]" />;
      case 'Shirt': return <Shirt className="w-6 h-6 text-[#0098D1]" />;
      case 'GraduationCap': return <GraduationCap className="w-6 h-6 text-[#0098D1]" />;
      default: return <Printer className="w-6 h-6 text-[#0098D1]" />;
    }
  };

  const openWhatsApp = (title: string) => {
    const text = encodeURIComponent(`Hello Koobooni, I would like to inquire about your ${title} service.`);
    window.open(`https://wa.me/254113382823?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleNav = (route: string) => {
    navigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white pb-8 md:pb-20">
      <Breadcrumbs items={[{ label: 'Our Services' }]} navigate={navigate} />

      <div className="hidden md:block">
        <PageHeader
          kicker="Comprehensive Offerings"
          title="Our Printing & Creative Services"
          description="Explore digital printing, graphic design, lamination, DTF printing, sublimation gifts, custom apparel, and CBE school materials in Nairobi."
        />
      </div>

      {/* Simplified Mobile App Service List */}
      <section className="md:hidden px-4 pt-5 pb-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#0098D1]">Studio Capabilities</p>
            <h1 className="text-xl font-extrabold text-[#18202C] font-heading">
              Our Services
            </h1>
          </div>
          <button
            type="button"
            onClick={() => handleNav('request-quotation')}
            className="bg-[#0098D1] hover:bg-[#007DAB] text-white px-4 py-2 rounded-xl font-semibold text-xs whitespace-nowrap min-h-[40px]"
          >
            Request Quote
          </button>
        </div>

        <div className="space-y-2.5">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-[#CBEBFB] p-2.5 flex items-center gap-3 shadow-xs"
            >
              <button
                type="button"
                onClick={() => handleNav(`service-${service.slug}`)}
                className="flex-1 min-w-0 flex items-center gap-3 text-left min-h-[56px]"
              >
                <div className="w-20 h-16 rounded-xl overflow-hidden shrink-0 border border-[#CBEBFB] bg-[#EAF8FE]">
                  <SafeImage
                    src={service.image}
                    alt={service.title}
                    fallbackLabel={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0 space-y-0.5">
                  <h2 className="text-sm font-bold text-[#18202C] font-heading truncate">
                    {service.title}
                  </h2>
                  <p className="text-xs text-[#4F5D73] line-clamp-1">
                    {service.shortDescription}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => openWhatsApp(service.title)}
                aria-label={`WhatsApp inquiry for ${service.title}`}
                className="w-10 h-10 rounded-xl bg-[#EAF8FE] text-[#0098D1] hover:bg-[#0098D1] hover:text-white flex items-center justify-center shrink-0 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Full Desktop & Tablet Grid */}
      <section className="hidden md:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: (idx % 2) * 0.06, ease: EASE_CURVE }}
              whileHover={{ y: -3 }}
              className="bg-white rounded-2xl overflow-hidden border border-[#CBEBFB] shadow-xs hover:shadow-md hover:shadow-[#0098D1]/10 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="aspect-[16/9] overflow-hidden bg-[#EAF8FE]">
                  <SafeImage
                    src={service.image}
                    alt={service.title}
                    fallbackLabel={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
                  />
                </div>
                <div className="p-7 space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#EAF8FE] flex items-center justify-center shrink-0">
                        {getServiceIcon(service.icon)}
                      </div>
                      <span className="text-xs font-mono font-semibold text-[#0098D1] tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => openWhatsApp(service.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0098D1] bg-[#EAF8FE] hover:bg-[#0098D1] hover:text-white px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp Inquiry</span>
                    </button>
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-2xl font-bold text-[#18202C] font-heading group-hover:text-[#0098D1] transition-colors">
                      {service.title}
                    </h2>
                    <p className="text-[#4F5D73] text-sm sm:text-base leading-relaxed">
                      {service.fullDescription}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F1F5F9] grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.features.slice(0, 4).map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-[#4F5D73]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0098D1] shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-7 py-5 bg-[#F4FBFF] border-t border-[#CBEBFB] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleNav(`service-${service.slug}`)}
                  className="inline-flex items-center gap-2 bg-[#0098D1] hover:bg-[#007DAB] text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors"
                >
                  <span>View Service Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('request-quotation')}
                  className="text-xs font-semibold text-[#0098D1] hover:underline whitespace-nowrap"
                >
                  Request Quote
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
