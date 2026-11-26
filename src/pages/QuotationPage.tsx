import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Upload,
  CheckCircle2,
  MessageSquare,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  Check,
  X,
  FileText,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SafeImage } from '../components/ui/SafeImage';
import { ServiceItem, QuotationRequest } from '../types';

interface QuotationPageProps {
  navigate: (route: string) => void;
  services: ServiceItem[];
  addQuotation: (data: Omit<QuotationRequest, 'id' | 'reference' | 'createdAt' | 'status'>) => QuotationRequest;
}

const WIZARD_STEPS = [
  { id: 1, title: 'Service', subtitle: 'Choose capability' },
  { id: 2, title: 'Specs & File', subtitle: 'Quantity & artwork' },
  { id: 3, title: 'Contact', subtitle: 'Your details' },
  { id: 4, title: 'Review', subtitle: 'Confirm & send' },
] as const;

const QUANTITY_PRESETS = ['1–10 pcs', '50 pcs', '100 pcs', '250 pcs', '500+ pcs'];

export const QuotationPage: React.FC<QuotationPageProps> = ({ navigate, services, addQuotation }) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    email: '',
    serviceRequired: services[0]?.title || 'Printing Services',
    quantity: '',
    description: '',
    preferredDate: '',
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedQuote, setSubmittedQuote] = useState<QuotationRequest | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setFileError('File size exceeds 10MB limit. Please upload a smaller file.');
      setSelectedFile(null);
      return;
    }

    const allowedTypes = [
      'application/pdf',
      'image/jpeg',
      'image/png',
      'image/jpg',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    if (!allowedTypes.includes(file.type)) {
      setFileError('Invalid file format. Please upload PDF, PNG, JPG, or DOCX files.');
      setSelectedFile(null);
      return;
    }

    setFileError(null);
    setSelectedFile(file);
  };

  const validateStep = (step: number): boolean => {
    setFormError(null);

    if (step === 1) {
      if (!formData.serviceRequired.trim()) {
        setFormError('Please select a service to continue.');
        return false;
      }
      return true;
    }

    if (step === 2) {
      if (!formData.description.trim()) {
        setFormError('Please enter your print specifications or project instructions.');
        return false;
      }
      return true;
    }

    if (step === 3) {
      if (!formData.customerName.trim() || !formData.phone.trim()) {
        setFormError('Please enter your full name and phone number.');
        return false;
      }
      return true;
    }

    return true;
  };

  const handleNextStep = () => {
    if (!validateStep(currentStep)) return;
    setCurrentStep((prev) => Math.min(4, prev + 1));
    if (window.scrollY > 40) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevStep = () => {
    setFormError(null);
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const goToStep = (targetStep: number) => {
    if (targetStep === currentStep) return;
    if (targetStep < currentStep) {
      setFormError(null);
      setCurrentStep(targetStep);
      return;
    }
    // Validate sequential steps up to target
    for (let s = currentStep; s < targetStep; s += 1) {
      if (!validateStep(s)) return;
    }
    setCurrentStep(targetStep);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < 4) {
      handleNextStep();
      return;
    }

    if (!formData.customerName.trim() || !formData.phone.trim() || !formData.description.trim()) {
      setFormError('Please complete all required fields before submitting.');
      return;
    }

    setFormError(null);
    setIsSubmitting(true);
    setTimeout(() => {
      const newQuote = addQuotation({
        customerName: formData.customerName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || undefined,
        serviceRequired: formData.serviceRequired,
        quantity: formData.quantity.trim() || 'As specified',
        description: formData.description.trim(),
        preferredDate: formData.preferredDate || undefined,
        fileName: selectedFile ? selectedFile.name : undefined,
        fileSize: selectedFile ? (selectedFile.size / (1024 * 1024)).toFixed(1) + ' MB' : undefined,
      });
      setSubmittedQuote(newQuote);
      setIsSubmitting(false);
    }, 350);
  };

  const openWhatsAppFollowUp = () => {
    if (!submittedQuote) return;
    const text = encodeURIComponent(
      `Hello Koobooni, I have just submitted a quotation request reference ${submittedQuote.reference} for ${submittedQuote.serviceRequired}. Kindly assist with review.`
    );
    window.open(`https://wa.me/254113382823?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const resetWizard = () => {
    setSubmittedQuote(null);
    setCurrentStep(1);
    setFormError(null);
    setFileError(null);
    setFormData({
      customerName: '',
      phone: '',
      email: '',
      serviceRequired: services[0]?.title || 'Printing Services',
      quantity: '',
      description: '',
      preferredDate: '',
    });
    setSelectedFile(null);
  };

  return (
    <div className="bg-white pb-4 md:pb-8">
      <Breadcrumbs items={[{ label: 'Request a Quotation' }]} navigate={navigate} />

      <section className="max-w-7xl mx-auto px-0 md:px-6 lg:px-8 py-0 md:py-5">
        <div className="hidden md:flex items-baseline justify-between gap-6 mb-4">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#0098D1]">Guided Quote Wizard</p>
            <h1 className="text-2xl lg:text-3xl font-extrabold font-heading tracking-tight text-[#18202C]">
              Request a Price Quotation
            </h1>
          </div>
          <p className="text-xs lg:text-sm text-[#4F5D73] max-w-md text-right">
            Complete four quick steps to share your specifications and artwork with our Jogoo Road studio.
          </p>
        </div>

        {submittedQuote ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="bg-white rounded-none md:rounded-3xl px-4 py-10 md:px-10 md:py-9 border-0 md:border border-[#CBEBFB] shadow-none md:shadow-lg md:shadow-[#0098D1]/10 min-h-[calc(100dvh-7.5rem)] md:min-h-0 flex flex-col justify-center"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 text-center lg:text-left space-y-4">
                <div className="w-14 h-14 bg-[#EAF8FE] text-[#0098D1] rounded-full flex items-center justify-center mx-auto lg:mx-0">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#0098D1]">Quotation Submitted Successfully</p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18202C] font-heading tabular-nums">
                    Reference ID: <span className="text-[#0098D1] font-mono">{submittedQuote.reference}</span>
                  </h2>
                  <p className="text-[#4F5D73] text-sm sm:text-base max-w-xl mx-auto lg:mx-0">
                    Thank you, <strong className="text-[#18202C]">{submittedQuote.customerName}</strong>. Your quotation request for{' '}
                    <strong className="text-[#18202C]">{submittedQuote.serviceRequired}</strong> has been logged.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 pt-1">
                  <button
                    type="button"
                    onClick={openWhatsAppFollowUp}
                    className="bg-[#0098D1] hover:bg-[#007DAB] text-white px-6 py-3 rounded-xl font-semibold text-sm shadow-md transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Follow Up via WhatsApp (0113 382 823)</span>
                  </button>
                  <button
                    type="button"
                    onClick={resetWizard}
                    className="bg-[#EAF8FE] hover:bg-[#CBEBFB] text-[#0098D1] px-6 py-3 rounded-xl font-semibold text-sm transition-colors whitespace-nowrap"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#F4FBFF] p-6 rounded-2xl text-left space-y-3 text-sm border border-[#CBEBFB]">
                <div className="flex justify-between gap-4">
                  <span className="text-[#64748B]">Service</span>
                  <span className="font-semibold text-[#18202C] text-right">{submittedQuote.serviceRequired}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#64748B]">Quantity</span>
                  <span className="font-semibold text-[#18202C] text-right tabular-nums">{submittedQuote.quantity}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#64748B]">Phone</span>
                  <span className="font-semibold text-[#18202C] text-right tabular-nums">{submittedQuote.phone}</span>
                </div>
                {submittedQuote.fileName && (
                  <div className="flex justify-between gap-4">
                    <span className="text-[#64748B]">Attachment</span>
                    <span className="font-semibold text-[#0098D1] truncate max-w-[200px]">{submittedQuote.fileName}</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="bg-white rounded-none md:rounded-3xl border-0 md:border border-[#CBEBFB] shadow-none md:shadow-lg md:shadow-[#0098D1]/8 overflow-hidden min-h-[calc(100dvh-7.5rem)] md:min-h-0 flex flex-col">
            {/* Wizard Step Progress Bar */}
            <div className="bg-[#F4FBFF] border-b border-[#CBEBFB] px-4 sm:px-7 pt-4 pb-3.5 md:py-3.5 shrink-0">
              <div className="flex items-center justify-between gap-2 mb-3 sm:hidden">
                <span className="text-xs font-bold text-[#0098D1] tabular-nums">
                  Request Quote · Step {currentStep} of {WIZARD_STEPS.length}
                </span>
                <span className="text-xs font-semibold text-[#18202C]">
                  {WIZARD_STEPS[currentStep - 1].title}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 sm:gap-4" role="tablist" aria-label="Quotation wizard steps">
                {WIZARD_STEPS.map((step) => {
                  const isActive = currentStep === step.id;
                  const isCompleted = currentStep > step.id;

                  return (
                    <button
                      key={step.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => goToStep(step.id)}
                      className={`group flex items-center gap-3 text-left p-2.5 sm:p-3 rounded-xl border transition-colors ${
                        isActive
                          ? 'bg-white border-[#0098D1] shadow-xs'
                          : isCompleted
                          ? 'bg-white/80 border-[#CBEBFB] hover:border-[#0098D1]/50'
                          : 'bg-transparent border-transparent hover:bg-white/60'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center text-xs font-bold font-mono tabular-nums shrink-0 transition-colors ${
                          isActive
                            ? 'bg-[#0098D1] text-white'
                            : isCompleted
                            ? 'bg-[#EAF8FE] text-[#0098D1]'
                            : 'bg-[#DFF3FC] text-[#64748B]'
                        }`}
                      >
                        {isCompleted ? <Check className="w-4 h-4" /> : `0${step.id}`}
                      </span>
                      <span className="hidden sm:block min-w-0">
                        <span
                          className={`block text-xs font-bold truncate ${
                            isActive || isCompleted ? 'text-[#18202C]' : 'text-[#64748B]'
                          }`}
                        >
                          {step.title}
                        </span>
                        <span className="block text-[11px] text-[#64748B] truncate">
                          {step.subtitle}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-between p-4 sm:p-6 lg:px-8 lg:py-5 space-y-4">
              <div className="space-y-4">
              {formError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <AnimatePresence mode="wait">
                {currentStep === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3.5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="text-lg sm:text-xl font-bold text-[#18202C] font-heading">
                        1. What service can we offer you?
                      </h2>
                      <p className="text-xs sm:text-sm text-[#4F5D73]">
                        Select the primary capability that matches your project.
                      </p>
                    </div>

                    {/* Mobile Service Dropdown */}
                    <div className="md:hidden space-y-4">
                      <div className="space-y-2">
                        <label htmlFor="mobile-quote-service" className="block text-sm font-semibold text-[#18202C]">
                          Select Service <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <select
                            id="mobile-quote-service"
                            value={formData.serviceRequired}
                            onChange={(e) => {
                              setFormData({ ...formData, serviceRequired: e.target.value });
                              setFormError(null);
                            }}
                            className="w-full appearance-none px-4 py-3.5 pr-11 rounded-xl border border-[#CBD5E1] bg-white text-sm font-semibold text-[#18202C] focus:ring-2 focus:ring-[#0098D1] focus:border-transparent outline-none min-h-[48px]"
                          >
                            {services.map((service) => (
                              <option key={service.id} value={service.title}>
                                {service.title}
                              </option>
                            ))}
                            <option value="Other Custom Printing">Other Custom Printing</option>
                          </select>
                          <ChevronDown className="w-4 h-4 text-[#0098D1] pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                        </div>
                      </div>

                      {(() => {
                        const activeService = services.find((s) => s.title === formData.serviceRequired);
                        if (activeService) {
                          return (
                            <div className="p-3.5 rounded-2xl border border-[#CBEBFB] bg-[#F4FBFF] flex items-center gap-3.5">
                              <div className="w-20 h-16 rounded-xl overflow-hidden shrink-0 border border-[#CBEBFB] bg-white">
                                <SafeImage
                                  src={activeService.image}
                                  alt={activeService.title}
                                  fallbackLabel={activeService.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="min-w-0 space-y-0.5">
                                <span className="block text-sm font-bold text-[#18202C] font-heading truncate">
                                  {activeService.title}
                                </span>
                                <p className="text-xs text-[#4F5D73] line-clamp-2 leading-relaxed">
                                  {activeService.shortDescription}
                                </p>
                              </div>
                            </div>
                          );
                        }
                        return (
                          <div className="p-3.5 rounded-2xl border border-[#CBEBFB] bg-[#F4FBFF] flex items-center gap-3.5">
                            <div className="w-16 h-14 rounded-xl shrink-0 border border-[#CBEBFB] bg-white flex items-center justify-center text-[#0098D1]">
                              <Sparkles className="w-5 h-5" />
                            </div>
                            <div className="min-w-0 space-y-0.5">
                              <span className="block text-sm font-bold text-[#18202C] font-heading">
                                Other Custom Printing
                              </span>
                              <p className="text-xs text-[#4F5D73] leading-relaxed">
                                Banners, stickers, bespoke corporate packs & custom studio work.
                              </p>
                            </div>
                          </div>
                        );
                      })()}
                    </div>

                    {/* Desktop & Tablet Wide 3-Column Visual Service Grid */}
                    <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {services.map((service) => {
                        const selected = formData.serviceRequired === service.title;
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => {
                              setFormData({ ...formData, serviceRequired: service.title });
                              setFormError(null);
                            }}
                            className={`flex items-center gap-3 p-2.5 rounded-2xl border text-left transition-all ${
                              selected
                                ? 'border-[#0098D1] bg-[#EAF8FE] ring-1 ring-[#0098D1]'
                                : 'border-[#CBEBFB] bg-white hover:border-[#0098D1]/50 hover:bg-[#F4FBFF]'
                            }`}
                          >
                            <div className="w-14 h-12 rounded-xl overflow-hidden shrink-0 border border-[#CBEBFB] bg-[#EAF8FE]">
                              <SafeImage
                                src={service.image}
                                alt={service.title}
                                fallbackLabel={service.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <span
                                className={`block text-sm font-bold font-heading truncate ${
                                  selected ? 'text-[#0098D1]' : 'text-[#18202C]'
                                }`}
                              >
                                {service.title}
                              </span>
                              <span className="block text-xs text-[#4F5D73] line-clamp-1 mt-0.5">
                                {service.shortDescription}
                              </span>
                            </div>
                            <span
                              className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                                selected
                                  ? 'bg-[#0098D1] border-[#0098D1] text-white'
                                  : 'border-[#CBD5E1] bg-white'
                              }`}
                            >
                              {selected && <Check className="w-3 h-3" />}
                            </span>
                          </button>
                        );
                      })}

                      {/* Custom Printing Option */}
                      {(() => {
                        const isOther = formData.serviceRequired === 'Other Custom Printing';
                        return (
                          <button
                            type="button"
                            onClick={() => {
                              setFormData({ ...formData, serviceRequired: 'Other Custom Printing' });
                              setFormError(null);
                            }}
                            className={`flex items-center gap-3 p-2.5 rounded-2xl border text-left transition-all ${
                              isOther
                                ? 'border-[#0098D1] bg-[#EAF8FE] ring-1 ring-[#0098D1]'
                                : 'border-[#CBEBFB] bg-white hover:border-[#0098D1]/50 hover:bg-[#F4FBFF]'
                            }`}
                          >
                            <div className="w-14 h-12 rounded-xl shrink-0 border border-[#CBEBFB] bg-[#EAF8FE] flex items-center justify-center text-[#0098D1]">
                              <Sparkles className="w-5 h-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <span
                                className={`block text-sm font-bold font-heading truncate ${
                                  isOther ? 'text-[#0098D1]' : 'text-[#18202C]'
                                }`}
                              >
                                Other Custom Printing
                              </span>
                              <span className="block text-xs text-[#4F5D73] line-clamp-1 mt-0.5">
                                Banners, stickers, bespoke corporate packs & more
                              </span>
                            </div>
                            <span
                              className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                                isOther
                                  ? 'bg-[#0098D1] border-[#0098D1] text-white'
                                  : 'border-[#CBD5E1] bg-white'
                              }`}
                            >
                              {isOther && <Check className="w-3 h-3" />}
                            </span>
                          </button>
                        );
                      })()}
                    </div>
                  </motion.div>
                )}

                {currentStep === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DFF3FC] pb-3">
                      <h2 className="text-lg sm:text-xl font-bold text-[#18202C] font-heading">
                        2. Project Specifications & Files
                      </h2>
                      <p className="text-xs sm:text-sm text-[#4F5D73]">
                        Selected service:{' '}
                        <span className="font-semibold text-[#0098D1]">{formData.serviceRequired}</span>
                      </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                      <div className="lg:col-span-7 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="block text-xs sm:text-sm font-semibold text-[#18202C]">
                              Quantity / Copies
                            </label>
                            <input
                              type="text"
                              placeholder="e.g. 100 copies, 25 T-shirts"
                              value={formData.quantity}
                              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] focus:ring-2 focus:ring-[#0098D1] focus:border-transparent outline-none text-sm text-[#18202C]"
                            />
                            <div className="flex flex-wrap gap-1 pt-0.5">
                              {QUANTITY_PRESETS.map((preset) => (
                                <button
                                  key={preset}
                                  type="button"
                                  onClick={() => setFormData({ ...formData, quantity: preset })}
                                  className={`px-2 py-0.5 rounded-md text-[11px] font-medium border transition-colors ${
                                    formData.quantity === preset
                                      ? 'bg-[#0098D1] text-white border-[#0098D1]'
                                      : 'bg-[#F4FBFF] text-[#4F5D73] border-[#CBEBFB] hover:border-[#0098D1]/50'
                                  }`}
                                >
                                  {preset}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-xs sm:text-sm font-semibold text-[#18202C]">
                              Preferred Completion Date
                            </label>
                            <input
                              type="date"
                              value={formData.preferredDate}
                              onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] focus:ring-2 focus:ring-[#0098D1] focus:border-transparent outline-none text-sm text-[#18202C] tabular-nums"
                            />
                            <p className="text-[11px] text-[#64748B]">
                              Optional — blank defaults to standard turnaround.
                            </p>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs sm:text-sm font-semibold text-[#18202C]">
                            Detailed Requirements & Instructions <span className="text-red-500">*</span>
                          </label>
                          <textarea
                            rows={3}
                            placeholder="Describe paper size (A4/A3), color or black & white, binding style, T-shirt sizes/colors, or special finishing..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] focus:ring-2 focus:ring-[#0098D1] focus:border-transparent outline-none text-sm text-[#18202C]"
                          />
                        </div>
                      </div>

                      <div className="lg:col-span-5 flex flex-col space-y-1.5">
                        <label className="block text-xs sm:text-sm font-semibold text-[#18202C]">
                          Attach Design File or Document (Optional)
                        </label>
                        <div className="flex-1 min-h-[180px] border-2 border-dashed border-[#CBD5E1] hover:border-[#0098D1] rounded-2xl p-5 text-center transition-colors bg-[#F4FBFF] relative flex flex-col items-center justify-center">
                          <input
                            type="file"
                            onChange={handleFileChange}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          />
                          <div className="flex flex-col items-center space-y-2 pointer-events-none">
                            <div className="w-11 h-11 rounded-full bg-[#EAF8FE] text-[#0098D1] flex items-center justify-center">
                              <Upload className="w-5 h-5" />
                            </div>
                            {selectedFile ? (
                              <div className="text-sm font-semibold text-[#18202C] flex flex-col items-center gap-0.5">
                                <span className="text-[#0098D1] break-all">{selectedFile.name}</span>
                                <span className="text-xs text-[#64748B] tabular-nums">
                                  ({(selectedFile.size / (1024 * 1024)).toFixed(1)} MB)
                                </span>
                              </div>
                            ) : (
                              <>
                                <p className="text-sm font-semibold text-[#18202C]">
                                  Click to upload or drag &amp; drop
                                </p>
                                <p className="text-xs text-[#64748B]">PDF, PNG, JPG, DOCX up to 10MB</p>
                              </>
                            )}
                          </div>
                          {selectedFile && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedFile(null);
                                setFileError(null);
                              }}
                              aria-label="Remove attached file"
                              className="relative z-10 mt-3 inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700 bg-white px-3 py-1 rounded-lg border border-red-200"
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>Remove file</span>
                            </button>
                          )}
                        </div>
                        {fileError && (
                          <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {fileError}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DFF3FC] pb-3">
                      <h2 className="text-lg sm:text-xl font-bold text-[#18202C] font-heading">
                        3. Where should we send your quotation?
                      </h2>
                      <p className="text-xs sm:text-sm text-[#4F5D73]">
                        We typically reply via WhatsApp or phone call within business hours.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      <div className="space-y-1.5">
                        <label className="block text-xs sm:text-sm font-semibold text-[#18202C]">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. James Mwangi"
                          value={formData.customerName}
                          onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] focus:ring-2 focus:ring-[#0098D1] focus:border-transparent outline-none text-sm text-[#18202C]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs sm:text-sm font-semibold text-[#18202C]">
                          Phone Number (WhatsApp) <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          placeholder="e.g. 0712345678"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] focus:ring-2 focus:ring-[#0098D1] focus:border-transparent outline-none text-sm text-[#18202C] tabular-nums"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs sm:text-sm font-semibold text-[#18202C]">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          placeholder="e.g. james@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] focus:ring-2 focus:ring-[#0098D1] focus:border-transparent outline-none text-sm text-[#18202C]"
                        />
                      </div>
                    </div>

                    <div className="bg-[#F4FBFF] border border-[#CBEBFB] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#4F5D73]">
                      <span>
                        <strong className="text-[#18202C]">GHE Plaza, Shop No. B006, Jogoo Road</strong> · Mon–Sat 8:00 AM – 7:00 PM
                      </span>
                      <span className="font-semibold text-[#0098D1]">
                        Your files and contact details are kept strictly confidential.
                      </span>
                    </div>
                  </motion.div>
                )}

                {currentStep === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DFF3FC] pb-3">
                      <h2 className="text-lg sm:text-xl font-bold text-[#18202C] font-heading">
                        4. Review & Submit Quotation
                      </h2>
                      <p className="text-xs sm:text-sm text-[#4F5D73]">
                        Confirm your project specifications and contact details before submitting.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
                      {/* Service Summary */}
                      <div className="p-5 rounded-2xl border border-[#CBEBFB] bg-[#F4FBFF] flex flex-col justify-between gap-3">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#64748B]">Service Selected</span>
                            <button
                              type="button"
                              onClick={() => setCurrentStep(1)}
                              className="text-xs font-semibold text-[#0098D1] hover:underline"
                            >
                              Edit
                            </button>
                          </div>
                          <p className="text-base font-bold text-[#18202C] font-heading">
                            {formData.serviceRequired}
                          </p>
                        </div>
                        <p className="text-xs text-[#4F5D73]">
                          Target turnaround: <strong className="text-[#18202C] tabular-nums">{formData.preferredDate || 'Standard turnaround'}</strong>
                        </p>
                      </div>

                      {/* Specs Summary */}
                      <div className="p-5 rounded-2xl border border-[#CBEBFB] bg-[#F4FBFF] flex flex-col justify-between gap-3">
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#64748B]">Specifications &amp; File</span>
                            <button
                              type="button"
                              onClick={() => setCurrentStep(2)}
                              className="text-xs font-semibold text-[#0098D1] hover:underline"
                            >
                              Edit
                            </button>
                          </div>
                          <p className="text-xs text-[#18202C]">
                            <span className="text-[#64748B]">Quantity: </span>
                            <strong className="tabular-nums">{formData.quantity.trim() || 'As specified'}</strong>
                          </p>
                          <p className="text-xs sm:text-sm text-[#18202C] line-clamp-3 whitespace-pre-line">
                            {formData.description}
                          </p>
                        </div>
                        {selectedFile && (
                          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0098D1] truncate">
                            <FileText className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">
                              {selectedFile.name} ({(selectedFile.size / (1024 * 1024)).toFixed(1)} MB)
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Contact Summary */}
                      <div className="p-5 rounded-2xl border border-[#CBEBFB] bg-[#F4FBFF] flex flex-col justify-between gap-3">
                        <div className="space-y-1.5 text-sm">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#64748B]">Contact Information</span>
                            <button
                              type="button"
                              onClick={() => setCurrentStep(3)}
                              className="text-xs font-semibold text-[#0098D1] hover:underline"
                            >
                              Edit
                            </button>
                          </div>
                          <p className="font-bold text-[#18202C]">{formData.customerName}</p>
                          <p className="text-xs sm:text-sm text-[#4F5D73] tabular-nums">{formData.phone}</p>
                          {formData.email && (
                            <p className="text-xs text-[#4F5D73] truncate">{formData.email}</p>
                          )}
                        </div>
                        <span className="text-[11px] text-[#64748B]">Quote sent via WhatsApp / call</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              </div>

              {/* Wizard Footer Navigation */}
              <div className="pt-3.5 border-t border-[#DFF3FC] flex items-center justify-between gap-4 shrink-0">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="bg-[#EAF8FE] hover:bg-[#CBEBFB] text-[#0098D1] px-5 py-3 rounded-xl font-semibold text-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                ) : (
                  <span className="text-xs text-[#64748B]">Step 1 of 4</span>
                )}

                {currentStep < 4 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="bg-[#0098D1] hover:bg-[#007DAB] text-white px-7 py-3 rounded-xl font-bold text-sm shadow-md shadow-[#0098D1]/20 transition-colors inline-flex items-center gap-2 whitespace-nowrap ml-auto"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#0098D1] hover:bg-[#007DAB] text-white px-7 py-3 rounded-xl font-bold text-sm sm:text-base shadow-md shadow-[#0098D1]/20 transition-colors inline-flex items-center gap-2 disabled:opacity-50 whitespace-nowrap ml-auto"
                  >
                    {isSubmitting ? (
                      <span>Submitting Quotation...</span>
                    ) : (
                      <>
                        <span>Submit Quotation Request</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </section>
    </div>
  );
};
