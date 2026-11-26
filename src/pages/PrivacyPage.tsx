import React from 'react';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { PageHeader } from '../components/layout/PageHeader';

interface PrivacyPageProps {
  navigate: (route: string) => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ navigate }) => {
  return (
    <div className="bg-white pb-20">
      <Breadcrumbs items={[{ label: 'Privacy Policy' }]} navigate={navigate} />

      <PageHeader
        kicker="Legal Compliance"
        title="Privacy Policy"
        description="Last updated: November 2026"
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-[#4F5D73] space-y-6 leading-relaxed">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-[#18202C] font-heading">1. Information We Collect</h2>
          <p>
            Koobooni respects your privacy. When you use our website, request quotations, or upload documents for printing, we may collect personal details such as your name, phone number, email address, and uploaded files.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-[#18202C] font-heading">2. How We Use Your Information</h2>
          <p>
            Information collected is used strictly to fulfill printing, photocopying, graphic design, and creative production orders, share quotation pricing, and provide support via phone or WhatsApp (0113 382 823).
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-[#18202C] font-heading">3. File Security and Privacy</h2>
          <p>
            All customer documents and artwork files submitted through our quotation system are handled confidentially and accessed solely by authorized Koobooni production staff for executing your order.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-[#18202C] font-heading">4. Contact Us</h2>
          <p>
            For questions regarding privacy practices, visit GHE Plaza, Shop No. B006, 1st Floor, Jogoo Road, Nairobi, or call 0113 382 823.
          </p>
        </div>
      </section>
    </div>
  );
};
