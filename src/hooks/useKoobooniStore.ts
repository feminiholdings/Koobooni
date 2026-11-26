import { useState, useEffect } from 'react';
import {
  ServiceItem,
  PortfolioItem,
  BlogPost,
  BusinessConfig,
  QuotationRequest,
  Enquiry,
  QuotationStatus,
  ClientRecord,
} from '../types';
import { 
  HERO_STUDIO_IMAGE,
  PHOTOCOPY_IMAGE,
  LAMINATION_IMAGE,
  initialBusinessConfig, 
  initialServices, 
  initialPortfolio, 
  initialBlogPosts, 
  initialQuotations, 
  initialEnquiries 
} from '../data/mockData';

const LEGACY_HERO_IMAGE = '/src/assets/images/hero_print_studio_1795670273080.jpg';
const LEGACY_BINDING_IMAGE = '/src/assets/images/service_binding_books_1795670273623.jpg';
const migrateHeroImage = (url?: string) => (url === LEGACY_HERO_IMAGE ? HERO_STUDIO_IMAGE : url);

export function useKoobooniStore() {
  const [config, setConfig] = useState<BusinessConfig>(() => {
    const saved = localStorage.getItem('koobooni_config');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Partial<BusinessConfig>;
        return {
          ...initialBusinessConfig,
          ...parsed,
          heroImageUrl: migrateHeroImage(parsed.heroImageUrl) || HERO_STUDIO_IMAGE,
          aboutImageUrl: migrateHeroImage(parsed.aboutImageUrl) || HERO_STUDIO_IMAGE,
        };
      } catch {
        return initialBusinessConfig;
      }
    }
    return initialBusinessConfig;
  });

  const [services, setServices] = useState<ServiceItem[]>(() => {
    const saved = localStorage.getItem('koobooni_services');
    if (saved) {
      try {
        const parsed: ServiceItem[] = JSON.parse(saved);
        if (parsed.some((s) => s.slug === 'no-cut')) {
          return initialServices;
        }
        return parsed.map((s) => ({
          ...s,
          image:
            s.slug === 'photocopy-scanning' && s.image === LEGACY_BINDING_IMAGE
              ? PHOTOCOPY_IMAGE
              : s.slug === 'lamination-binding' && s.image === LEGACY_BINDING_IMAGE
              ? LAMINATION_IMAGE
              : migrateHeroImage(s.image) || HERO_STUDIO_IMAGE,
        }));
      } catch {
        return initialServices;
      }
    }
    return initialServices;
  });

  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(() => {
    const saved = localStorage.getItem('koobooni_portfolio');
    if (saved) {
      try {
        const parsed: PortfolioItem[] = JSON.parse(saved);
        return parsed.map((p) => ({
          ...p,
          image: migrateHeroImage(p.image) || HERO_STUDIO_IMAGE,
        }));
      } catch {
        return initialPortfolio;
      }
    }
    return initialPortfolio;
  });

  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('koobooni_blog');
    if (saved) {
      try {
        const parsed: BlogPost[] = JSON.parse(saved);
        if (parsed.some((b) => b.content.includes('No-Cut') || b.excerpt.includes('no-cut'))) {
          return initialBlogPosts;
        }
        return parsed.map((b) => ({
          ...b,
          image: migrateHeroImage(b.image) || HERO_STUDIO_IMAGE,
        }));
      } catch {
        return initialBlogPosts;
      }
    }
    return initialBlogPosts;
  });

  const [quotations, setQuotations] = useState<QuotationRequest[]>(() => {
    const saved = localStorage.getItem('koobooni_quotations');
    if (saved) {
      try {
        const parsed: QuotationRequest[] = JSON.parse(saved);
        return parsed.filter((q) => !['q1', 'q2', 'q3'].includes(q.id));
      } catch {
        return initialQuotations;
      }
    }
    return initialQuotations;
  });

  const [enquiries, setEnquiries] = useState<Enquiry[]>(() => {
    const saved = localStorage.getItem('koobooni_enquiries');
    if (saved) {
      try {
        const parsed: Enquiry[] = JSON.parse(saved);
        return parsed.filter((e) => !['e1', 'e2'].includes(e.id));
      } catch {
        return initialEnquiries;
      }
    }
    return initialEnquiries;
  });

  const [clients, setClients] = useState<ClientRecord[]>(() => {
    const saved = localStorage.getItem('koobooni_clients');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [];
  });

  const safeSave = (key: string, value: unknown) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors cleanly
    }
  };

  useEffect(() => {
    safeSave('koobooni_config', config);
  }, [config]);

  useEffect(() => {
    safeSave('koobooni_services', services);
  }, [services]);

  useEffect(() => {
    safeSave('koobooni_portfolio', portfolio);
  }, [portfolio]);

  useEffect(() => {
    safeSave('koobooni_blog', blogPosts);
  }, [blogPosts]);

  useEffect(() => {
    safeSave('koobooni_quotations', quotations);
  }, [quotations]);

  useEffect(() => {
    safeSave('koobooni_enquiries', enquiries);
  }, [enquiries]);

  useEffect(() => {
    safeSave('koobooni_clients', clients);
  }, [clients]);

  // Actions
  const addQuotation = (data: Omit<QuotationRequest, 'id' | 'reference' | 'createdAt' | 'status'>) => {
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    const newQuote: QuotationRequest = {
      ...data,
      id: 'q_' + Date.now(),
      reference: `KBN-${randomNum}`,
      status: 'NEW',
      createdAt: new Date().toISOString()
    };
    setQuotations(prev => [newQuote, ...prev]);
    return newQuote;
  };

  const updateQuotationStatus = (id: string, status: QuotationStatus, estimatedPrice?: string, adminNotes?: string) => {
    setQuotations(prev => prev.map(q => {
      if (q.id === id) {
        return {
          ...q,
          status,
          ...(estimatedPrice !== undefined ? { estimatedPrice } : {}),
          ...(adminNotes !== undefined ? { adminNotes } : {})
        };
      }
      return q;
    }));
  };

  const addEnquiry = (data: Omit<Enquiry, 'id' | 'createdAt' | 'status'>) => {
    const newEnquiry: Enquiry = {
      ...data,
      id: 'e_' + Date.now(),
      status: 'NEW',
      createdAt: new Date().toISOString()
    };
    setEnquiries(prev => [newEnquiry, ...prev]);
    return newEnquiry;
  };

  const updateEnquiryStatus = (id: string, status: 'NEW' | 'RESPONDED' | 'ARCHIVED') => {
    setEnquiries(prev => prev.map(e => e.id === id ? { ...e, status } : e));
  };

  const updateServiceImage = (id: string, image: string) => {
    setServices(prev => prev.map(s => (s.id === id ? { ...s, image } : s)));
  };

  const addPortfolioItem = (item: Omit<PortfolioItem, 'id'>) => {
    const newItem: PortfolioItem = {
      ...item,
      id: 'p_' + Date.now()
    };
    setPortfolio(prev => [newItem, ...prev]);
  };

  const updatePortfolioItem = (id: string, patch: Partial<PortfolioItem>) => {
    setPortfolio(prev => prev.map(p => (p.id === id ? { ...p, ...patch } : p)));
  };

  const deletePortfolioItem = (id: string) => {
    setPortfolio(prev => prev.filter(p => p.id !== id));
  };

  const addBlogPost = (post: Omit<BlogPost, 'id'>) => {
    const newPost: BlogPost = {
      ...post,
      id: 'b_' + Date.now()
    };
    setBlogPosts(prev => [newPost, ...prev]);
  };

  const updateBlogPost = (id: string, patch: Partial<BlogPost>) => {
    setBlogPosts(prev => prev.map(b => (b.id === id ? { ...b, ...patch } : b)));
  };

  const deleteBlogPost = (id: string) => {
    setBlogPosts(prev => prev.filter(b => b.id !== id));
  };

  const deleteQuotation = (id: string) => {
    setQuotations((prev) => prev.filter((q) => q.id !== id));
  };

  const deleteEnquiry = (id: string) => {
    setEnquiries((prev) => prev.filter((e) => e.id !== id));
  };

  const updateConfig = (newConfig: BusinessConfig) => {
    setConfig(newConfig);
  };

  const addClient = (client: Omit<ClientRecord, 'id' | 'createdAt'>) => {
    const newClient: ClientRecord = {
      ...client,
      id: 'c_' + Date.now(),
      createdAt: new Date().toISOString(),
    };
    setClients((prev) => [newClient, ...prev]);
    return newClient;
  };

  const deleteClient = (id: string) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
  };

  return {
    config,
    services,
    portfolio,
    blogPosts,
    quotations,
    enquiries,
    clients,
    addQuotation,
    updateQuotationStatus,
    deleteQuotation,
    addEnquiry,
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
  };
}
