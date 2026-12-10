import { IconType } from "react-icons";

// Types
export interface TerminalCommands {
  [key: string]: string;
}

export interface AboutData {
  title: string;
  bio: string;
  stats: { value: string; label: string }[];
  chatbot: {
    suggestedQuestions: { q: string; a: string }[];
  };
}

export interface Skill {
  name: string;
  category: "language" | "frontend" | "backend" | "tools" | "other";
  icon: IconType;
}

export interface Project {
  id: string;
  title: string;
  company: string;
  date: string;
  description: string;
  /** Screenshot of the project. Confidential projects without one get a generated cover. */
  image?: string;
  /** Accent used by the generated cover */
  accent?: "teal" | "indigo" | "sky" | "pink";
  technologies: string[];
  role: string;
  repoUrl: string;
  liveUrl: string;
  featured: boolean;
  confidential?: boolean;
  status?: "In production" | "In progress";
  caseStudy?: {
    overview: string;
    contributions: string[];
    impact: string;
    location: string;
  };
}

export interface ContactData {
  email: { name: string; user: string; url: string };
  github: { name: string; user: string; url: string };
  linkedin: { name: string; user: string; url: string };
  instagram: { name: string; user: string; url: string };
}

export interface Experience {
  id: string;
  kind: "work" | "education";
  role: string;
  organization: string;
  team?: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  current?: boolean;
}
