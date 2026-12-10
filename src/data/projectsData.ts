import { Project } from "@/types";

// Projects Data
export const projects: Project[] = [
  {
    id: "utility-bill-reconciliation",
    title: "Utility Bill Reconciliation Platform",
    company: "Gane · Red Colombiana de Servicios S.A.",
    date: "2026",
    description:
      "Internal platform that automates the reconciliation of utility bills for leased points of sale. Users drop a batch of PDF bills and the system extracts contract, address, services and totals, validates them, matches each contract against the store catalog and produces a formatted Excel report that explains every variation.",
    accent: "teal",
    technologies: ["Python", "FastAPI", "Pydantic", "pandas", "Angular 21", "PrimeNG", "Tailwind CSS", "WebSockets", "Docker"],
    role: "Software Developer Intern · Innovation Team",
    repoUrl: "",
    liveUrl: "",
    featured: true,
    confidential: true,
    status: "In production",
    caseStudy: {
      location: "Santiago de Cali, Colombia",
      overview:
        "An internal tool used by the leasing area to reconcile monthly utility bills across many points of sale. I refactored it during my internship: a cleaner backend pipeline, a rebuilt Angular front end and a safety net of tests so the parser could evolve without breaking reports.\n\nDue to confidentiality agreements, the source code and live application cannot be publicly shared.",
      contributions: [
        "Rebuilt the upload flow on a single WebSocket channel that accepts ZIP/TAR archives or loose PDFs and streams progress to the UI (preparing → processing → ready).",
        "Refactored the FastAPI pipeline into clear stages: text extraction, parsing and validation against declared totals, catalog matching and Excel report generation with pandas and openpyxl.",
        "Migrated the front end to Angular 21 standalone components with signals, PrimeNG and Tailwind CSS, including a reusable drag-and-drop file zone.",
        "Built a golden-file characterization harness that compares counts, the exact Excel output and logs before and after each change, plus an end-to-end WebSocket smoke test, a health endpoint and rotating logs.",
        "Presented the changes to the team as an RFC.",
      ],
      impact:
        "Reconciling a month of bills takes a single upload, the report explains why each bill went up or down, and the test harness makes future changes to the parser safe.",
    },
  },
  {
    id: "draw-number-generator",
    title: "Lottery Draw System — PostgreSQL Migration",
    company: "Gane · Red Colombiana de Servicios S.A.",
    date: "2026",
    description:
      "Maintenance and evolution of the company's random-number generation system for lottery draws. I migrated its data layer from Oracle to PostgreSQL and added a module that stores official draw certificates with versioning, PDF output and audit logging. Released to production in December 2026.",
    accent: "indigo",
    technologies: ["PostgreSQL", "Oracle", "SQL", "Data migration", "PDF generation", "Audit logging"],
    role: "Software Developer Intern · Innovation Team",
    repoUrl: "",
    liveUrl: "",
    featured: true,
    confidential: true,
    status: "In production",
    caseStudy: {
      location: "Santiago de Cali, Colombia",
      overview:
        "A business-critical system used to generate the random numbers for lottery draws. Its data lived in a legacy Oracle database and draw certificates were produced by hand without being stored. I modernized it during my internship and took the change through testing and the production release.\n\nDue to confidentiality agreements, the source code and live application cannot be publicly shared.",
      contributions: [
        "Migrated the data-access layer from Oracle to PostgreSQL, with environment-based switching between demo and production.",
        "Built a persistent draw-certificate module: sequential numbering per lottery, stored PDFs, versioned edits, printing, role-based signer catalog and a final-approval state.",
        "Extended auditing to cover contingency and pre-draw events and fixed data normalization issues found during testing.",
        "Prepared the change request, risk assessment, test plan and rollback plan, and supported the production release.",
      ],
      impact:
        "Draw certificates are now generated, stored and versioned by the system instead of by hand, and the application runs on the company's current PostgreSQL platform.",
    },
  },
  {
    id: "ai-triage",
    title: "AI-Triage — Voice-based Medical Triage",
    company: "Undergraduate Thesis · Universidad del Valle",
    date: "2026",
    description:
      "Intelligent triage assistant for the Colombian clinical context. A microservices pipeline turns a patient's spoken description into text, extracts clinical entities with biomedical Spanish NLP, assigns a Manchester Triage System level (1–5) with an LLM and a rule-based fallback, and syncs the result as HL7 FHIR R4 resources.",
    accent: "sky",
    technologies: ["Python", "FastAPI", "Whisper", "RoBERTa", "Claude API", "HL7 FHIR R4", "React", "Zustand", "Docker Compose"],
    role: "Author · Full-stack & ML",
    repoUrl: "https://github.com/kevinJ1910/ai-triage",
    liveUrl: "",
    featured: true,
    status: "In progress",
  },
  {
    id: "terra-quest",
    title: "TerraQuest",
    company: "Personal Project",
    date: "2024",
    description:
      "Immersive web platform for environmental education with 3D interaction, authentication and a gamified progress system.",
    image: "/images/projects/terraquest.png",
    technologies: ["React", "JavaScript", "Three.js", "React Three Fiber", "Firebase", "OAuth", "CSS3"],
    role: "Front-end Developer",
    repoUrl: "https://github.com/kevinJ1910/TerraQuest",
    liveUrl: "https://terra-quest.vercel.app/",
    featured: true,
  },
  {
    id: "sgs-movil",
    title: "SGS MÓVIL — Computer Equipment Management",
    company: "Global System Solutions S.A.S.",
    date: "2025",
    description:
      "Android application developed for field technicians to manage computer equipment deliveries, returns, and service requests in real time through a corporate REST API. Includes secure authentication, photo capture, digital signatures, and a color-coded prioritization system for operational efficiency.",
    image: "/images/projects/sgs-movil.png",
    technologies: ["Angular", "Ionic", "TypeScript", "Java", "SCSS", "HTML5"],
    role: "Mobile Developer · Scrum Team Member",
    repoUrl: "",
    liveUrl: "",
    featured: true,
    confidential: true,
    caseStudy: {
      location: "Santiago de Cali, Colombia",
      overview: "SGS Mobile is an internal Android application developed to support field technicians in managing the lifecycle of company computer equipment. The app enables real-time handling of equipment deliveries, returns, and incident reports, synchronized with the company's web platform.\n\nDue to confidentiality agreements, the source code and live application cannot be publicly shared.",
      contributions: [
        "Developed the Android mobile application using Ionic and Angular, integrating it with the SGS Web platform through a REST API for real-time data synchronization.",
        "Implemented secure authentication with corporate credentials, allowing technicians to access and manage assigned service requests directly from the mobile app.",
        "Designed and implemented a color-coded prioritization system (red, yellow, green) to help technicians quickly identify critical requests and improve operational efficiency in the field.",
        "Built features for capturing photos and collecting client digital signatures, ensuring proper documentation of equipment deliveries and service operations.",
      ],
      impact: "The application improved the efficiency of field operations by enabling technicians to manage equipment-related tasks directly from their mobile devices, reducing manual processes and improving real-time visibility of service requests.",
    },
  },
  {
    id: "anti-burnout-habits",
    title: "Anti-Burnout Micro-Habits App",
    company: "Personal Project",
    date: "2025",
    description:
      "MVP for university students focused on short habits, adaptive plans and light gamification to improve wellbeing and productivity. Validated with real users.",
    image: "/images/projects/habits-app.png",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    role: "Product & Software Designer / Developer",
    repoUrl: "https://github.com/LeninCar/micro-habits-mvp-app?tab=readme-ov-file0",
    liveUrl: "https://micro-habits-mvp-app.vercel.app/",
    featured: true,
  },
];