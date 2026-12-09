export type ArchitectureDiagramType =
  | 'train-fullstack'
  | 'hotel-api'
  | 'event-jdbc'
  | 'breast-cancer-ml';

export interface ProjectEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  summary: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface FeaturedProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  shortDescription: string;
  detailedOverview: string;
  techStack: string[];
  keyFeatures: string[];
  githubUrl: string;
  secondaryGithubUrl?: {
    label: string;
    url: string;
  };
  liveDemoUrl?: string;
  apiDocsUrl?: string;
  posterImage: string;
  posterAlt: string;
  achievement?: string;
  architectureType: ArchitectureDiagramType;
  architectureSummary: string[];
  packageStructure: string[];
  endpoints?: ProjectEndpoint[];
  metrics?: ProjectMetric[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location?: string;
  duration: string;
  badgeLabel?: string;
  highlights: string[];
  miniProjects?: {
    title: string;
    category: string;
    detail: string;
  }[];
  repoUrl?: string;
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  grade?: string;
  note?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  detail: string;
  highlight?: boolean;
}

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}
