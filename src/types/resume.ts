export type TemplateId = 'classic' | 'modern' | 'minimal' | 'tech' | 'executive';

export type PaperSize = 'a4' | 'letter';

export type FontScale = 'sm' | 'md' | 'lg';

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  github: string;
  summary: string;
  photoUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  details: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  link: string;
  techStack: string;
  description: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

export interface ResumeData {
  personal: PersonalInfo;
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  certifications: CertificationItem[];
  interests: string[];
}

export interface ResumeSettings {
  template: TemplateId;
  accentColor: string;
  paperSize: PaperSize;
  fontScale: FontScale;
}

export interface TemplateOption {
  id: TemplateId;
  name: string;
  tagline: string;
}

export interface AccentColorOption {
  name: string;
  value: string;
}
