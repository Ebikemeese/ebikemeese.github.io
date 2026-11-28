// src/constants/index.d.ts
export interface NavLink {
  id: string;
  title: string;
}

export interface Service {
  title: string;
  icon: string;
}

export interface Technology {
  name: string;
  icon: string;
}

export interface Experience {
  title: string;
  company?: string;
  location?: string;
  icon: string;
  iconBg: string;
  date: string;
  points: string[];
}

export interface TeachingGalleryItem {
  id: string;
  image: string;
  title: string;
  caption: string;
  tag: string;
}

export type AwardCategory =
  | "Academic Excellence"
  | "Research & Innovation"
  | "Leadership & Service"
  | "Scholarships & Grants";

export interface AwardMediaItem {
  image: string;
  label: string;
  alt: string;
}

export interface AwardLink {
  label: string;
  url: string;
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: AwardCategory;
  highlightBadge?: string;
  description: string;
  media: AwardMediaItem[];
  links?: AwardLink[];
}

export interface EducationCompetency {
  title: string;
  detail: string;
}

export interface EducationInfo {
  degree: string;
  honours: string;
  cgpa: string;
  eqfLevel: string;
  institution: string;
  location: string;
  period: string;
  milestone: string;
  competencies: EducationCompetency[];
  hobbies: string[];
}

export interface ResearchHighlight {
  title: string;
  period: string;
  summary: string;
  methods: string[];
  recognition: string;
}

export interface Testimonial {
  testimonial: string;
  name: string;
  designation: string;
  company: string;
  image: string;
}

export interface ProjectTag {
  name: string;
  color: string;
}

export interface Project {
  name: string;
  description: string;
  tags: ProjectTag[];
  image: string;
  source_code_link: string;
  catalog: string;
}
