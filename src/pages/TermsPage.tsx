import React from 'react';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { PageHeader } from '../components/layout/PageHeader';

interface TermsPageProps {
  navigate: (route: string) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ navigate }) => {
  return (
    <div className="bg-white pb-20">
      <Breadcrumbs items={[{ label: 'Terms & Conditions' }]} navigate={navigate} />

      <PageHeader
        kicker="Legal Terms"
        title="Terms & Conditions"
        description="Last updated: November 2026"
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-[#4F5D73] space-y-6 leading-relaxed">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-[#18202C] font-heading">1. Introduction</h2>
          <p>
            Welcome to Koobooni. By accessing our website, requesting quotations, or visiting our studio at GHE Plaza, Jogoo Road, Nairobi, you agree to comply with these Terms and Conditions.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-[#18202C] font-heading">2. Quotations and Pricing</h2>
          <p>
            Online quotation requests provide estimates based on customer specifications. Final pricing is confirmed by Koobooni before production begins.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-[#18202C] font-heading">3. Intellectual Property and Copyright</h2>
          <p>
            Customers warrant that they own or hold legal authorization to reproduce submitted logos, artwork, documents, and designs.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-[#18202C] font-heading">4. Contact Information</h2>
          <p>
            For inquiries regarding these terms, visit GHE Plaza, Shop No. B006, 1st Floor, Jogoo Road, Nairobi, or reach us by phone or WhatsApp at 0113 382 823.
          </p>
        </div>
      </section>
    </div>
  );
};
