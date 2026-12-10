import { Experience } from "@/types";

// Experience Data
export const experience: Experience[] = [
  {
    id: "gane-internship",
    kind: "work",
    role: "Software Developer Intern",
    organization: "Gane · Red Colombiana de Servicios S.A.",
    team: "Innovation Team",
    period: "Aug 2026 — Present",
    location: "Santiago de Cali, Colombia",
    summary:
      "Professional internship building and modernizing internal systems end to end: Python services, Angular front ends and database migrations that reach production.",
    highlights: [
      "Refactored the internal platform that reconciles utility bills for leased points of sale: PDF data extraction, validation against declared totals and automated Excel reports, backed by a characterization test harness.",
      "Migrated the data layer of the company's random-number generation system for lottery draws from Oracle to PostgreSQL and added persistent, versioned draw certificates with PDF output and audit logging. Released to production in December 2026.",
      "Working on the migration and redesign of the requisitions module from a legacy portal to the company's new platform, starting with its entity-relationship model.",
      "Wrote the RFC, test plan and production rollout documentation for each change, following the company's change-management process.",
    ],
    technologies: ["Python", "FastAPI", "Angular", "PrimeNG", "PostgreSQL", "Oracle", "Docker", "WebSockets"],
    current: true,
  },
  {
    id: "univalle",
    kind: "education",
    role: "B.Sc. Systems Engineering",
    organization: "Universidad del Valle",
    period: "In progress",
    location: "Santiago de Cali, Colombia",
    summary:
      "Coursework and team projects in software architecture, algorithms, artificial intelligence and computer vision.",
    highlights: [
      "Undergraduate thesis: AI-Triage, a voice-based medical triage system for the Colombian clinical context.",
      "Built team projects ranging from 3D web experiences to mobile apps for industry partners.",
    ],
    technologies: ["Python", "Machine Learning", "React", "Next.js", "TypeScript"],
  },
];
