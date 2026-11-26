import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare } from 'lucide-react';

export const WhatsAppWidget: React.FC = () => {
  const openWhatsApp = () => {
    const text = encodeURIComponent('Hello Koobooni, I am contacting you from your website and would like to make an inquiry.');
    window.open(`https://wa.me/254113382823?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="hidden md:block fixed bottom-5 right-5 z-40">
      <motion.button
        type="button"
        onClick={openWhatsApp}
        initial={{ opacity: 0, scale: 0.9, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.96 }}
        className="flex items-center gap-2 bg-[#0098D1] hover:bg-[#007DAB] text-white px-4 py-3 rounded-full shadow-lg shadow-[#0098D1]/25 transition-colors text-xs sm:text-sm font-semibold min-h-[44px]"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </motion.button>
    </div>
  );
};
