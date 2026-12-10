import type { Project } from '@/types';

const ACCENTS: Record<NonNullable<Project['accent']>, { from: string; via: string; to: string; orb: string }> = {
  teal: { from: '#0f766e', via: '#0891b2', to: '#1e3a8a', orb: '#5eead4' },
  indigo: { from: '#312e81', via: '#4f46e5', to: '#0f172a', orb: '#a5b4fc' },
  sky: { from: '#0c4a6e', via: '#0284c7', to: '#134e4a', orb: '#7dd3fc' },
  pink: { from: '#831843', via: '#db2777', to: '#312e81', orb: '#f9a8d4' },
};

/**
 * Generated cover for projects that can't show real screenshots (e.g. confidential work):
 * a gradient field, a soft grid and a stack of floating liquid-glass panes.
 */
export default function ProjectCover({ accent = 'teal' }: { accent?: Project['accent'] }) {
  const c = ACCENTS[accent ?? 'teal'];

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${c.from} 0%, ${c.via} 50%, ${c.to} 100%)` }}
      aria-hidden="true"
    >
      {/* Glow orbs */}
      <div
        className="absolute -top-16 -left-10 h-64 w-64 rounded-full blur-3xl opacity-60 animate-blob-1"
        style={{ background: c.orb }}
      />
      <div className="absolute -bottom-20 right-0 h-72 w-72 rounded-full blur-3xl opacity-40 animate-blob-2 bg-white/40" />

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff14_1px,transparent_1px),linear-gradient(to_bottom,#ffffff14_1px,transparent_1px)] bg-size-[32px_32px] mask-[radial-gradient(ellipse_70%_70%_at_50%_40%,#000_60%,transparent_100%)]" />

      {/* Floating glass panes */}
      <div className="absolute right-[10%] top-[14%] h-28 w-44 rotate-6 rounded-2xl border border-white/40 bg-white/15 backdrop-blur-md shadow-2xl transition-transform duration-700 group-hover:-translate-y-2 group-hover:rotate-3">
        <div className="m-4 h-2 w-16 rounded-full bg-white/60" />
        <div className="mx-4 mt-2 h-2 w-24 rounded-full bg-white/30" />
        <div className="mx-4 mt-2 h-2 w-20 rounded-full bg-white/30" />
      </div>
      <div className="absolute right-[28%] top-[34%] h-24 w-36 -rotate-6 rounded-2xl border border-white/40 bg-white/10 backdrop-blur-md shadow-2xl transition-transform duration-700 group-hover:translate-y-1 group-hover:-rotate-3">
        <div className="m-4 flex gap-2">
          <span className="h-6 w-6 rounded-lg bg-white/50" />
          <span className="h-6 w-6 rounded-lg bg-white/25" />
          <span className="h-6 w-6 rounded-lg bg-white/25" />
        </div>
      </div>
      <div className="absolute left-[12%] top-[18%] h-16 w-16 rounded-full border border-white/50 bg-white/10 backdrop-blur-md shadow-xl animate-float" />
    </div>
  );
}
