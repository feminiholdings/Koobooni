import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  Lock,
  FileText,
  MessageSquare,
  Briefcase,
  BookOpen,
  Settings,
  Trash2,
  Plus,
  Printer,
  LogOut,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
  Users,
  Upload,
  RotateCcw,
  Search,
  Phone,
  Mail,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
} from 'lucide-react';
import {
  QuotationRequest,
  Enquiry,
  ServiceItem,
  PortfolioItem,
  BlogPost,
  BusinessConfig,
  QuotationStatus,
  ClientRecord,
} from '../types';
import { SafeImage } from '../components/ui/SafeImage';
import {
  HERO_STUDIO_IMAGE,
  initialServices,
  initialPortfolio,
  initialBlogPosts,
} from '../data/mockData';

interface AdminDashboardProps {
  navigate: (route: string) => void;
  config: BusinessConfig;
  services: ServiceItem[];
  portfolio: PortfolioItem[];
  blogPosts: BlogPost[];
  quotations: QuotationRequest[];
  enquiries: Enquiry[];
  clients: ClientRecord[];
  updateQuotationStatus: (id: string, status: QuotationStatus, estimatedPrice?: string, adminNotes?: string) => void;
  deleteQuotation: (id: string) => void;
  updateEnquiryStatus: (id: string, status: 'NEW' | 'RESPONDED' | 'ARCHIVED') => void;
  deleteEnquiry: (id: string) => void;
  updateServiceImage: (id: string, image: string) => void;
  addPortfolioItem: (item: Omit<PortfolioItem, 'id'>) => void;
  updatePortfolioItem: (id: string, patch: Partial<PortfolioItem>) => void;
  deletePortfolioItem: (id: string) => void;
  addBlogPost: (post: Omit<BlogPost, 'id'>) => void;
  updateBlogPost: (id: string, patch: Partial<BlogPost>) => void;
  deleteBlogPost: (id: string) => void;
  updateConfig: (config: BusinessConfig) => void;
  addClient: (client: Omit<ClientRecord, 'id' | 'createdAt'>) => void;
  deleteClient: (id: string) => void;
}

