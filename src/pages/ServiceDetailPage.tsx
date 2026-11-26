import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Printer,
  Palette,
  Copy,
  BookOpen,
  Scissors,
  Coffee,
  Shirt,
  GraduationCap,
  CheckCircle2,
  MessageSquare,
  FileText,
  ChevronDown,
  ChevronUp,
  ArrowRight,
} from 'lucide-react';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SafeImage } from '../components/ui/SafeImage';
import { ServiceItem } from '../types';

interface ServiceDetailPageProps {
  slug: string;
  navigate: (route: string) => void;
  services: ServiceItem[];
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ slug, navigate, services }) => {
  const service = services.find((s) => s.slug === slug) || services[0];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Printer': return <Printer className="w-7 h-7 text-[#0098D1]" />;
      case 'Palette': return <Palette className="w-7 h-7 text-[#0098D1]" />;
      case 'Copy': return <Copy className="w-7 h-7 text-[#0098D1]" />;
      case 'BookOpen': return <BookOpen className="w-7 h-7 text-[#0098D1]" />;
      case 'Scissors': return <Scissors className="w-7 h-7 text-[#0098D1]" />;
      case 'Coffee': return <Coffee className="w-7 h-7 text-[#0098D1]" />;
      case 'Shirt': return <Shirt className="w-7 h-7 text-[#0098D1]" />;
      case 'GraduationCap': return <GraduationCap className="w-7 h-7 text-[#0098D1]" />;
      default: return <Printer className="w-7 h-7 text-[#0098D1]" />;
    }
  };

  const openWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Koobooni, I am enquiring about your ${service.title} service. Please provide more details and pricing.`
    );
    window.open(`https://wa.me/254113382823?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleNav = (route: string) => {
    navigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white pb-20">
      <Breadcrumbs
        items={[
          { label: 'Our Services', route: 'services' },
          { label: service.title },
        ]}
        navigate={navigate}
      />

      {/* Full-Bleed Right Hero Image with White Fadish Gradient Partition */}
      <section className="relative overflow-hidden bg-white border-b border-[#CBEBFB]">
        <div className="relative lg:min-h-[480px] xl:min-h-[520px] flex flex-col justify-center">
          {/* Desktop Full-Bleed Right Hero Image with Smooth White Fade Gradient */}
          <div className="hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[56%] overflow-hidden bg-[#EAF8FE]">
            <motion.div
              key={service.image}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full"
            >
              <SafeImage
                src={service.image}
                alt={service.title}
                fallbackLabel={service.title}
                className="w-full h-full object-cover object-center"
              />
            </motion.div>

            {/* Smooth white fadish gradient partitioning white canvas from full-bleed right image */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-3/4 bg-gradient-to-r from-white via-white/85 via-35% to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/80 to-transparent"
            />
          </div>

          {/* Mobile / Tablet Full-Bleed Top Image with White Fadish Bottom Gradient */}
          <div className="lg:hidden relative h-56 sm:h-72 w-full overflow-hidden bg-[#EAF8FE]">
            <SafeImage
              src={service.image}
              alt={service.title}
              fallbackLabel={service.title}
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/80 to-transparent"
            />
          </div>

          {/* Left Category Copy Column */}
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-12 pt-4 lg:py-16 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl flex flex-col justify-center space-y-5"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#F4FBFF] border border-[#CBEBFB] shadow-xs flex items-center justify-center">
                {getServiceIcon(service.icon)}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading tracking-tight text-[#18202C] leading-[1.12]">
                {service.title}
              </h1>
              <p className="text-[#4F5D73] text-base sm:text-lg leading-relaxed">
                {service.fullDescription}
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleNav('request-quotation')}
                  className="bg-[#0098D1] hover:bg-[#007DAB] text-white px-6 py-3.5 rounded-xl font-semibold text-sm shadow-md shadow-[#0098D1]/20 transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <FileText className="w-4 h-4" />
                  <span>Request a Quote</span>
                </button>
                <button
                  type="button"
                  onClick={openWhatsApp}
                  className="bg-white hover:bg-[#EAF8FE] text-[#0098D1] border border-[#CBEBFB] px-6 py-3.5 rounded-xl font-semibold text-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Enquire via WhatsApp</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#F4FBFF] p-8 rounded-2xl border border-[#CBEBFB] space-y-5">
            <h2 className="text-2xl font-bold text-[#18202C] font-heading">
              Specifications & Capabilities
            </h2>
            <div className="space-y-3.5">
              {service.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0098D1] shrink-0 mt-0.5" />
                  <span className="text-[#4F5D73] text-sm sm:text-base font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#EAF8FE] p-8 rounded-2xl border border-[#CBEBFB] space-y-5">
            <h2 className="text-2xl font-bold text-[#18202C] font-heading">
              Studio Advantages
            </h2>
            <div className="space-y-3.5">
              {service.benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0098D1] shrink-0 mt-0.5" />
                  <span className="text-[#18202C] text-sm sm:text-base font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="text-center mb-10 space-y-2">
            <p className="text-xs sm:text-sm font-semibold text-[#0098D1]">Common Questions</p>
            <h2 className="text-3xl font-extrabold text-[#18202C] font-heading">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {service.faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-[#CBEBFB] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 text-left font-bold text-[#18202C] font-heading flex justify-between items-center gap-4 hover:bg-[#F4FBFF] transition-colors"
                >
                  <span>{faq.question}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-[#0098D1] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#64748B] shrink-0" />
                  )}
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="px-6 pb-5 pt-2 text-[#4F5D73] text-sm leading-relaxed border-t border-[#F1F5F9]"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-[#DFF3FC]">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-[#18202C] font-heading">Related Services</h2>
          <button
            type="button"
            onClick={() => handleNav('services')}
            className="text-[#0098D1] font-semibold text-sm hover:underline inline-flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services
            .filter((s) => s.id !== service.id)
            .slice(0, 3)
            .map((other) => (
              <div
                key={other.id}
                onClick={() => handleNav(`service-${other.slug}`)}
                className="bg-[#F4FBFF] hover:bg-[#EAF8FE] rounded-2xl p-6 border border-[#CBEBFB] transition-colors cursor-pointer group"
              >
                <h3 className="text-lg font-bold text-[#18202C] font-heading group-hover:text-[#0098D1] transition-colors">
                  {other.title}
                </h3>
                <p className="text-xs text-[#4F5D73] mt-2 line-clamp-2">{other.shortDescription}</p>
              </div>
            ))}
        </div>
      </section>
    </div>
  );
};
