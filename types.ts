
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  imageUrl: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  image: string;
  description: string;
  client: string;
  highlights: string[];
}

export interface Stat {
  label: string;
  value: string;
}

export type PageView = 'home' | 'about' | 'services' | 'projects' | 'contact' | 'careers' | 'life' | 'account' | 'project-detail' | 'quote' | 'admin' | 'hackaton';

export interface NavItem {
  label: string;
  view: PageView;
}

export interface ContactFormData {
  id?: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date?: string;
  status?: 'new' | 'read' | 'archived';
}

export interface QuoteFormData {
  id?: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  serviceType: string;
  budgetRange: string;
  timeline: string;
  description: string;
  date?: string;
  status?: 'pending' | 'analyzed' | 'responded';
  aiAnalysis?: {
    complexity: string;
    technicalDiagnosis: string;
    keyFocusPoints: string[];
  };
}

export interface Career {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
}
