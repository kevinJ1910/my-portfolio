'use client';

import { useRef } from 'react';
import { m, useScroll, useSpring } from 'motion/react';
import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import TiltCard from '../ui/TiltCard';
import { experience } from '@/data/experienceData';

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <section id="experience" className="py-24 relative" aria-label="Experience section">
      <div className="container mx-auto px-6">
        <SectionTitle
          label="Experience"
          title="Where I've been building"
          subtitle="Industry work and the education behind it."
        />

        <div ref={timelineRef} className="relative max-w-4xl mx-auto">
          {/* Timeline rail */}
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-slate-300/60 dark:bg-white/10" aria-hidden="true" />
          <m.div
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[3px] -translate-x-1/2 origin-top rounded-full bg-linear-to-b from-teal-400 via-sky-400 to-indigo-500"
            style={{ scaleY: lineScale }}
            aria-hidden="true"
          />

          <ol className="space-y-14">
            {experience.map((item, index) => {
              const Icon = item.kind === 'work' ? Briefcase : GraduationCap;
              const alignRight = index % 2 === 1;

              return (
                <li key={item.id} className="relative md:grid md:grid-cols-2 md:gap-12">
                  {/* Node */}
                  <div className="absolute left-5 md:left-1/2 top-6 -translate-x-1/2 z-10" aria-hidden="true">
                    <span className="relative flex h-10 w-10 items-center justify-center rounded-full liquid-glass text-teal-600 dark:text-teal-300">
                      {item.current && (
                        <span className="absolute inset-0 rounded-full bg-teal-400/40 animate-ping motion-reduce:hidden" />
                      )}
                      <Icon size={18} className="relative" />
                    </span>
                  </div>

                  <m.div
                    initial={{ opacity: 0, y: 40, x: alignRight ? 40 : -40 }}
                    whileInView={{ opacity: 1, y: 0, x: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ type: 'spring', stiffness: 80, damping: 18 }}
                    className={`pl-16 md:pl-0 ${alignRight ? 'md:col-start-2' : 'md:col-start-1 md:text-right'}`}
                  >
                    <TiltCard max={5}>
                      <article className="liquid-glass rounded-3xl p-7 md:p-8 text-left">
                        <div className="relative z-10">
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            {item.current && (
                              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/25">
                                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                                Current
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                              <Calendar size={13} className="text-teal-500" />
                              {item.period}
                            </span>
                          </div>

                          <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">{item.role}</h3>
                          <p className="mt-1 font-semibold text-gradient">
                            {item.organization}
                            {item.team ? ` · ${item.team}` : ''}
                          </p>
                          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                            <MapPin size={12} className="text-teal-500" />
                            {item.location}
                          </p>

                          <p className="mt-5 text-sm md:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                            {item.summary}
                          </p>

                          <ul className="mt-5 space-y-3">
                            {item.highlights.map((h) => (
                              <li key={h} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-6 flex flex-wrap gap-2">
                            {item.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="text-xs px-3 py-1 rounded-full bg-white/40 dark:bg-white/5 text-slate-700 dark:text-slate-300 font-medium border border-white/60 dark:border-white/10"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </article>
                    </TiltCard>
                  </m.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
