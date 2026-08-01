export type ServiceCategory = 'all' | 'plumbing' | 'electrical' | 'commercial';

export interface ServiceItem {
  id: string;
  title: string;
  titleAr: string;
  category: 'plumbing' | 'electrical' | 'commercial';
  description: string;
  descriptionAr: string;
  iconName: string;
  popular?: boolean;
  emergencyAvailable?: boolean;
  estimatedTime?: string;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'bathroom' | 'kitchen' | 'electrical_panel' | 'lighting' | 'pipe_repair' | 'water_heater' | 'commercial' | 'residential';
  categoryLabel: string;
  imageUrl: string;
  description: string;
  location: string;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  commentAr?: string;
  serviceType: string;
  avatarUrl?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  questionAr: string;
  answer: string;
  answerAr: string;
  category: 'general' | 'plumbing' | 'electrical' | 'pricing';
}

export interface ServiceArea {
  name: string;
  nameAr: string;
  avgResponseTime: string;
  description: string;
  popularServices: string[];
}

export interface QuoteFormData {
  name: string;
  phone: string;
  location: string;
  propertyType: 'home' | 'villa' | 'apartment' | 'shop' | 'restaurant' | 'hotel' | 'office' | 'commercial';
  serviceType: string;
  urgency: 'standard' | 'same_day' | 'emergency_247';
  message: string;
}

export interface CostEstimatorState {
  serviceCategory: 'plumbing' | 'electrical' | 'commercial';
  serviceTask: string;
  propertyType: string;
  urgency: 'standard' | 'emergency';
  location: string;
}

export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  location: string;
  serviceRequired: string;
  message: string;
  createdAt: string;
  status: 'new' | 'contacted' | 'completed';
  isEmergency?: boolean;
}

export interface AdminCredentials {
  username: string;
  passwordHash: string; // Plaintext or simple hash stored in local storage
}

