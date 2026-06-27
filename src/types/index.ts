// Central type definitions for site content.
// Keeping these in one place means new sections / CMS-driven content
// later on only need to satisfy these shapes.

export interface NavLink {
  label: string;
  to: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "linkedin" | "instagram" | "mail" | "phone";
}

export interface ContactInfo {
  office: string;
  email: string;
  phone: string;
  social: SocialLink[];
}

export interface StatItem {
  id: string;
  value: number;
  suffix?: string;
  label: string;
}

export interface ValueCard {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide icon name
}

export interface ProgrammeTrack {
  id: string;
  grades: string;
  title: string;
  description: string;
  focusAreas: string[];
  topics?: string[];
  duration?: string;
  footnote?: string;
}

export interface Workshop {
  id: string;
  number: string;
  title: string;
  theme: string;
  topics?: string[];
  takeaways: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
}
