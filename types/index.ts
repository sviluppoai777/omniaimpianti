export type ServiceType = 'fotovoltaico' | 'elettrico' | 'termico' | 'idrico';

export interface Service {
  id: ServiceType;
  name: string;
  description: string;
  icon: string;
  color: string;
  features: string[];
  slug: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email?: string;
  service: ServiceType;
  message?: string;
}

export interface LeadData extends ContactFormData {
  createdAt: Date;
  source: 'website' | 'configurator';
  status: 'new' | 'contacted' | 'qualified' | 'converted';
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  service: ServiceType;
  rating: number;
  text: string;
  image?: string;
  date: Date;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  service: ServiceType[];
  description: string;
  challenge: string;
  solution: string;
  results: {
    metric: string;
    value: string;
  }[];
  images: {
    before: string;
    after: string;
  }[];
  testimonial?: Testimonial;
  completedAt: Date;
}

export interface CounterStat {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}
