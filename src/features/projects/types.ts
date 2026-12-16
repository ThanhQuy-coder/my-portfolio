export type ProjectStatus = 'completed' | 'in-progress' | 'archived';

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  summary: string;
  role: string;
  year: number;
  status: ProjectStatus;
  tags: readonly string[];
  highlights: readonly string[];
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}
