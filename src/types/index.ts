export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  icon?: string;
  image?: string;
}

export interface Initiative {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  objectives: string[];
  impact: string;
  beneficiaries: string;
  image: string;
  gallery?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  image?: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  image: string;
  category: string;
}