const getCurrentMonthYear = () =>
  new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  navigate,
  config,
  services,
  portfolio,
  blogPosts,
  quotations,
  enquiries,
  clients,
  updateQuotationStatus,
  deleteQuotation,
  updateEnquiryStatus,
  deleteEnquiry,
  updateServiceImage,
  addPortfolioItem,
  updatePortfolioItem,
  deletePortfolioItem,
  addBlogPost,
  updateBlogPost,
  deleteBlogPost,
  updateConfig,
  addClient,
  deleteClient,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('koobooni_admin_auth') === 'true';
  });
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'quotations' | 'enquiries' | 'clients' | 'images' | 'portfolio' | 'blog' | 'settings'>('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [imageUrlDrafts, setImageUrlDrafts] = useState<Record<string, string>>({});

  const [newPortfolio, setNewPortfolio] = useState({
    title: '',
    category: 'business-cards' as const,
    image: '',
    description: '',
    date: getCurrentMonthYear(),
  });
  const [showPortfolioModal, setShowPortfolioModal] = useState(false);

  const [newBlog, setNewBlog] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    author: `${config.name || 'Studio'} Team`,
    category: 'Printing Guide',
    image: '',
    readTime: '4 min read',
    date: getCurrentMonthYear(),
  });
  const [showBlogModal, setShowBlogModal] = useState(false);

  const [settingsForm, setSettingsForm] = useState<BusinessConfig>(config);
  const [clientSearch, setClientSearch] = useState('');
  const [clientFilter, setClientFilter] = useState<'all' | 'quotes' | 'enquiries' | 'manual'>('all');
  const [expandedClientKey, setExpandedClientKey] = useState<string | null>(null);
  const [showClientModal, setShowClientModal] = useState(false);
  const [newClient, setNewClient] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    notes: '',
  });

  useEffect(() => {
    setSettingsForm(config);
  }, [config]);

  const showNotice = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3500);
  };

  const readAndOptimizeImage = (file: File | undefined, onLoaded: (dataUrl: string) => void) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showNotice('error', 'Please select a valid image file (PNG, JPG, WebP, or SVG).');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      showNotice('error', 'Image file must be under 8 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const rawUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!rawUrl) {
        showNotice('error', 'Could not read image file.');
        return;
      }
      if (file.type === 'image/svg+xml' || file.size <= 240 * 1024) {
        onLoaded(rawUrl);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const maxDim = 1400;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          onLoaded(rawUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/webp', 0.84);
        onLoaded(compressed.startsWith('data:image/webp') ? compressed : canvas.toDataURL('image/jpeg', 0.84));
      };
      img.onerror = () => onLoaded(rawUrl);
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleBrandImageUpload = (field: 'logoUrl' | 'faviconUrl' | 'ogImageUrl', file?: File) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showNotice('error', 'Please select a valid image file (PNG, JPG, SVG, WebP, or ICO).');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showNotice('error', 'Image file must be under 2 MB.');
      return;
    }
    const labelMap = {
      logoUrl: 'Logo',
      faviconUrl: 'Favicon',
      ogImageUrl: 'Social OG Image',
    } as const;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSettingsForm((prev) => ({ ...prev, [field]: reader.result as string }));
        showNotice(
          'success',
          `${labelMap[field]} loaded. Click Save Business Settings to apply.`
        );
      }
    };
    reader.readAsDataURL(file);
  };

  const aggregatedClients = useMemo(() => {
    interface AggregatedClient {
      key: string;
      manualId?: string;
      name: string;
      phone: string;
      email?: string;
      company?: string;
      notes?: string;
      quotations: QuotationRequest[];
      enquiries: Enquiry[];
      services: string[];
      lastActivity: string;
    }

    const map = new Map<string, AggregatedClient>();
    const normalizeKey = (phone?: string, email?: string, name?: string) => {
      const digits = (phone || '').replace(/\D/g, '');
      if (digits.length >= 6) return `p:${digits.slice(-9)}`;
      if (email && email.trim()) return `e:${email.trim().toLowerCase()}`;
      return `n:${(name || 'unknown').trim().toLowerCase()}`;
    };

    const upsert = (
      key: string,
      base: { name: string; phone: string; email?: string; company?: string; notes?: string; date: string; manualId?: string }
    ): AggregatedClient => {
      const existing = map.get(key);
      if (existing) {
        if (!existing.email && base.email) existing.email = base.email;
        if (!existing.company && base.company) existing.company = base.company;
        if (!existing.notes && base.notes) existing.notes = base.notes;
        if (!existing.manualId && base.manualId) existing.manualId = base.manualId;
        if (new Date(base.date).getTime() > new Date(existing.lastActivity).getTime()) {
          existing.lastActivity = base.date;
        }
        return existing;
      }
      const created: AggregatedClient = {
        key,
        manualId: base.manualId,
        name: base.name,
        phone: base.phone,
        email: base.email,
        company: base.company,
        notes: base.notes,
        quotations: [],
        enquiries: [],
        services: [],
        lastActivity: base.date,
      };
      map.set(key, created);
      return created;
    };

    clients.forEach((c) => {
      const key = normalizeKey(c.phone, c.email, c.name);
      upsert(key, {
        manualId: c.id,
        name: c.name,
        phone: c.phone,
        email: c.email,
        company: c.company,
        notes: c.notes,
        date: c.createdAt,
      });
    });

    quotations.forEach((q) => {
      const key = normalizeKey(q.phone, q.email, q.customerName);
      const entry = upsert(key, {
        name: q.customerName,
        phone: q.phone,
        email: q.email,
        date: q.createdAt,
      });
      entry.quotations.push(q);
      if (q.serviceRequired && !entry.services.includes(q.serviceRequired)) {
        entry.services.push(q.serviceRequired);
      }
    });

    enquiries.forEach((enq) => {
      const key = normalizeKey(enq.phone, enq.email, enq.name);
      const entry = upsert(key, {
        name: enq.name,
        phone: enq.phone,
        email: enq.email,
        date: enq.createdAt,
      });
      entry.enquiries.push(enq);
      if (enq.subject && !entry.services.includes(enq.subject)) {
        entry.services.push(enq.subject);
      }
    });

    return Array.from(map.values()).sort(
      (a, b) => new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime()
    );
  }, [clients, quotations, enquiries]);

  const filteredClients = useMemo(() => {
    const q = clientSearch.trim().toLowerCase();
    return aggregatedClients.filter((client) => {
      if (clientFilter === 'quotes' && client.quotations.length === 0) return false;
      if (clientFilter === 'enquiries' && client.enquiries.length === 0) return false;
      if (clientFilter === 'manual' && !client.manualId) return false;
      if (!q) return true;
      return (
        client.name.toLowerCase().includes(q) ||
        client.phone.toLowerCase().includes(q) ||
        (client.email || '').toLowerCase().includes(q) ||
        (client.company || '').toLowerCase().includes(q) ||
        client.services.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [aggregatedClients, clientSearch, clientFilter]);

  const activeLogoSrc = config.logoUrl?.trim() || '/assets/koobooni-logo.png';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const expectedPin = config.adminPin?.trim() || 'admin123';
    if (pin === expectedPin) {
      setIsAuthenticated(true);
      sessionStorage.setItem('koobooni_admin_auth', 'true');
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('koobooni_admin_auth');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#EAF8FE] via-[#F4FBFF] to-[#FFFFFF] px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 border border-[#CBEBFB] shadow-xl shadow-[#0098D1]/10 space-y-6"
        >
          <div className="text-center space-y-2">
            <img
              src={activeLogoSrc}
              alt={config.name || 'Studio'}
              className="h-12 w-auto object-contain mx-auto mb-2"
            />
            <h1 className="text-2xl font-bold text-[#18202C] font-heading">{config.name || 'Studio'} Admin Portal</h1>
            <p className="text-sm text-[#4F5D73]">
              Enter your administrator PIN to manage quotations, clients, and website settings.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#18202C] mb-1.5">Administrator PIN</label>
              <input
                type="password"
                required
                placeholder="Enter administrator PIN"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] focus:ring-2 focus:ring-[#0098D1] focus:border-transparent outline-none text-sm"
              />
              {pinError && (
                <p className="text-xs text-red-600 mt-1.5">
                  Incorrect administrator PIN. Please try again.
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-[#0098D1] hover:bg-[#007DAB] text-white py-3.5 rounded-xl font-semibold text-sm shadow-md transition-colors"
            >
              Access Dashboard
            </button>
          </form>

          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="text-xs font-semibold text-[#4F5D73] hover:text-[#0098D1]"
            >
              &larr; Return to Website Home
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const navItems = [
    { id: 'overview', label: 'Overview', icon: Printer },
    { id: 'quotations', label: 'Quotations', count: quotations.length, icon: FileText },
    { id: 'enquiries', label: 'Enquiries', count: enquiries.length, icon: MessageSquare },
    { id: 'clients', label: 'Clients', count: aggregatedClients.length, icon: Users },
    { id: 'images', label: 'Page Images', count: 2 + services.length, icon: ImageIcon },
    { id: 'portfolio', label: 'Portfolio', count: portfolio.length, icon: Briefcase },
    { id: 'blog', label: 'Blog & Guides', count: blogPosts.length, icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
  ] as const;

  const activeNavLabel = navItems.find((item) => item.id === activeTab)?.label ?? 'Overview';

  const selectTab = (tabId: typeof activeTab) => {
    setActiveTab(tabId);
    setMobileSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F4FBFF] flex">
      {/* Mobile Sidebar Backdrop */}
      {mobileSidebarOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 bg-[#18202C]/40 backdrop-blur-[1px] z-40 lg:hidden"
        />
      )}

      {/* Left Admin Side Menu */}
      <aside
        aria-label="Admin sidebar navigation"
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#CBEBFB] flex flex-col justify-between transition-transform duration-200 ease-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 shrink-0 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col flex-1 min-h-0">
          {/* Sidebar Brand Header */}
          <div className="h-16 px-5 border-b border-[#CBEBFB] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={activeLogoSrc}
                alt={config.name || 'Koobooni'}
                className="h-7 w-auto object-contain shrink-0"
              />
              <span className="text-[11px] font-semibold text-[#64748B] truncate border-l border-[#CBEBFB] pl-2.5">
                Admin Studio
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              aria-label="Close admin menu"
              className="lg:hidden p-1.5 rounded-lg text-[#4F5D73] hover:bg-[#EAF8FE] hover:text-[#18202C]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Side Menu Navigation Links */}
          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-2">
            {navItems.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectTab(tab.id)}
                  className={`relative w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                    active
                      ? 'text-white'
                      : 'text-[#4F5D73] bg-white shadow-[-3px_2px_10px_-3px_rgba(0,152,209,0.2),inset_3px_0_0_rgba(0,152,209,0.45)] hover:text-[#18202C] hover:bg-[#F4FBFF] hover:shadow-[-4px_3px_14px_-2px_rgba(0,152,209,0.32),inset_4px_0_0_#0098D1]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="admin-active-tab"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      className="absolute inset-0 bg-[#0098D1] rounded-xl shadow-[-4px_4px_16px_-2px_rgba(0,152,209,0.45)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-3 min-w-0">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{tab.label}</span>
                  </span>
                  {'count' in tab && (
                    <span
                      className={`relative z-10 text-xs font-mono tabular-nums ${
                        active ? 'text-sky-100' : 'text-[#64748B]'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Actions */}
        <div className="p-3 border-t border-[#CBEBFB] space-y-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              navigate('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-[#18202C] hover:bg-[#EAF8FE] hover:text-[#0098D1] transition-colors whitespace-nowrap"
          >
            <ExternalLink className="w-4 h-4 shrink-0 text-[#0098D1]" />
            <span>View Live Website</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-[#4F5D73] hover:bg-red-50 hover:text-red-600 transition-colors whitespace-nowrap"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Contextual Header */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#CBEBFB] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden p-2 -ml-2 rounded-lg text-[#18202C] hover:bg-[#EAF8FE] min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-[#64748B] font-medium hidden sm:inline">{config.name || 'Studio'} Administration</span>
              <span className="text-[#CBD5E1] hidden sm:inline">/</span>
              <h1 className="font-bold text-[#18202C] font-heading truncate">{activeNavLabel}</h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                navigate('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#EAF8FE] hover:bg-[#CBEBFB] text-[#0098D1] px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Live Website</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="bg-[#0098D1] hover:bg-[#007DAB] text-white px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* Inline Feedback Banner */}
        {toast && (
          <div className="px-4 sm:px-6 lg:px-8 pt-6">
            <div
              className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                toast.type === 'success'
                  ? 'bg-[#EAF8FE] border-[#0098D1]/30 text-[#18202C]'
                  : 'bg-red-50 border-red-200 text-red-700'
              }`}
            >
              {toast.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-[#0098D1] shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              )}
              <span>{toast.message}</span>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 px-4 sm:px-6 lg:px-8 py-8 pb-20 max-w-6xl w-full">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white p-6 rounded-2xl border border-[#CBEBFB] space-y-1.5">
                <span className="text-xs font-semibold text-[#64748B]">Total Quotations</span>
                <div className="text-3xl font-extrabold text-[#18202C] font-heading tabular-nums">{quotations.length}</div>
                <p className="text-xs text-[#0098D1] font-medium">Customer requests received</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#CBEBFB] space-y-1.5">
                <span className="text-xs font-semibold text-[#64748B]">Pending Review</span>
                <div className="text-3xl font-extrabold text-[#0098D1] font-heading tabular-nums">
                  {quotations.filter((q) => q.status === 'NEW' || q.status === 'UNDER_REVIEW').length}
                </div>
                <p className="text-xs text-[#4F5D73] font-medium">Awaiting pricing & review</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#CBEBFB] space-y-1.5">
                <span className="text-xs font-semibold text-[#64748B]">In Production</span>
                <div className="text-3xl font-extrabold text-[#18202C] font-heading tabular-nums">
                  {quotations.filter((q) => q.status === 'IN_PRODUCTION').length}
                </div>
                <p className="text-xs text-[#0098D1] font-medium">Active printing orders</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#CBEBFB] space-y-1.5">
                <span className="text-xs font-semibold text-[#64748B]">General Enquiries</span>
                <div className="text-3xl font-extrabold text-[#18202C] font-heading tabular-nums">{enquiries.length}</div>
                <p className="text-xs text-[#4F5D73] font-medium">Customer contact messages</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#CBEBFB] p-7 space-y-5">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-[#18202C] font-heading">Recent Quotation Requests</h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('quotations')}
                  className="text-xs font-semibold text-[#0098D1] hover:underline"
                >
                  View All Quotations &rarr;
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F4FBFF] text-[#64748B] text-xs font-semibold border-b border-[#CBEBFB]">
                    <tr>
                      <th className="py-3 px-4">Reference</th>
                      <th className="py-3 px-4">Customer</th>
                      <th className="py-3 px-4">Service</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9]">
                    {quotations.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-10 px-4 text-center text-sm text-[#64748B]">
                          No quotation requests yet. New requests submitted on the website will appear here.
                        </td>
                      </tr>
                    ) : (
                      quotations.slice(0, 5).map((q) => (
                        <tr key={q.id} className="hover:bg-[#F4FBFF]">
                          <td className="py-3 px-4 font-mono font-semibold text-[#0098D1] tabular-nums">{q.reference}</td>
                          <td className="py-3 px-4 font-medium text-[#18202C]">{q.customerName}</td>
                          <td className="py-3 px-4 text-[#4F5D73]">{q.serviceRequired}</td>
                          <td className="py-3 px-4 text-xs font-semibold text-[#18202C]">{q.status.replace(/_/g, ' ')}</td>
                          <td className="py-3 px-4 text-[#64748B] text-xs tabular-nums">
                            {new Date(q.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'quotations' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#18202C] font-heading">Quotation Management</h2>
              <p className="text-sm text-[#4F5D73]">Review requirements, update status, and assign quoted pricing.</p>
            </div>

            <div className="bg-white rounded-2xl border border-[#CBEBFB] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F4FBFF] text-[#64748B] text-xs font-semibold border-b border-[#CBEBFB]">
                    <tr>
                      <th className="py-4 px-6">Reference & Date</th>
                      <th className="py-4 px-6">Customer & Phone</th>
                      <th className="py-4 px-6">Service & Requirements</th>
                      <th className="py-4 px-6">Attachment</th>
                      <th className="py-4 px-6">Status & Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9]">
                    {quotations.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-12 px-6 text-center text-sm text-[#64748B]">
                          No quotation requests received yet.
                        </td>
                      </tr>
                    ) : (
                      quotations.map((q) => (
                        <tr key={q.id} className="hover:bg-[#F4FBFF] align-top">
                          <td className="py-4 px-6 space-y-1">
                            <span className="font-mono font-bold text-[#0098D1] text-sm tabular-nums">{q.reference}</span>
                            <span className="block text-xs text-[#64748B] tabular-nums">
                              {new Date(q.createdAt).toLocaleDateString()}
                            </span>
                          </td>
                          <td className="py-4 px-6 space-y-1">
                            <span className="font-semibold text-[#18202C] block">{q.customerName}</span>
                            <a href={`tel:${q.phone}`} className="text-xs text-[#0098D1] hover:underline block tabular-nums">
                              {q.phone}
                            </a>
                            {q.email && <span className="text-xs text-[#64748B] block">{q.email}</span>}
                          </td>
                          <td className="py-4 px-6 space-y-1">
                            <span className="font-semibold text-[#18202C] block">
                              {q.serviceRequired} · {q.quantity}
                            </span>
                            <p className="text-xs text-[#4F5D73] max-w-xs">{q.description}</p>
                          </td>
                          <td className="py-4 px-6">
                            {q.fileName ? (
                              <div className="space-y-0.5">
                                <span className="text-xs font-semibold text-[#0098D1] block truncate max-w-[150px]">
                                  {q.fileName}
                                </span>
                                <span className="text-[11px] text-[#64748B] tabular-nums">{q.fileSize}</span>
                              </div>
                            ) : (
                              <span className="text-xs text-[#94A3B8]">None</span>
                            )}
                          </td>
                          <td className="py-4 px-6 space-y-2">
                            <div className="flex items-center gap-2">
                              <select
                                value={q.status}
                                onChange={(e) => {
                                  updateQuotationStatus(q.id, e.target.value as QuotationStatus);
                                  showNotice('success', `Status updated for ${q.reference}.`);
                                }}
                                className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-[#CBD5E1] bg-white focus:ring-2 focus:ring-[#0098D1] outline-none"
                              >
                                <option value="NEW">NEW</option>
                                <option value="UNDER_REVIEW">UNDER REVIEW</option>
                                <option value="QUOTED">QUOTED</option>
                                <option value="APPROVED">APPROVED</option>
                                <option value="IN_PRODUCTION">IN PRODUCTION</option>
                                <option value="READY_FOR_COLLECTION">READY FOR COLLECTION</option>
                                <option value="COMPLETED">COMPLETED</option>
                                <option value="CANCELLED">CANCELLED</option>
                              </select>
                              <button
                                type="button"
                                onClick={() => {
                                  deleteQuotation(q.id);
                                  showNotice('success', `Deleted quotation ${q.reference}.`);
                                }}
                                aria-label={`Delete quotation ${q.reference}`}
                                className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors shrink-0"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <input
                              type="text"
                              placeholder="Enter quoted price"
                              defaultValue={q.estimatedPrice || ''}
                              onBlur={(e) => updateQuotationStatus(q.id, q.status, e.target.value)}
                              className="w-full text-xs px-3 py-1.5 rounded-lg border border-[#CBD5E1] outline-none focus:border-[#0098D1] tabular-nums"
                            />
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'enquiries' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#18202C] font-heading">General Enquiries</h2>
              <p className="text-sm text-[#4F5D73]">Customer inquiries submitted through the contact form.</p>
            </div>

            <div className="bg-white rounded-2xl border border-[#CBEBFB] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F4FBFF] text-[#64748B] text-xs font-semibold border-b border-[#CBEBFB]">
                    <tr>
                      <th className="py-4 px-6">Date</th>
                      <th className="py-4 px-6">Sender</th>
                      <th className="py-4 px-6">Subject & Message</th>
                      <th className="py-4 px-6">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9]">
                    {enquiries.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="py-12 px-6 text-center text-sm text-[#64748B]">
                          No enquiries received yet.
                        </td>
                      </tr>
                    ) : (
                      enquiries.map((enq) => (
                        <tr key={enq.id} className="hover:bg-[#F4FBFF] align-top">
                          <td className="py-4 px-6 text-xs text-[#64748B] tabular-nums">
                            {new Date(enq.createdAt).toLocaleDateString()}
                          </td>
                          <td className="py-4 px-6 space-y-1">
                            <span className="font-semibold text-[#18202C] block">{enq.name}</span>
                            <a href={`tel:${enq.phone}`} className="text-xs text-[#0098D1] hover:underline block tabular-nums">
                              {enq.phone}
                            </a>
                            {enq.email && <span className="text-xs text-[#64748B] block">{enq.email}</span>}
                          </td>
                          <td className="py-4 px-6 space-y-1">
                            <span className="font-semibold text-[#18202C] block">{enq.subject}</span>
                            <p className="text-xs text-[#4F5D73]">{enq.message}</p>
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <select
                                value={enq.status}
                                onChange={(e) => {
                                  updateEnquiryStatus(enq.id, e.target.value as any);
                                  showNotice('success', 'Enquiry status updated.');
                                }}
                                className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-[#CBD5E1] bg-white"
                              >
                                <option value="NEW">NEW</option>
                                <option value="RESPONDED">RESPONDED</option>
                                <option value="ARCHIVED">ARCHIVED</option>
                              </select>
                              <button
                                type="button"
                                onClick={() => {
                                  deleteEnquiry(enq.id);
                                  showNotice('success', 'Enquiry deleted.');
                                }}
                                aria-label={`Delete enquiry from ${enq.name}`}
                                className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors shrink-0"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'clients' && (
          <div className="space-y-6">
            <div className="flex flex-wrap justify-between items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold text-[#18202C] font-heading">Clients Directory</h2>
                <p className="text-sm text-[#4F5D73]">
                  All customers from quotation requests, contact enquiries, and saved studio clients ({aggregatedClients.length}).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowClientModal((prev) => !prev)}
                className="bg-[#0098D1] hover:bg-[#007DAB] text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>Add Client</span>
              </button>
            </div>

            {showClientModal && (
              <div className="bg-white p-6 rounded-2xl border border-[#CBEBFB] space-y-4">
                <h3 className="font-bold text-[#18202C] font-heading text-lg">Add Studio Client</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Client Full Name *"
                    value={newClient.name}
                    onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                    className="px-4 py-2.5 rounded-xl border border-[#CBD5E1] text-sm"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number *"
                    value={newClient.phone}
                    onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
                    className="px-4 py-2.5 rounded-xl border border-[#CBD5E1] text-sm tabular-nums"
                  />
                  <input
                    type="email"
                    placeholder="Email Address (Optional)"
                    value={newClient.email}
                    onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
                    className="px-4 py-2.5 rounded-xl border border-[#CBD5E1] text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Company / Organization (Optional)"
                    value={newClient.company}
                    onChange={(e) => setNewClient({ ...newClient, company: e.target.value })}
                    className="px-4 py-2.5 rounded-xl border border-[#CBD5E1] text-sm"
                  />
                  <textarea
                    placeholder="Notes (e.g. preferred paper stock, shirt sizes)"
                    rows={2}
                    value={newClient.notes}
                    onChange={(e) => setNewClient({ ...newClient, notes: e.target.value })}
                    className="px-4 py-2.5 rounded-xl border border-[#CBD5E1] text-sm sm:col-span-2"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (!newClient.name.trim() || !newClient.phone.trim()) {
                        showNotice('error', 'Please provide both client name and phone number.');
                        return;
                      }
                      addClient({
                        name: newClient.name.trim(),
                        phone: newClient.phone.trim(),
                        email: newClient.email.trim() || undefined,
                        company: newClient.company.trim() || undefined,
                        notes: newClient.notes.trim() || undefined,
                      });
                      setNewClient({ name: '', phone: '', email: '', company: '', notes: '' });
                      setShowClientModal(false);
                      showNotice('success', 'Client added to directory.');
                    }}
                    className="bg-[#0098D1] hover:bg-[#007DAB] text-white px-6 py-2.5 rounded-xl font-semibold text-xs transition-colors"
                  >
                    Save Client
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowClientModal(false)}
                    className="bg-[#EAF8FE] text-[#4F5D73] px-6 py-2.5 rounded-xl font-semibold text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Search & Segment Filter */}
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={clientSearch}
                  onChange={(e) => setClientSearch(e.target.value)}
                  placeholder="Search by name, phone, email, or service..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#CBEBFB] bg-white text-sm focus:ring-2 focus:ring-[#0098D1] outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'quotes', label: 'Quotations' },
                  { id: 'enquiries', label: 'Enquiries' },
                  { id: 'manual', label: 'Saved Walk-ins' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setClientFilter(tab.id as typeof clientFilter)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                      clientFilter === tab.id
                        ? 'bg-[#0098D1] text-white'
                        : 'bg-white border border-[#CBEBFB] text-[#4F5D73] hover:text-[#18202C] hover:bg-[#EAF8FE]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#CBEBFB] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F4FBFF] text-[#64748B] text-xs font-semibold border-b border-[#CBEBFB]">
                    <tr>
                      <th className="py-4 px-6">Client</th>
                      <th className="py-4 px-6">Contact Details</th>
                      <th className="py-4 px-6">Requests & Services</th>
                      <th className="py-4 px-6">Last Activity</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9]">
                    {filteredClients.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-10 px-6 text-center text-sm text-[#64748B]">
                          No clients match your search or filter.
                        </td>
                      </tr>
                    ) : (
                      filteredClients.map((client) => {
                        const isExpanded = expandedClientKey === client.key;
                        const cleanWa = client.phone.replace(/\D/g, '').replace(/^0/, '254');
                        return (
                          <React.Fragment key={client.key}>
                            <tr className="hover:bg-[#F4FBFF] align-top">
                              <td className="py-4 px-6 space-y-0.5">
                                <span className="font-bold text-[#18202C] block">{client.name}</span>
                                {client.company && (
                                  <span className="text-xs text-[#4F5D73] block">{client.company}</span>
                                )}
                                <span className="text-[11px] font-medium text-[#64748B] block">
                                  {client.quotations.length} quote{client.quotations.length === 1 ? '' : 's'} ·{' '}
                                  {client.enquiries.length} enquir{client.enquiries.length === 1 ? 'y' : 'ies'}
                                </span>
                              </td>
                              <td className="py-4 px-6 space-y-1">
                                <a
                                  href={`tel:${client.phone}`}
                                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0098D1] hover:underline tabular-nums"
                                >
                                  <Phone className="w-3.5 h-3.5" />
                                  <span>{client.phone}</span>
                                </a>
                                {client.email && (
                                  <a
                                    href={`mailto:${client.email}`}
                                    className="flex items-center gap-1.5 text-xs text-[#4F5D73] hover:text-[#0098D1]"
                                  >
                                    <Mail className="w-3.5 h-3.5" />
                                    <span>{client.email}</span>
                                  </a>
                                )}
                              </td>
                              <td className="py-4 px-6 space-y-1">
                                {client.services.length > 0 ? (
                                  <p className="text-xs font-medium text-[#18202C] max-w-xs">
                                    {client.services.join(', ')}
                                  </p>
                                ) : (
                                  <span className="text-xs text-[#64748B]">Walk-in / Saved Contact</span>
                                )}
                                {client.notes && (
                                  <p className="text-xs text-[#64748B] max-w-xs line-clamp-1">{client.notes}</p>
                                )}
                              </td>
                              <td className="py-4 px-6 text-xs text-[#64748B] tabular-nums whitespace-nowrap">
                                {new Date(client.lastActivity).toLocaleDateString()}
                              </td>
                              <td className="py-4 px-6 text-right whitespace-nowrap">
                                <div className="inline-flex items-center gap-2">
                                  {cleanWa.length >= 9 && (
                                    <a
                                      href={`https://wa.me/${cleanWa}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="px-2.5 py-1.5 rounded-lg bg-[#EAF8FE] hover:bg-[#CBEBFB] text-[#0098D1] text-xs font-semibold transition-colors"
                                    >
                                      WhatsApp
                                    </a>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => setExpandedClientKey(isExpanded ? null : client.key)}
                                    className="px-2.5 py-1.5 rounded-lg border border-[#CBEBFB] bg-white hover:bg-[#F4FBFF] text-[#18202C] text-xs font-semibold inline-flex items-center gap-1"
                                  >
                                    <span>History</span>
                                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                                  </button>
                                  {client.manualId && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        deleteClient(client.manualId!);
                                        showNotice('success', `Removed ${client.name} from saved clients.`);
                                      }}
                                      aria-label={`Delete ${client.name}`}
                                      className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                            {isExpanded && (
                              <tr className="bg-[#F4FBFF]/70">
                                <td colSpan={5} className="px-6 py-4 space-y-3">
                                  {client.notes && (
                                    <p className="text-xs text-[#4F5D73]">
                                      <strong className="text-[#18202C]">Notes:</strong> {client.notes}
                                    </p>
                                  )}
                                  {client.quotations.length > 0 && (
                                    <div className="space-y-1.5">
                                      <h4 className="text-xs font-bold text-[#18202C]">Quotation History</h4>
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                        {client.quotations.map((q) => (
                                          <div key={q.id} className="bg-white p-3 rounded-xl border border-[#CBEBFB] text-xs space-y-1">
                                            <div className="flex items-center justify-between gap-2">
                                              <span className="font-mono font-bold text-[#0098D1] tabular-nums">{q.reference}</span>
                                              <span className="font-semibold text-[#18202C]">{q.status.replace(/_/g, ' ')}</span>
                                            </div>
                                            <p className="font-medium text-[#18202C]">
                                              {q.serviceRequired} · {q.quantity}
                                              {q.estimatedPrice ? ` · ${q.estimatedPrice}` : ''}
                                            </p>
                                            <p className="text-[#4F5D73] line-clamp-2">{q.description}</p>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                  {client.enquiries.length > 0 && (
                                    <div className="space-y-1.5">
                                      <h4 className="text-xs font-bold text-[#18202C]">Enquiry History</h4>
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                        {client.enquiries.map((enq) => (
                                          <div key={enq.id} className="bg-white p-3 rounded-xl border border-[#CBEBFB] text-xs space-y-1">
                                            <div className="flex items-center justify-between gap-2">
                                              <span className="font-semibold text-[#18202C]">{enq.subject}</span>
                                              <span className="text-[#0098D1] font-semibold">{enq.status}</span>
                                            </div>
                                            <p className="text-[#4F5D73]">{enq.message}</p>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'images' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-[#18202C] font-heading">Page &amp; Section Images</h2>
              <p className="text-sm text-[#4F5D73]">
                Upload a new image or paste a URL to update hero banners, service cards, portfolio thumbnails, and blog covers live across every page.
              </p>
            </div>

            {/* 1. Main Page Hero & Story Banners */}
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-[#18202C] font-heading">Page Hero &amp; Story Sections</h3>
                <p className="text-xs text-[#4F5D73]">Primary visual banners shown on the Home and About Us pages.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    draftKey: 'page:hero',
                    title: 'Home Page — Hero Studio Banner',
                    pageBadge: 'Home Page',
                    description: 'Displayed on the right-hand hero canvas when visitors arrive on the homepage.',
                    currentUrl: config.heroImageUrl?.trim() || HERO_STUDIO_IMAGE,
                    defaultUrl: HERO_STUDIO_IMAGE,
                    onSave: (url: string) => updateConfig({ ...config, heroImageUrl: url }),
                  },
                  {
                    draftKey: 'page:about',
                    title: 'About Page — Our Story Studio Photo',
                    pageBadge: 'About Us Page',
                    description: 'Displayed beside "Our Story & Mission" on the About Us page.',
                    currentUrl: config.aboutImageUrl?.trim() || HERO_STUDIO_IMAGE,
                    defaultUrl: HERO_STUDIO_IMAGE,
                    onSave: (url: string) => updateConfig({ ...config, aboutImageUrl: url }),
                  },
                ].map((section) => {
                  const draftVal = imageUrlDrafts[section.draftKey] ?? section.currentUrl;
                  return (
                    <div key={section.draftKey} className="bg-white rounded-2xl border border-[#CBEBFB] overflow-hidden flex flex-col justify-between">
                      <div className="aspect-[16/9] bg-[#EAF8FE] relative">
                        <SafeImage
                          src={section.currentUrl}
                          alt={section.title}
                          fallbackLabel={section.title}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/95 text-[#0098D1] text-[11px] font-bold shadow-xs">
                          {section.pageBadge}
                        </span>
                      </div>

                      <div className="p-5 space-y-3.5">
                        <div>
                          <h4 className="font-bold text-[#18202C] font-heading text-base">{section.title}</h4>
                          <p className="text-xs text-[#4F5D73] mt-0.5">{section.description}</p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <label className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0098D1] hover:bg-[#007DAB] text-white text-xs font-semibold transition-colors">
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload Image</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="sr-only"
                              onChange={(e) => {
                                readAndOptimizeImage(e.target.files?.[0], (dataUrl) => {
                                  section.onSave(dataUrl);
                                  setImageUrlDrafts((prev) => ({ ...prev, [section.draftKey]: dataUrl }));
                                  showNotice('success', `Updated ${section.title}.`);
                                });
                                e.target.value = '';
                              }}
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() => {
                              section.onSave(section.defaultUrl);
                              setImageUrlDrafts((prev) => ({ ...prev, [section.draftKey]: section.defaultUrl }));
                              showNotice('success', `Reset ${section.title} to default.`);
                            }}
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#CBEBFB] bg-white hover:bg-[#EAF8FE] text-[#4F5D73] text-xs font-semibold transition-colors"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Reset</span>
                          </button>
                        </div>

                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={draftVal}
                            onChange={(e) => setImageUrlDrafts((prev) => ({ ...prev, [section.draftKey]: e.target.value }))}
                            placeholder="Paste image URL or path..."
                            className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-[#CBD5E1] text-xs font-mono text-[#18202C]"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const nextUrl = draftVal.trim();
                              if (!nextUrl) {
                                showNotice('error', 'Please enter a valid image URL or upload an image.');
                                return;
                              }
                              section.onSave(nextUrl);
                              showNotice('success', `Updated ${section.title}.`);
                            }}
                            className="px-3.5 py-2 rounded-lg bg-[#EAF8FE] hover:bg-[#CBEBFB] text-[#0098D1] text-xs font-semibold transition-colors shrink-0"
                          >
                            Apply
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. Service Sections Images */}
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-[#18202C] font-heading">Service Sections &amp; Detail Pages</h3>
                <p className="text-xs text-[#4F5D73]">
                  Updates Home Capabilities Menu thumbnails, Home hover preview, Services directory cards, and each Service Detail hero image.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {services.map((service) => {
                  const draftKey = `service:${service.id}`;
                  const draftVal = imageUrlDrafts[draftKey] ?? service.image;
                  const defaultImg = initialServices.find((s) => s.id === service.id)?.image || HERO_STUDIO_IMAGE;
                  return (
                    <div key={service.id} className="bg-white rounded-2xl border border-[#CBEBFB] overflow-hidden flex flex-col justify-between">
                      <div className="aspect-[16/10] bg-[#EAF8FE] relative">
                        <SafeImage
                          src={service.image}
                          alt={service.title}
                          fallbackLabel={service.title}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-white/95 text-[#0098D1] text-[11px] font-bold shadow-xs">
                          Service Page
                        </span>
                      </div>

                      <div className="p-4 space-y-3">
                        <h4 className="font-bold text-[#18202C] font-heading text-sm line-clamp-1">{service.title}</h4>

                        <div className="flex flex-wrap items-center gap-2">
                          <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0098D1] hover:bg-[#007DAB] text-white text-xs font-semibold transition-colors">
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="sr-only"
                              onChange={(e) => {
                                readAndOptimizeImage(e.target.files?.[0], (dataUrl) => {
                                  updateServiceImage(service.id, dataUrl);
                                  setImageUrlDrafts((prev) => ({ ...prev, [draftKey]: dataUrl }));
                                  showNotice('success', `Updated image for ${service.title}.`);
                                });
                                e.target.value = '';
                              }}
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() => {
                              updateServiceImage(service.id, defaultImg);
                              setImageUrlDrafts((prev) => ({ ...prev, [draftKey]: defaultImg }));
                              showNotice('success', `Reset image for ${service.title}.`);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#CBEBFB] bg-white hover:bg-[#EAF8FE] text-[#4F5D73] text-xs font-semibold transition-colors"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Reset</span>
                          </button>
                        </div>

                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            value={draftVal}
                            onChange={(e) => setImageUrlDrafts((prev) => ({ ...prev, [draftKey]: e.target.value }))}
                            placeholder="Image URL..."
                            className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-[#CBD5E1] text-xs font-mono text-[#18202C]"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const nextUrl = draftVal.trim();
                              if (!nextUrl) {
                                showNotice('error', 'Please enter a valid image URL.');
                                return;
                              }
                              updateServiceImage(service.id, nextUrl);
                              showNotice('success', `Updated image for ${service.title}.`);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-[#EAF8FE] hover:bg-[#CBEBFB] text-[#0098D1] text-xs font-semibold transition-colors shrink-0"
                          >
                            Apply
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. Portfolio Gallery Images */}
            {portfolio.length > 0 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-[#18202C] font-heading">Portfolio Gallery Images</h3>
                  <p className="text-xs text-[#4F5D73]">Swap images for showcase items displayed on the Portfolio page.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {portfolio.map((item) => {
                    const draftKey = `portfolio:${item.id}`;
                    const draftVal = imageUrlDrafts[draftKey] ?? item.image;
                    const defaultImg = initialPortfolio.find((p) => p.id === item.id)?.image;
                    return (
                      <div key={item.id} className="bg-white rounded-2xl border border-[#CBEBFB] overflow-hidden flex flex-col justify-between">
                        <div className="aspect-[16/10] bg-[#EAF8FE] relative">
                          <SafeImage src={item.image} alt={item.title} fallbackLabel={item.title} className="w-full h-full object-cover" />
                          <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-white/95 text-[#0098D1] text-[11px] font-bold shadow-xs">
                            Portfolio Page
                          </span>
                        </div>
                        <div className="p-4 space-y-3">
                          <h4 className="font-bold text-[#18202C] font-heading text-sm line-clamp-1">{item.title}</h4>
                          <div className="flex flex-wrap items-center gap-2">
                            <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0098D1] hover:bg-[#007DAB] text-white text-xs font-semibold transition-colors">
                              <Upload className="w-3.5 h-3.5" />
                              <span>Upload</span>
                              <input
                                type="file"
                                accept="image/*"
                                className="sr-only"
                                onChange={(e) => {
                                  readAndOptimizeImage(e.target.files?.[0], (dataUrl) => {
                                    updatePortfolioItem(item.id, { image: dataUrl });
                                    setImageUrlDrafts((prev) => ({ ...prev, [draftKey]: dataUrl }));
                                    showNotice('success', `Updated image for ${item.title}.`);
                                  });
                                  e.target.value = '';
                                }}
                              />
                            </label>
                            {defaultImg && (
                              <button
                                type="button"
                                onClick={() => {
                                  updatePortfolioItem(item.id, { image: defaultImg });
                                  setImageUrlDrafts((prev) => ({ ...prev, [draftKey]: defaultImg }));
                                  showNotice('success', `Reset image for ${item.title}.`);
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#CBEBFB] bg-white hover:bg-[#EAF8FE] text-[#4F5D73] text-xs font-semibold transition-colors"
                              >
                                <RotateCcw className="w-3 h-3" />
                                <span>Reset</span>
                              </button>
                            )}
                          </div>
                          <div className="flex gap-1.5">
                            <input
                              type="text"
                              value={draftVal}
                              onChange={(e) => setImageUrlDrafts((prev) => ({ ...prev, [draftKey]: e.target.value }))}
                              placeholder="Image URL..."
                              className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-[#CBD5E1] text-xs font-mono text-[#18202C]"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const nextUrl = draftVal.trim();
                                if (!nextUrl) {
                                  showNotice('error', 'Please enter a valid image URL.');
                                  return;
                                }
                                updatePortfolioItem(item.id, { image: nextUrl });
                                showNotice('success', `Updated image for ${item.title}.`);
                              }}
                              className="px-3 py-1.5 rounded-lg bg-[#EAF8FE] hover:bg-[#CBEBFB] text-[#0098D1] text-xs font-semibold transition-colors shrink-0"
                            >
                              Apply
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. Blog Article Images */}
            {blogPosts.length > 0 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-[#18202C] font-heading">Blog &amp; Resource Cover Images</h3>
                  <p className="text-xs text-[#4F5D73]">Replace cover photos displayed on the Blog directory and article pages.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {blogPosts.map((post) => {
                    const draftKey = `blog:${post.id}`;
                    const draftVal = imageUrlDrafts[draftKey] ?? post.image;
                    const defaultImg = initialBlogPosts.find((b) => b.id === post.id)?.image;
                    return (
                      <div key={post.id} className="bg-white rounded-2xl border border-[#CBEBFB] overflow-hidden flex flex-col justify-between">
                        <div className="aspect-[16/10] bg-[#EAF8FE] relative">
                          <SafeImage src={post.image} alt={post.title} fallbackLabel={post.title} className="w-full h-full object-cover" />
                          <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-white/95 text-[#0098D1] text-[11px] font-bold shadow-xs">
                            Blog Page
                          </span>
                        </div>
                        <div className="p-4 space-y-3">
                          <h4 className="font-bold text-[#18202C] font-heading text-sm line-clamp-1">{post.title}</h4>
                          <div className="flex flex-wrap items-center gap-2">
                            <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0098D1] hover:bg-[#007DAB] text-white text-xs font-semibold transition-colors">
                              <Upload className="w-3.5 h-3.5" />
                              <span>Upload</span>
                              <input
                                type="file"
                                accept="image/*"
                                className="sr-only"
                                onChange={(e) => {
                                  readAndOptimizeImage(e.target.files?.[0], (dataUrl) => {
                                    updateBlogPost(post.id, { image: dataUrl });
                                    setImageUrlDrafts((prev) => ({ ...prev, [draftKey]: dataUrl }));
                                    showNotice('success', `Updated cover image for "${post.title}".`);
                                  });
                                  e.target.value = '';
                                }}
                              />
                            </label>
                            {defaultImg && (
                              <button
                                type="button"
                                onClick={() => {
                                  updateBlogPost(post.id, { image: defaultImg });
                                  setImageUrlDrafts((prev) => ({ ...prev, [draftKey]: defaultImg }));
                                  showNotice('success', `Reset cover image for "${post.title}".`);
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#CBEBFB] bg-white hover:bg-[#EAF8FE] text-[#4F5D73] text-xs font-semibold transition-colors"
                              >
                                <RotateCcw className="w-3 h-3" />
                                <span>Reset</span>
                              </button>
                            )}
                          </div>
                          <div className="flex gap-1.5">
                            <input
                              type="text"
                              value={draftVal}
                              onChange={(e) => setImageUrlDrafts((prev) => ({ ...prev, [draftKey]: e.target.value }))}
                              placeholder="Image URL..."
                              className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-[#CBD5E1] text-xs font-mono text-[#18202C]"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const nextUrl = draftVal.trim();
                                if (!nextUrl) {
                                  showNotice('error', 'Please enter a valid image URL.');
                                  return;
                                }
                                updateBlogPost(post.id, { image: nextUrl });
                                showNotice('success', `Updated cover image for "${post.title}".`);
                              }}
                              className="px-3 py-1.5 rounded-lg bg-[#EAF8FE] hover:bg-[#CBEBFB] text-[#0098D1] text-xs font-semibold transition-colors shrink-0"
                            >
                              Apply
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div className="space-y-6">
            <div className="flex flex-wrap justify-between items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold text-[#18202C] font-heading">Portfolio Management</h2>
                <p className="text-sm text-[#4F5D73]">Manage completed projects shown in the gallery.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowPortfolioModal(true)}
                className="bg-[#0098D1] hover:bg-[#007DAB] text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>Add Portfolio Item</span>
              </button>
            </div>

            {showPortfolioModal && (
              <div className="bg-white p-6 rounded-2xl border border-[#CBEBFB] space-y-4">
                <h3 className="font-bold text-[#18202C] font-heading text-lg">Add New Portfolio Project</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Project Title"
                    value={newPortfolio.title}
                    onChange={(e) => setNewPortfolio({ ...newPortfolio, title: e.target.value })}
                    className="px-4 py-2.5 rounded-xl border border-[#CBD5E1] text-sm"
                  />
                  <select
                    value={newPortfolio.category}
                    onChange={(e) => setNewPortfolio({ ...newPortfolio, category: e.target.value as any })}
                    className="px-4 py-2.5 rounded-xl border border-[#CBD5E1] text-sm bg-white"
                  >
                    <option value="business-cards">Business Cards</option>
                    <option value="programmes">Programmes</option>
                    <option value="graphic-design">Graphic Design</option>
                    <option value="t-shirts">T-Shirts</option>
                    <option value="sublimation">Sublimation</option>
                  </select>
                  <div className="sm:col-span-2 flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      placeholder="Image URL or upload image"
                      value={newPortfolio.image}
                      onChange={(e) => setNewPortfolio({ ...newPortfolio, image: e.target.value })}
                      className="flex-1 px-4 py-2.5 rounded-xl border border-[#CBD5E1] text-sm"
                    />
                    <label className="cursor-pointer inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#EAF8FE] hover:bg-[#CBEBFB] text-[#0098D1] text-xs font-semibold transition-colors shrink-0">
                      <Upload className="w-4 h-4" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          readAndOptimizeImage(e.target.files?.[0], (dataUrl) => {
                            setNewPortfolio((prev) => ({ ...prev, image: dataUrl }));
                            showNotice('success', 'Project photo attached.');
                          });
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>
                  <textarea
                    placeholder="Short Description"
                    rows={2}
                    value={newPortfolio.description}
                    onChange={(e) => setNewPortfolio({ ...newPortfolio, description: e.target.value })}
                    className="px-4 py-2.5 rounded-xl border border-[#CBD5E1] text-sm sm:col-span-2"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (!newPortfolio.title.trim()) {
                        showNotice('error', 'Please provide a project title.');
                        return;
                      }
                      addPortfolioItem(newPortfolio);
                      setNewPortfolio({
                        title: '',
                        category: 'business-cards',
                        image: '',
                        description: '',
                        date: getCurrentMonthYear(),
                      });
                      setShowPortfolioModal(false);
                      showNotice('success', 'Portfolio item added.');
                    }}
                    className="bg-[#0098D1] text-white px-6 py-2.5 rounded-xl font-semibold text-xs"
                  >
                    Save Project
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPortfolioModal(false)}
                    className="bg-[#EAF8FE] text-[#4F5D73] px-6 py-2.5 rounded-xl font-semibold text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {portfolio.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl overflow-hidden border border-[#CBEBFB] flex flex-col justify-between">
                  <div className="aspect-[16/10] bg-[#EAF8FE]">
                    <SafeImage src={item.image} alt={item.title} fallbackLabel={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4 space-y-1.5">
                    <span className="text-xs font-semibold text-[#0098D1] capitalize">{item.category.replace('-', ' ')}</span>
                    <h3 className="font-bold text-[#18202C] font-heading text-sm">{item.title}</h3>
                    <p className="text-xs text-[#4F5D73] line-clamp-2">{item.description}</p>
                  </div>
                  <div className="p-4 pt-0 flex gap-2">
                    <label className="flex-1 cursor-pointer py-2 bg-[#EAF8FE] hover:bg-[#CBEBFB] text-[#0098D1] rounded-lg font-semibold text-xs transition-colors inline-flex items-center justify-center gap-1.5">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Change Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          readAndOptimizeImage(e.target.files?.[0], (dataUrl) => {
                            updatePortfolioItem(item.id, { image: dataUrl });
                            showNotice('success', `Updated image for ${item.title}.`);
                          });
                          e.target.value = '';
                        }}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        deletePortfolioItem(item.id);
                        showNotice('success', 'Portfolio item removed.');
                      }}
                      aria-label={`Delete ${item.title}`}
                      className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg font-semibold text-xs transition-colors inline-flex items-center justify-center"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'blog' && (
          <div className="space-y-6">
            <div className="flex flex-wrap justify-between items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold text-[#18202C] font-heading">Blog & Resource Centre</h2>
                <p className="text-sm text-[#4F5D73]">Publish guides and articles for local SEO and customer help.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowBlogModal(true)}
                className="bg-[#0098D1] hover:bg-[#007DAB] text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>Create Article</span>
              </button>
            </div>

            {showBlogModal && (
              <div className="bg-white p-6 rounded-2xl border border-[#CBEBFB] space-y-4">
                <h3 className="font-bold text-[#18202C] font-heading text-lg">Create New Article</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Article Title"
                    value={newBlog.title}
                    onChange={(e) =>
                      setNewBlog({
                        ...newBlog,
                        title: e.target.value,
                        slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                      })
                    }
                    className="px-4 py-2.5 rounded-xl border border-[#CBD5E1] text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Category (e.g. Printing Guide)"
                    value={newBlog.category}
                    onChange={(e) => setNewBlog({ ...newBlog, category: e.target.value })}
                    className="px-4 py-2.5 rounded-xl border border-[#CBD5E1] text-sm"
                  />
                  <div className="sm:col-span-2 flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      placeholder="Image URL or upload cover photo"
                      value={newBlog.image}
                      onChange={(e) => setNewBlog({ ...newBlog, image: e.target.value })}
                      className="flex-1 px-4 py-2.5 rounded-xl border border-[#CBD5E1] text-sm"
                    />
                    <label className="cursor-pointer inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#EAF8FE] hover:bg-[#CBEBFB] text-[#0098D1] text-xs font-semibold transition-colors shrink-0">
                      <Upload className="w-4 h-4" />
                      <span>Upload Cover</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          readAndOptimizeImage(e.target.files?.[0], (dataUrl) => {
                            setNewBlog((prev) => ({ ...prev, image: dataUrl }));
                            showNotice('success', 'Article cover image attached.');
                          });
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>
                  <textarea
                    placeholder="Short Excerpt"
                    rows={2}
                    value={newBlog.excerpt}
                    onChange={(e) => setNewBlog({ ...newBlog, excerpt: e.target.value })}
                    className="px-4 py-2.5 rounded-xl border border-[#CBD5E1] text-sm sm:col-span-2"
                  />
                  <textarea
                    placeholder="Full Article Content"
                    rows={5}
                    value={newBlog.content}
                    onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
                    className="px-4 py-2.5 rounded-xl border border-[#CBD5E1] text-sm sm:col-span-2"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (!newBlog.title.trim() || !newBlog.content.trim()) {
                        showNotice('error', 'Please enter an article title and content.');
                        return;
                      }
                      addBlogPost(newBlog);
                      setNewBlog({
                        title: '',
                        slug: '',
                        excerpt: '',
                        content: '',
                        author: `${config.name || 'Studio'} Team`,
                        category: 'Printing Guide',
                        image: '',
                        readTime: '4 min read',
                        date: getCurrentMonthYear(),
                      });
                      setShowBlogModal(false);
                      showNotice('success', 'Article published.');
                    }}
                    className="bg-[#0098D1] text-white px-6 py-2.5 rounded-xl font-semibold text-xs"
                  >
                    Publish Article
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowBlogModal(false)}
                    className="bg-[#EAF8FE] text-[#4F5D73] px-6 py-2.5 rounded-xl font-semibold text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-2xl overflow-hidden border border-[#CBEBFB] flex flex-col justify-between">
                  <div className="aspect-[16/10] bg-[#EAF8FE]">
                    <SafeImage src={post.image} alt={post.title} fallbackLabel={post.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4 space-y-1.5">
                    <span className="text-xs font-semibold text-[#0098D1]">{post.category}</span>
                    <h3 className="font-bold text-[#18202C] font-heading text-sm">{post.title}</h3>
                    <p className="text-xs text-[#4F5D73] line-clamp-2">{post.excerpt}</p>
                  </div>
                  <div className="p-4 pt-0 flex gap-2">
                    <label className="flex-1 cursor-pointer py-2 bg-[#EAF8FE] hover:bg-[#CBEBFB] text-[#0098D1] rounded-lg font-semibold text-xs transition-colors inline-flex items-center justify-center gap-1.5">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Change Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          readAndOptimizeImage(e.target.files?.[0], (dataUrl) => {
                            updateBlogPost(post.id, { image: dataUrl });
                            showNotice('success', `Updated cover image for "${post.title}".`);
                          });
                          e.target.value = '';
                        }}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        deleteBlogPost(post.id);
                        showNotice('success', 'Article deleted.');
                      }}
                      aria-label={`Delete ${post.title}`}
                      className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg font-semibold text-xs transition-colors inline-flex items-center justify-center"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6 max-w-2xl">
            <div>
              <h2 className="text-2xl font-bold text-[#18202C] font-heading">Business Configuration</h2>
              <p className="text-sm text-[#4F5D73]">
                Update your platform logo, browser favicon, social OG image, contact details, location, and working hours.
              </p>
            </div>

            {/* Brand Assets: Logo, Favicon & Social OG Image */}
            <div className="bg-white rounded-2xl border border-[#CBEBFB] p-6 sm:p-7 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-[#18202C] font-heading">Brand Logo, Favicon &amp; Social OG Image</h3>
                <p className="text-xs text-[#4F5D73] mt-0.5">
                  Upload a PNG, SVG, JPG, or ICO image (up to 2 MB) or paste an image URL, then click Save Business Settings.
                </p>
              </div>

              {/* Platform Logo Setting */}
              <div className="p-4 rounded-xl bg-[#F4FBFF] border border-[#CBEBFB] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-sm font-semibold text-[#18202C] block">Platform Logo</span>
                    <span className="text-xs text-[#4F5D73]">Shown in header, slide-out menu, footer, and admin studio.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0098D1] hover:bg-[#007DAB] text-white text-xs font-semibold transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Logo</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          handleBrandImageUpload('logoUrl', e.target.files?.[0]);
                          e.target.value = '';
                        }}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setSettingsForm((prev) => ({ ...prev, logoUrl: '/assets/koobooni-logo.png' }));
                        showNotice('success', 'Logo reset to default. Save settings to apply.');
                      }}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#CBEBFB] bg-white hover:bg-[#EAF8FE] text-[#4F5D73] text-xs font-semibold transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-[#CBEBFB] p-4 flex items-center justify-center min-h-[76px]">
                  <img
                    src={settingsForm.logoUrl?.trim() || '/assets/koobooni-logo.png'}
                    alt="Logo preview"
                    className="max-h-14 w-auto object-contain"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4F5D73] mb-1">Logo Image URL or Data URI</label>
                  <input
                    type="text"
                    value={settingsForm.logoUrl || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, logoUrl: e.target.value })}
                    placeholder="/assets/koobooni-logo.png or https://..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-mono text-[#18202C]"
                  />
                </div>
              </div>

              {/* Favicon Setting */}
              <div className="p-4 rounded-xl bg-[#F4FBFF] border border-[#CBEBFB] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-sm font-semibold text-[#18202C] block">Browser Favicon</span>
                    <span className="text-xs text-[#4F5D73]">Icon displayed in browser tabs and bookmarks.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0098D1] hover:bg-[#007DAB] text-white text-xs font-semibold transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Favicon</span>
                      <input
                        type="file"
                        accept="image/*,.ico"
                        className="sr-only"
                        onChange={(e) => {
                          handleBrandImageUpload('faviconUrl', e.target.files?.[0]);
                          e.target.value = '';
                        }}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setSettingsForm((prev) => ({ ...prev, faviconUrl: '/assets/koobooni-logo.png' }));
                        showNotice('success', 'Favicon reset to default. Save settings to apply.');
                      }}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#CBEBFB] bg-white hover:bg-[#EAF8FE] text-[#4F5D73] text-xs font-semibold transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-[#CBEBFB] p-1.5 flex items-center justify-center shrink-0">
                    <img
                      src={settingsForm.faviconUrl?.trim() || '/assets/koobooni-logo.png'}
                      alt="Favicon preview"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="inline-flex items-center gap-2 bg-white border border-[#CBEBFB] rounded-t-lg px-3 py-1.5 text-xs font-medium text-[#18202C] shadow-2xs">
                    <img
                      src={settingsForm.faviconUrl?.trim() || '/assets/koobooni-logo.png'}
                      alt=""
                      className="w-4 h-4 object-contain shrink-0"
                    />
                    <span className="truncate max-w-[160px]">{settingsForm.name || 'Koobooni'} | Print Studio</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4F5D73] mb-1">Favicon Image URL or Data URI</label>
                  <input
                    type="text"
                    value={settingsForm.faviconUrl || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, faviconUrl: e.target.value })}
                    placeholder="/assets/koobooni-logo.png or https://..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-mono text-[#18202C]"
                  />
                </div>
              </div>

              {/* OpenGraph Social Share Image Setting */}
              <div className="p-4 rounded-xl bg-[#F4FBFF] border border-[#CBEBFB] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-sm font-semibold text-[#18202C] block">Social Share Image (OG Image)</span>
                    <span className="text-xs text-[#4F5D73]">
                      Preview image shown when links are shared on WhatsApp, Facebook, X, or LinkedIn. Defaults to your logo link.
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0098D1] hover:bg-[#007DAB] text-white text-xs font-semibold transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload OG Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          handleBrandImageUpload('ogImageUrl', e.target.files?.[0]);
                          e.target.value = '';
                        }}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        const currentLogo = settingsForm.logoUrl?.trim() || '/assets/koobooni-logo.png';
                        setSettingsForm((prev) => ({ ...prev, ogImageUrl: currentLogo }));
                        showNotice('success', 'OG image synced to current logo link. Save settings to apply.');
                      }}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#CBEBFB] bg-white hover:bg-[#EAF8FE] text-[#0098D1] text-xs font-semibold transition-colors"
                    >
                      <span>Use Logo</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSettingsForm((prev) => ({ ...prev, ogImageUrl: '/assets/koobooni-logo.png' }));
                        showNotice('success', 'OG image reset to default logo link. Save settings to apply.');
                      }}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#CBEBFB] bg-white hover:bg-[#EAF8FE] text-[#4F5D73] text-xs font-semibold transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-[#CBEBFB] p-4 flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-28 h-16 rounded-lg bg-[#F4FBFF] border border-[#CBEBFB] p-2 flex items-center justify-center shrink-0 overflow-hidden">
                    <img
                      src={settingsForm.ogImageUrl?.trim() || settingsForm.logoUrl?.trim() || '/assets/koobooni-logo.png'}
                      alt="Social OG image preview"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 space-y-0.5 text-center sm:text-left">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-[#0098D1] block">
                      Social Link Card Preview
                    </span>
                    <span className="text-sm font-bold text-[#18202C] block truncate">
                      {settingsForm.name || 'Koobooni'} | Printing &amp; Creative Studio Nairobi
                    </span>
                    <span className="text-xs text-[#4F5D73] line-clamp-1">
                      {settingsForm.tagline || 'Your Ideas. Our Printing Expertise.'}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4F5D73] mb-1">OG Image URL or Data URI</label>
                  <input
                    type="text"
                    value={settingsForm.ogImageUrl || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, ogImageUrl: e.target.value })}
                    placeholder="/assets/koobooni-logo.png or https://..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-mono text-[#18202C]"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#CBEBFB] p-7 space-y-5">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-[#18202C] mb-1">Business Name</label>
                  <input
                    type="text"
                    value={settingsForm.name}
                    onChange={(e) => setSettingsForm({ ...settingsForm, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#18202C] mb-1">Tagline</label>
                  <input
                    type="text"
                    value={settingsForm.tagline}
                    onChange={(e) => setSettingsForm({ ...settingsForm, tagline: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#18202C] mb-1">Telephone Number</label>
                    <input
                      type="text"
                      value={settingsForm.phone}
                      onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#18202C] mb-1">WhatsApp Number</label>
                    <input
                      type="text"
                      value={settingsForm.whatsapp}
                      onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#18202C] mb-1">Business Email</label>
                  <input
                    type="email"
                    value={settingsForm.email}
                    onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#18202C] mb-1">Physical Location & Shop</label>
                    <input
                      type="text"
                      value={settingsForm.location}
                      onChange={(e) => setSettingsForm({ ...settingsForm, location: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#18202C] mb-1">Street</label>
                    <input
                      type="text"
                      value={settingsForm.street}
                      onChange={(e) => setSettingsForm({ ...settingsForm, street: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#18202C] mb-1">Landmark</label>
                    <input
                      type="text"
                      value={settingsForm.landmark}
                      onChange={(e) => setSettingsForm({ ...settingsForm, landmark: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#18202C] mb-1">City</label>
                    <input
                      type="text"
                      value={settingsForm.city}
                      onChange={(e) => setSettingsForm({ ...settingsForm, city: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#18202C] mb-1">Working Hours</label>
                    <input
                      type="text"
                      value={settingsForm.hours}
                      onChange={(e) => setSettingsForm({ ...settingsForm, hours: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#18202C] mb-1">Admin Access PIN</label>
                    <input
                      type="password"
                      value={settingsForm.adminPin || ''}
                      onChange={(e) => setSettingsForm({ ...settingsForm, adminPin: e.target.value })}
                      placeholder="Leave blank to keep current PIN"
                      className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] text-sm"
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  updateConfig(settingsForm);
                  showNotice('success', 'Business settings, logo, and favicon saved.');
                }}
                className="bg-[#0098D1] hover:bg-[#007DAB] text-white px-7 py-3.5 rounded-xl font-semibold text-sm transition-colors"
              >
                Save Business Settings
              </button>
            </div>
          </div>
        )}
      </div>
      </div>
    </div>
  );
};
