// ============================================
// TypeScript Interfaces for Portfolio Data
// ============================================

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  email: string;
  github: string;
  linkedin: string;
  twitter?: string;
  resumeUrl?: string;
  avatarUrl?: string;
  location?: string;
}

export type SkillCategory =
  | "Backend & APIs"
  | "Applied AI"
  | "AI Tooling & Validation"
  | "Databases & Caching"
  | "Languages"
  | "Testing & Delivery";

export interface Project {
  id: string;
  title: string;
  summary: string;
  description: string;
  techStack: string[];
  imageUrl?: string;
  imageSize?: { width: number; height: number };
  liveUrl?: string;
  repoUrl?: string;
  impact?: string;
  decisions?: { title: string; detail: string }[];
  example?: { caption: string; columns: string[]; rows: string[][] };
  featured: boolean;
  order: number;
}

export interface Experience {
  id: string;
  company: string;
  companyUrl?: string;
  role: string;
  startDate: string;
  endDate?: string;
  location?: string;
  achievements: string[];
  technologies?: string[];
}

export interface Skill {
  name: string;
  category: SkillCategory;
  proficiency?: number; // 1–5
  iconUrl?: string;
}
