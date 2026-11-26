import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Award, Users, Shield, ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { PageHeader } from '../components/layout/PageHeader';
import { SafeImage } from '../components/ui/SafeImage';
import { HERO_STUDIO_IMAGE } from '../data/mockData';
import { BusinessConfig } from '../types';

interface AboutPageProps {
  navigate: (route: string) => void;
  config: BusinessConfig;
}

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

export const AboutPage: React.FC<AboutPageProps> = ({ navigate, config }) => {
  const handleNav = (route: string) => {
    navigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white pb-20">
      <Breadcrumbs items={[{ label: 'About Us' }]} navigate={navigate} />

      <PageHeader
        kicker="About Koobooni"
        title="Modern Printing & Creative Production in Nairobi"
        description="Your trusted studio for high-resolution printing, photocopying, graphic design, lamination, and branded merchandise along Jogoo Road."
      />

      {/* Story Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: EASE_CURVE }}
            className="lg:col-span-6 flex flex-col justify-center space-y-5"
          >
            <p className="text-xs sm:text-sm font-semibold text-[#0098D1]">
              Our Story & Mission
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#18202C] font-heading leading-tight">
              Bringing Ideas to Paper, Fabric & Brand Materials
            </h2>
            <p className="text-[#4F5D73] text-base leading-relaxed">
              Based at <strong className="text-[#18202C]">{config.location}, {config.street} ({config.landmark})</strong>, Koobooni provides individuals, schools, small businesses, and corporate teams with dependable printing and graphic design under one roof.
            </p>
            <p className="text-[#4F5D73] text-base leading-relaxed">
              Every business card, corporate report, school homework booklet, and custom t-shirt receives sharp color calibration, sturdy finishing, and punctual turnaround.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                'Commercial-grade digital printers',
                'In-house graphic designers',
                'Clear, itemized quotations',
                'Convenient Jogoo Road access',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0098D1] shrink-0" />
                  <span className="text-sm font-medium text-[#18202C]">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: EASE_CURVE }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full rounded-2xl overflow-hidden border border-[#CBEBFB] shadow-lg shadow-[#0098D1]/10 min-h-[300px]">
              <SafeImage
                src={config.aboutImageUrl?.trim() || HERO_STUDIO_IMAGE}
                alt="Koobooni Printing Studio Nairobi"
                fallbackLabel="Koobooni Studio"
                className="w-full h-full lg:h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18202C]/75 via-transparent to-transparent flex flex-col justify-end p-7 text-white">
                <span className="text-xs font-semibold text-[#93C5FD]">Conveniently Located</span>
                <h3 className="text-xl font-bold font-heading mt-0.5">
                  GHE Plaza, Jogoo Road, Nairobi
                </h3>
                <p className="text-xs text-sky-100 mt-1">Opposite Shell – Uhuru Market</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#F4FBFF] py-16 border-y border-[#CBEBFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-xs sm:text-sm font-semibold text-[#0098D1]">Core Principles</p>
            <h2 className="text-3xl font-extrabold text-[#18202C] font-heading">
              What Guides Every Order
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Award,
                title: 'Uncompromising Print Quality',
                desc: 'Premium paper stocks, sharp typography, calibrated colors, and clean laminations on every job.',
              },
              {
                icon: Users,
                title: 'Collaborative Support',
                desc: 'We guide clients on paper grades, sizing, and file preparation before sending jobs to press.',
              },
              {
                icon: Shield,
                title: 'Confidential & Punctual',
                desc: 'From academic dissertations to tender proposals, documents are kept private and delivered on schedule.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.07, ease: EASE_CURVE }}
                  className="bg-white p-7 rounded-2xl border border-[#CBEBFB] space-y-3"
                >
                  <div className="w-11 h-11 bg-[#EAF8FE] rounded-xl flex items-center justify-center text-[#0098D1]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#18202C] font-heading">{item.title}</h3>
                  <p className="text-sm text-[#4F5D73] leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="bg-[#0098D1] text-white rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl shadow-[#0098D1]/20">
          <div className="space-y-2 text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading">
              Start Your Next Print Project Today
            </h2>
            <p className="text-sky-100 text-sm sm:text-base max-w-xl">
              Visit us at GHE Plaza, Jogoo Road or request a custom quotation online.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('request-quotation')}
              className="bg-white text-[#0098D1] hover:bg-sky-50 px-6 py-3 rounded-xl font-bold text-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <span>Request a Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="bg-white/15 hover:bg-white/25 text-white border border-white/25 px-6 py-3 rounded-xl font-semibold text-sm transition-colors whitespace-nowrap"
            >
              Contact & Location
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
