export interface HomeContent {
  hero: HeroSection;
  whatIsCapoeira: WhatWeDo;
  benefits: Benefit[];
  classes: ServicesSection;
  whyAbada: WhyMeridian;
  callToAction: CallToAction;
  testimonial?: Testimonial;
  galleryPreview?: GalleryPreviewItem[];
}

export interface Testimonial {
  quote: string;
  author: string;
  rating: number;
}

export interface GalleryPreviewItem {
  title: string;
  location: string;
  category: string;
}

export interface HeroSection {
  announcement?: string;
  title: string;
  subtitle?: string;
  description: string;
  ctaButtons: CtaButton[];
}

export interface CtaButton {
  text: string;
  route: string;
  type: 'primary' | 'secondary';
}

export interface WhatWeDo {
  title: string;
  description: string;
  highlights: string[];
}

export interface Benefit {
  id: string;
  icon: string;
  title: string;
  description: string;
  order: number;
}

export interface ServicesSection {
  title: string;
  description: string;
  ageGroups: ServiceCard[];
}

export interface ServiceCard {
  name: string;
  description: string;
  icon: string;
}

export interface WhyMeridian {
  title: string;
  subtitle: string;
  description: string;
  stats: Stat[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface CallToAction {
  title: string;
  description: string;
  buttonText: string;
  buttonRoute: string;
  secondaryText?: string;
}

export interface ServicesContent {
  pageTitle: string;
  pageDescription: string;
  services: ServiceDetail[];
}

export interface ServiceDetail {
  id: string;
  title: string;
  description: string;
  features: string[];
  imageUrl: string;
  priceRange: string;
  icon: string;
}

export interface GalleryContent {
  categories: GalleryCategory[];
  items: GalleryItem[];
}

export interface GalleryCategory {
  id: string;
  label: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
  projectYear: number;
  location: string;
}

export interface AboutContent {
  pageTitle: string;
  pageDescription: string;
  story: string;
  values: Value[];
  milestones: Milestone[];
}

export interface Value {
  icon: string;
  title: string;
  description: string;
}

export interface Milestone {
  year: string;
  event: string;
}
