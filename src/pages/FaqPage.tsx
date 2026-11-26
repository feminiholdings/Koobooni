import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { PageHeader } from '../components/layout/PageHeader';

interface FaqPageProps {
  navigate: (route: string) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ navigate }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Where is Koobooni located?',
      a: 'We are conveniently located at GHE Plaza, Shop No. B006, 1st Floor, Jogoo Road, Nairobi (Opposite Shell – Uhuru Market).',
    },
    {
      q: 'What are your telephone and WhatsApp contact numbers?',
      a: 'You can reach us by phone or WhatsApp at 0113 382 823.',
    },
    {
      q: 'What file formats do you accept for printing?',
      a: 'We accept PDF, Microsoft Word (.docx), PowerPoint (.pptx), and image files (JPEG, PNG). PDF is recommended to preserve formatting.',
    },
    {
      q: 'How long does document printing or photocopying take?',
      a: 'Most standard document printing and photocopying orders are completed while you wait or within minutes, depending on volume.',
    },
    {
      q: 'Do you offer hardcover thesis and dissertation binding?',
      a: 'Yes, we offer professional hardcover thesis binding with gold foil stamping and spiral binding.',
    },
    {
      q: 'Can I upload files online for quotation before coming to the shop?',
      a: 'Yes! You can use our Request a Quote page to upload your files and specifications, receive a reference ID, and follow up via WhatsApp.',
    },
    {
      q: 'Do you offer bulk printing discounts?',
      a: 'Yes, we offer discounted rates for high-volume printing such as corporate reports, school books, and event booklets.',
    },
  ];

  const openWhatsApp = () => {
    const text = encodeURIComponent('Hello Koobooni, I have a question not covered in your FAQs.');
    window.open(`https://wa.me/254113382823?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white pb-20">
      <Breadcrumbs items={[{ label: 'Frequently Asked Questions' }]} navigate={navigate} />

      <PageHeader
        kicker="Help & Information"
        title="Frequently Asked Questions"
        description="Answers to common questions about our printing services, Jogoo Road location, file preparation, and turnaround times."
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="space-y-3.5">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-[#CBEBFB] overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-5 text-left font-bold text-[#18202C] font-heading flex justify-between items-center gap-4 hover:bg-[#F4FBFF] transition-colors"
              >
                <span className="text-base sm:text-lg">{faq.q}</span>
                {openIndex === idx ? (
                  <ChevronUp className="w-5 h-5 text-[#0098D1] shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[#64748B] shrink-0" />
                )}
              </button>
              <AnimatePresence initial={false}>
                {openIndex === idx && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="px-6 pb-6 pt-2 text-[#4F5D73] text-sm sm:text-base leading-relaxed border-t border-[#F1F5F9]"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-[#EAF8FE] p-8 rounded-3xl text-center space-y-4 border border-[#CBEBFB]">
          <h2 className="text-xl font-bold text-[#18202C] font-heading">Still have a question?</h2>
          <p className="text-[#4F5D73] text-sm max-w-md mx-auto">
            Our team is ready to help with your specific printing, design, or apparel request.
          </p>
          <button
            type="button"
            onClick={openWhatsApp}
            className="bg-[#0098D1] hover:bg-[#007DAB] text-white px-7 py-3.5 rounded-xl font-semibold text-sm shadow-md shadow-[#0098D1]/20 transition-colors inline-flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat on WhatsApp (0113 382 823)</span>
          </button>
        </div>
      </section>
    </div>
  );
};
