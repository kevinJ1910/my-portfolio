import { Skill } from "@/types";
import {
  SiPython, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss, SiHtml5,
  SiCss3, SiNodedotjs, SiDjango, SiPostgresql, SiSupabase, SiGit, SiDocker, SiVercel, SiFigma,
  SiFastapi, SiAngular, SiThreedotjs,
} from "react-icons/si";
import { TbBrandFirebase } from "react-icons/tb";

// Skills Data
export const skills: Skill[] = [
  // Languages
  { name: "Python", category: "language", icon: SiPython },
  { name: "JavaScript", category: "language", icon: SiJavascript },
  { name: "TypeScript", category: "language", icon: SiTypescript },

  // Frontend
  { name: "React", category: "frontend", icon: SiReact },
  { name: "Next.js", category: "frontend", icon: SiNextdotjs },
  { name: "Angular", category: "frontend", icon: SiAngular },
  { name: "Three.js", category: "frontend", icon: SiThreedotjs },
  { name: "Tailwind CSS", category: "frontend", icon: SiTailwindcss },
  { name: "HTML5", category: "frontend", icon: SiHtml5 },
  { name: "CSS3", category: "frontend", icon: SiCss3 },

  // Backend
  { name: "FastAPI", category: "backend", icon: SiFastapi },
  { name: "Node.js", category: "backend", icon: SiNodedotjs },
  { name: "Django", category: "backend", icon: SiDjango },

  // Database
  { name: "PostgreSQL", category: "backend", icon: SiPostgresql },
  { name: "Firebase", category: "backend", icon: TbBrandFirebase },
  { name: "Supabase", category: "backend", icon: SiSupabase },

  // Tools
  { name: "Git", category: "tools", icon: SiGit },
  { name: "Docker", category: "tools", icon: SiDocker },
  { name: "Vercel", category: "tools", icon: SiVercel },
  { name: "Figma", category: "tools", icon: SiFigma },
];