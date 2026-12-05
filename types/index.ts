export interface NavigationItem {
  name: string;
  href: string;
}

export interface QuickFact {
  title: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  github?: string;
  live?: string;
}