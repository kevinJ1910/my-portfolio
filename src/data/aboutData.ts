import { AboutData } from "@/types";

// About Data
export const aboutData: AboutData = {
  title: "Who I am",
  bio: "I'm a Systems Engineering student at Universidad del Valle and a Software Developer Intern on the Innovation Team at Gane (Red Colombiana de Servicios), where I build and modernize internal systems end to end: Python and FastAPI services, Angular front ends and database migrations that go all the way to production. I care about the full cycle, from architecture and data to testing and the small UI details, and I enjoy building tools that solve real operational problems. My undergraduate thesis, AI-Triage, applies speech recognition and NLP to medical triage for the Colombian clinical context.",
  stats: [
    { value: "3+", label: "Years coding" },
    { value: "6+", label: "Projects built" },
    { value: "9+", label: "Techs" },
  ],
  chatbot: {
    suggestedQuestions: [
      {
        q: "What are you working on now?",
        a: "I'm a Software Developer Intern at Gane's Innovation Team. I refactored an internal platform that reconciles utility bills, migrated a lottery draw system from Oracle to PostgreSQL (now in production) and I'm working on the redesign of the requisitions module."
      },
      { 
        q: "What is your favorite language?", 
        a: "I’d say Python. It feels natural and clean, almost like having a smooth conversation with the computer. That said, I also enjoy JavaScript; its unpredictability makes it interesting and creative." 
      },
      { 
        q: "What do you look for in a team?", 
        a: "I value genuine collaboration—people who share ideas openly and support one another. I’m also motivated by technical challenges that push me to grow, and a bit of humor along the way always helps." 
      },
      { 
        q: "Coffee or tea?", 
        a: "Coffee, without a doubt. It’s my constant companion during long coding sessions and productive late nights." 
      },
      { 
        q: "What is your professional goal?", 
        a: "My goal is to grow as a software development professional, lead high-impact projects, and build technological solutions that truly create value for people and organizations." 
      }
    ],
  }
};