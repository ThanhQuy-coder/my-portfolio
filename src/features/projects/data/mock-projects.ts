import type { ProjectCaseStudy } from '../types';

export const mockProjects: readonly ProjectCaseStudy[] = [
  {
    id: 'case-study-01',
    slug: 'realtime-analytics-platform',
    title: 'Real-time Analytics Platform',
    summary:
      'Sample case study placeholder showcasing modular frontend architecture, typed data models, and fast query workflows.',
    role: 'Lead Frontend Engineer',
    year: 2026,
    status: 'completed',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      'Feature-based module boundaries for scalable growth',
      'Automated smoke tests with Vitest and React Testing Library',
    ],
    featured: true,
  },
  {
    id: 'case-study-02',
    slug: 'design-system-starter',
    title: 'Accessible UI Component Kit',
    summary:
      'Sample case study placeholder for a reusable UI primitive set focused on semantic HTML and predictable styling.',
    role: 'UI Systems Developer',
    year: 2025,
    status: 'in-progress',
    tags: ['TypeScript', 'Accessibility', 'Vitest'],
    highlights: [
      'Keyboard-friendly interactive primitives',
      'Strict TypeScript props and utility composition',
    ],
    featured: false,
  },
];
