# Personal Portfolio — Software Developer

Production-ready personal portfolio built to demonstrate modern frontend architecture, performance optimization, accessibility standards, and scalable UI engineering practices.

🔗 Live Site: https://kevin-jordan.vercel.app/

---

## Overview

This repository contains the source code of my professional portfolio.  
It is designed as a technical showcase, emphasizing architectural decisions, performance strategy, and user experience quality.

The project is not intended as a reusable template, but as a demonstration of engineering standards applied in a real-world frontend application.

---

## Tech Stack

- **Next.js (App Router)** — SSR/SSG capabilities and optimized routing.
- **TypeScript** — Strict typing for maintainability and scalability.
- **Tailwind CSS** — Utility-first styling system for structured and consistent UI.
- **Motion** — Declarative animations: scroll-linked timeline, 3D tilt cards and spring transitions.
- **Three.js + React Three Fiber + drei** — Interactive 3D hero with a refractive liquid-glass object, loaded only on the client and paused off screen.
- **Liquid Glass UI** — Custom CSS material (backdrop blur, specular edges, pointer spotlight and SVG refraction on Chromium) with a static fallback for reduced motion.
- **next-themes** — Hydration-safe theme management.
- **Vercel** — Optimized deployment and edge delivery.

---

## Architecture

The project follows a modular and scalable structure:
```
src/
├── app/
├── components/
├── features/
├── lib/
└── types/
```


Architecture principles:

- Clear separation of concerns
- Reusable UI components
- Feature-based organization
- Scalable folder structure
- Maintainable theming system

---

## Key Technical Features

- Server-side rendering and static optimization
- Dark/light theme with hydration safety
- Modular component architecture
- Performance-first rendering strategy
- Responsive layout system
- Clean semantic HTML structure
- Accessible navigation patterns

---

## Performance Optimization

- Automatic code splitting (Next.js)
- Optimized asset loading
- Image optimization
- Reduced layout shifts
- Lighthouse-oriented implementation approach

---

## Accessibility

- Semantic HTML structure
- Accessible color contrast
- Focus management considerations
- WCAG-aware UI decisions

---

## SEO Implementation

- Structured metadata
- Open Graph configuration
- Semantic markup
- Optimized page titles and descriptions
- Crawl-friendly structure

---

## Deployment

The application is deployed on Vercel with optimized build configuration and production performance tuning.

---

## Engineering Philosophy

- Architecture-driven frontend development
- Performance as a first-class concern
- UI as a system, not decoration
- Scalable and maintainable codebase design

---

## License

MIT License
