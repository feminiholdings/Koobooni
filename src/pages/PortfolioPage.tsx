import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageSquare } from 'lucide-react';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { PageHeader } from '../components/layout/PageHeader';
import { SafeImage } from '../components/ui/SafeImage';
import { PortfolioItem } from '../types';

interface PortfolioPageProps {
  navigate: (route: string) => void;
  portfolio: PortfolioItem[];
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ navigate, portfolio }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'business-cards', label: 'Business Cards' },
    { id: 'programmes', label: 'Programmes & Booklets' },
    { id: 'graphic-design', label: 'Graphic Design' },
    { id: 't-shirts', label: 'T-Shirts & Apparel' },
    { id: 'sublimation', label: 'Sublimation Gifts' },
  ];

  const filteredItems =
    selectedCategory === 'all'
      ? portfolio
      : portfolio.filter((item) => item.category === selectedCategory);

  const openWhatsApp = (title: string) => {
    const text = encodeURIComponent(
      `Hello Koobooni, I saw your portfolio item "${title}" and would like to order something similar.`
    );
    window.open(`https://wa.me/254113382823?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white pb-20">
      <Breadcrumbs items={[{ label: 'Our Portfolio' }]} navigate={navigate} />

      <PageHeader
        kicker="Completed Works"
        title="Our Creative Portfolio"
        description="Browse business cards, event programmes, brand identities, custom t-shirts, and sublimation merchandise produced at our Jogoo Road studio."
      />

      {/* Interactive Filter Segmented Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 bg-[#EAF8FE] border border-[#CBEBFB] rounded-xl w-fit mx-auto">
          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active ? 'text-white' : 'text-[#4F5D73] hover:text-[#18202C]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="portfolio-page-tab"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    className="absolute inset-0 bg-[#0098D1] rounded-lg"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 bg-[#F4FBFF] rounded-2xl border border-[#CBEBFB]">
            <p className="text-[#4F5D73] text-base">No portfolio items found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: (idx % 3) * 0.05 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-xs hover:shadow-md hover:shadow-[#0098D1]/10 transition-all group flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EAF8FE]">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    fallbackLabel={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <span className="font-semibold text-[#0098D1] capitalize">
                        {item.category.replace('-', ' ')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.date}</span>
                    </div>
                    <h2 className="text-lg font-bold text-[#18202C] font-heading group-hover:text-[#0098D1] transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-[#4F5D73] text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openWhatsApp(item.title)}
                    className="w-full py-2.5 bg-[#EAF8FE] hover:bg-[#0098D1] text-[#0098D1] hover:text-white rounded-lg font-semibold text-xs transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Inquire About Similar Work</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
