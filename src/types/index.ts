export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  image: string;
  features: string[];
  benefits: string[];
  faqs: { question: string; answer: string }[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'business-cards' | 'programmes' | 'graphic-design' | 't-shirts' | 'sublimation' | 'other';
  image: string;
  description: string;
  date: string;
}

export type QuotationStatus = 
  | 'NEW' 
  | 'UNDER_REVIEW' 
  | 'QUOTED' 
  | 'APPROVED' 
  | 'IN_PRODUCTION' 
  | 'READY_FOR_COLLECTION' 
  | 'COMPLETED' 
  | 'CANCELLED';

export interface QuotationRequest {
  id: string;
  reference: string;
  customerName: string;
  phone: string;
  email?: string;
  serviceRequired: string;
  quantity: string;
  description: string;
  preferredDate?: string;
  status: QuotationStatus;
  estimatedPrice?: string;
  adminNotes?: string;
  createdAt: string;
  fileName?: string;
  fileSize?: string;
}

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  subject: string;
  message: string;
  status: 'NEW' | 'RESPONDED' | 'ARCHIVED';
  createdAt: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

export interface ClientRecord {
  id: string;
  name: string;
  phone: string;
  email?: string;
  company?: string;
  notes?: string;
  createdAt: string;
}

export interface BusinessConfig {
  name: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  location: string;
  building: string;
  street: string;
  landmark: string;
  city: string;
  hours: string;
  logoUrl?: string;
  faviconUrl?: string;
  ogImageUrl?: string;
  heroImageUrl?: string;
  aboutImageUrl?: string;
  adminPin?: string;
}
