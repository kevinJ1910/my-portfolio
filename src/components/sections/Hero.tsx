'use client';

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { m } from "motion/react";
import { Terminal as TerminalIcon, Download } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { TERMINAL_COMMANDS } from "@/data/heroData";
import { contacData } from "@/data/contactData";
import HeroCanvas from "@/components/three/HeroCanvas";

// Social links
const SOCIAL_LINKS = [
  { label: contacData.github.name, href: contacData.github.url, icon: <FaGithub size={22} /> },
  { label: contacData.linkedin.name, href: contacData.linkedin.url, icon: <FaLinkedin size={22} /> },
  { label: contacData.email.name, href: contacData.email.url, icon: <SiGmail size={22} /> },
  { label: contacData.instagram.name, href: contacData.instagram.url, icon: <FaInstagram size={22} /> },
];

// Terminal hero component
export const TerminalHero = () => {
  const [input, setInput] = useState('');
  const nextIdRef = useRef(0);
  const [history, setHistory] = useState<Array<{id: number; text: string}>>([{ id: 0, text: 'Welcome to Kevin\u2019s terminal. Type "help" to get started.' }]);
  const [displayText, setDisplayText] = useState('');
  const fullText = `const developer = {
  name: "Kevin Jordan Alzate",
  role: "Software Developer Intern @ Gane",
  stack: ["Python", "FastAPI", "Angular", "React", "PostgreSQL"],
  location: "Santiago de Cali, CO",
  status: "Shipping internal tools to production",
  motto: "Transforming ideas into digital experiences"
};`

// Typing effect for the terminal text
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayText(fullText.slice(0, i));
      i += 1;
      if (i > fullText.length) clearInterval(interval);
    }, 30);
    return () => clearInterval(interval);
  }, [fullText]);

  // Command handling
  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.toLowerCase().trim();
    if (cmd === 'clear') {
      setHistory([]);
    } else if (cmd === 'cv') {
      setHistory(prev => [...prev, { id: ++nextIdRef.current, text: `> ${input}` }, { id: ++nextIdRef.current, text: TERMINAL_COMMANDS.cv }]);
      const link = document.createElement('a');
      link.href = '/CV.pdf';
      link.download = 'CV.pdf';
      link.click();
    } else if (TERMINAL_COMMANDS[cmd]) {
      setHistory(prev => [...prev, { id: ++nextIdRef.current, text: `> ${input}` }, { id: ++nextIdRef.current, text: TERMINAL_COMMANDS[cmd] }]);
    } else if (cmd !== '') {
      setHistory(prev => [...prev, { id: ++nextIdRef.current, text: `> ${input}` }, { id: ++nextIdRef.current, text: `Command not found: ${cmd}. Type "help" to see options.` }]);
    }
    setInput('');
  };

  return (
    <section id="hero" className="relative isolate overflow-hidden min-h-screen flex items-center justify-center pt-28 pb-12 px-6">
      {/* 3D scene (client only, skipped for reduced motion) */}
      <HeroCanvas />

      <div className="container mx-auto max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
        <m.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          {/* Badge */}
          <div className="space-y-4">
            <m.span
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="liquid-glass inline-flex items-center gap-2 mb-0 mt-1 px-4 py-2 rounded-full text-teal-700 dark:text-teal-300 text-sm font-bold"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75 animate-ping motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-500" />
              </span>
              <span className="relative z-10">Software Developer Intern @ Gane</span>
            </m.span>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight tracking-tight">
              Hi, I&apos;m <span className="text-gradient-animated">Kevin</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-lg">
              Software developer building <span className="text-slate-900 dark:text-white font-bold">scalable</span>, <span className="text-slate-900 dark:text-white font-bold">well-tested</span>, <span className="text-slate-900 dark:text-white font-bold">production-ready applications</span>, from Python services and database migrations to fast, accessible web interfaces.
            </p>
          </div>

          {/*Social Links*/}
          <div className="flex items-center justify-center lg:justify-start gap-6 mt-6 mb-8 w-full">
            {SOCIAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="text-muted-foreground hover:text-primary hover:scale-175 transition-all duration-300"
                aria-label={link.label}
              >
                {link.icon}
              </Link>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="#projects"
              className="px-8 py-4 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-2xl font-bold hover:scale-105 transition-all shadow-xl shadow-teal-500/20"
            >
              View Projects
            </Link>
            <Link
              href="/CV.pdf"
              download="CV.pdf"
              className="px-8 py-4 glass rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform"
            >
              <span className="relative z-10 flex items-center gap-2">
                Download CV
                <Download size={20} />
              </span>
            </Link>
          </div>
        </m.div>

        {/* Terminal */}
        <m.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="relative lg:translate-y-20"
        >
          <div className="absolute -inset-4 bg-linear-to-tr from-teal-500/20 to-blue-500/20 rounded-2xl blur-2xl -z-10" />
          <div
            className="glass rounded-2xl overflow-hidden shadow-2xl"
            data-navbar-contrast="dark"
          >
            {/* Terminal Header */}
            <div className="relative z-10 bg-slate-900/60 px-4 py-3 flex items-center gap-2 border-b border-white/10">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="flex-1 text-center">
                <span className="text-xs font-mono text-slate-400 flex items-center justify-center gap-1">
                  <TerminalIcon size={12} />
                  kevin-jordan — bash
                </span>
              </div>
            </div>

            {/* Terminal Content */}
            <div className="relative z-10 p-6 font-mono text-sm h-[400px] overflow-y-auto bg-slate-950/70 text-teal-500/90 no-scrollbar">
              <div className="mb-4 whitespace-pre-wrap text-blue-400">
                {displayText}
                <span className="terminal-cursor" />
              </div>

              <div className="space-y-1">
                {history.map((line) => (
                  <div key={line.id} className={line.text.startsWith('>') ? 'text-white' : 'text-slate-400'}>
                    {line.text}
                  </div>
                ))}
              </div>

              {/* Input */}
              <form onSubmit={handleCommand} className="mt-4 flex items-center gap-2">
                <span className="text-green-500">➜</span>
                <span className="text-blue-400">~</span>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  aria-label="Terminal command"
                  className="flex-1 bg-transparent border-none outline-none text-white"
                />
              </form>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  )
}