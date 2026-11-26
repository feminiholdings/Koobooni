import React from 'react';
import { motion } from 'motion/react';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  kicker,
  title,
  description,
  children,
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#EAF8FE] via-[#F4FBFF] to-[#FFFFFF] border-b border-[#CBEBFB] py-7 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-[#0098D1]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-10 w-[300px] h-[300px] rounded-full bg-[#0098D1]/8 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto text-left sm:text-center space-y-2 sm:space-y-4 relative z-10"
      >
        <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#0098D1]">
          {kicker}
        </p>
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-heading tracking-tight text-[#18202C] leading-[1.12]">
          {title}
        </h1>
        <p className="text-[#4F5D73] text-sm sm:text-lg max-w-2xl sm:mx-auto leading-relaxed">
          {description}
        </p>
        {children}
      </motion.div>
    </section>
  );
};
