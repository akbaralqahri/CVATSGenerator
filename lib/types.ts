// ---------------------------------------------------------------------------
// Core data model for the CV / Resume.
// Everything the user enters lives in `ResumeData`; presentation options live
// in `Settings`. Both are persisted to localStorage by the store.
// ---------------------------------------------------------------------------

export interface ContactInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  portfolio: string;
  github: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  gpa: string;
  details: string; // one bullet per line (optional)
}

export interface ExperienceItem {
  id: string;
  position: string;
  company: string;
  location: string;
  period: string;
  responsibilities: string; // one bullet per line
}

export interface ProjectItem {
  id: string;
  title: string;
  tech: string;
  year: string;
  link: string;
  description: string; // one bullet per line
}

export interface SkillGroup {
  id: string;
  category: string; // e.g. "Languages" (optional)
  details: string; // e.g. "Python, SQL, React"
}

export interface SimpleItem {
  id: string;
  value: string;
}

export interface ResumeData {
  contact: ContactInfo;
  summary: string;
  education: EducationItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  achievements: SimpleItem[];
  skills: SkillGroup[];
  certifications: SimpleItem[];
  languages: SimpleItem[];
}

export type TemplateId = "classic" | "modern" | "compact";

export interface TemplateMeta {
  id: TemplateId;
  name: string;
  description: string;
  atsSafe: boolean;
}

export interface AccentOption {
  name: string;
  value: string;
}

export type Lang = "id" | "en";

export interface Settings {
  template: TemplateId;
  accent: string; // hex color
  fontScale: number; // multiplier, 0.9 - 1.15
  lang: Lang;
  theme: "light" | "dark";
}

// Shape used for JSON export/import (versioned for forward-compat).
export interface ResumeExport {
  version: number;
  exportedAt: string;
  resume: ResumeData;
  settings: Settings;
}
