import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Send,
  CheckCircle2,
  Printer,
  AlertCircle,
} from 'lucide-react';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { PageHeader } from '../components/layout/PageHeader';
import { BusinessConfig, Enquiry } from '../types';

interface ContactPageProps {
  navigate: (route: string) => void;
  config: BusinessConfig;
  addEnquiry: (data: Omit<Enquiry, 'id' | 'createdAt' | 'status'>) => Enquiry;
}

export const ContactPage: React.FC<ContactPageProps> = ({ navigate, config, addEnquiry }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setFormError('Please fill in your name, phone number, and message.');
      return;
    }
    setFormError(null);
    addEnquiry({
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim() || undefined,
      subject: formData.subject.trim() || 'General Enquiry',
      message: formData.message.trim(),
    });
    setSubmitted(true);
  };

  const openWhatsApp = () => {
    const text = encodeURIComponent('Hello Koobooni, I am contacting you from your website enquiry page.');
    window.open(`https://wa.me/254113382823?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white pb-20">
      <Breadcrumbs items={[{ label: 'Contact Us' }]} navigate={navigate} />

      <PageHeader
        kicker="Get In Touch"
        title="Contact Koobooni Studio"
        description="Visit our printing shop at GHE Plaza along Jogoo Road or send us an enquiry directly online."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Card + Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0098D1] text-white p-8 rounded-3xl shadow-lg shadow-[#0098D1]/20 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-white/15 rounded-xl flex items-center justify-center text-white">
                  <Printer className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold font-heading">Koobooni Studio</h2>
                  <span className="text-xs text-sky-100 font-medium">Jogoo Road, Nairobi</span>
                </div>
              </div>

              <ul className="space-y-4 text-sm text-sky-50 pt-4 border-t border-white/20">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-white shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-heading">Physical Address</strong>
                    <span>{config.location}, {config.street}</span>
                    <span className="block text-xs text-sky-100 mt-0.5">
                      {config.landmark} · {config.city}
                    </span>
                  </div>
                </li>

                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-white shrink-0" />
                  <div>
                    <strong className="text-white block font-heading">Telephone</strong>
                    <a href={`tel:${config.phone}`} className="hover:underline tabular-nums">
                      {config.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-white shrink-0" />
                  <div>
                    <strong className="text-white block font-heading">Email Address</strong>
                    <a href={`mailto:${config.email}`} className="hover:underline">
                      {config.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-white shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-heading">Opening Hours</strong>
                    <span>{config.hours}</span>
                  </div>
                </li>
              </ul>

              <button
                type="button"
                onClick={openWhatsApp}
                className="w-full bg-white text-[#0098D1] hover:bg-sky-50 py-3.5 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp ({config.phone})</span>
              </button>
            </div>

            <div className="bg-[#F4FBFF] rounded-2xl border border-[#CBEBFB] p-6 text-center space-y-3">
              <div className="w-11 h-11 rounded-full bg-[#EAF8FE] text-[#0098D1] flex items-center justify-center mx-auto">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#18202C] font-heading text-base">
                GHE Plaza, 1st Floor, Jogoo Road
              </h3>
              <p className="text-xs text-[#4F5D73]">
                Opposite Shell – Uhuru Market, Nairobi
              </p>
              <a
                href="https://maps.google.com/?q=GHE+Plaza+Jogoo+Road+Nairobi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#0098D1] text-white text-xs font-semibold px-5 py-2.5 rounded-xl hover:bg-[#007DAB] transition-colors"
              >
                Open in Google Maps
              </a>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl p-8 sm:p-12 border border-[#CBEBFB] shadow-lg shadow-[#0098D1]/10 text-center space-y-5 h-full flex flex-col justify-center"
              >
                <div className="w-16 h-16 bg-[#EAF8FE] text-[#0098D1] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-[#18202C] font-heading">Message Sent Successfully</h3>
                  <p className="text-[#4F5D73] text-base max-w-md mx-auto">
                    Thank you for contacting Koobooni. Our studio team has received your enquiry and will respond shortly.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
                  }}
                  className="bg-[#0098D1] text-white px-7 py-3 rounded-xl font-semibold text-sm hover:bg-[#007DAB] transition-colors mx-auto"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl p-8 sm:p-10 border border-[#CBEBFB] shadow-lg shadow-[#0098D1]/8 space-y-6"
              >
                <div className="border-b border-[#DFF3FC] pb-4">
                  <h2 className="text-2xl font-bold text-[#18202C] font-heading">Send Us an Enquiry</h2>
                  <p className="text-[#4F5D73] text-sm mt-1">
                    Have a question about services, bulk printing, or pickup? Write to us below.
                  </p>
                </div>

                {formError && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="block text-sm font-semibold text-[#18202C]">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Mary Atieno"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] focus:ring-2 focus:ring-[#0098D1] focus:border-transparent outline-none text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-sm font-semibold text-[#18202C]">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 0712345678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] focus:ring-2 focus:ring-[#0098D1] focus:border-transparent outline-none text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="block text-sm font-semibold text-[#18202C]">Email Address (Optional)</label>
                    <input
                      type="email"
                      placeholder="e.g. mary@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] focus:ring-2 focus:ring-[#0098D1] focus:border-transparent outline-none text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-sm font-semibold text-[#18202C]">Subject</label>
                    <input
                      type="text"
                      placeholder="e.g. T-shirt printing inquiry"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] focus:ring-2 focus:ring-[#0098D1] focus:border-transparent outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-[#18202C]">
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="How can we help you today?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] focus:ring-2 focus:ring-[#0098D1] focus:border-transparent outline-none text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#0098D1] hover:bg-[#007DAB] text-white py-4 rounded-xl font-bold text-base shadow-md shadow-[#0098D1]/20 transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
