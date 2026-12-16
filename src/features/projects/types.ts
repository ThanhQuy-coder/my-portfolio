import type { LocalizedList, LocalizedText } from '@/lib/i18n-context';

export type ProjectSlug = 'repairshop' | 'sap' | 'ppe-landing-page';

export interface ArchitectureDecision {
  id: string;
  title: LocalizedText;
  decision: LocalizedText;
  rationale: LocalizedText;
  tradeOff: LocalizedText;
  evidence: string;
}

export interface ProjectMetric {
  id: string;
  value: string;
  label: LocalizedText;
  source: LocalizedText;
}

export interface DiagramNode {
  id: string;
  label: string;
  shortLabel?: string;
  layer: LocalizedText;
  summary: LocalizedText;
  details: LocalizedList;
  evidence: string;
  isBoundary?: boolean;
}

export interface ProjectDiagram {
  variant: ProjectSlug;
  title: LocalizedText;
  caption: LocalizedText;
  nodes: readonly DiagramNode[];
}

export interface TechStackGroup {
  group: LocalizedText;
  items: readonly string[];
}

export interface ProjectCaseStudy {
  id: string;
  slug: ProjectSlug;
  title: string;
  category: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  context: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  architectureSummary: LocalizedText;
  workflowTitle: LocalizedText;
  workflowSteps: LocalizedList;
  highlights: LocalizedList;
  techStack: readonly TechStackGroup[];
  keyDecisions: readonly ArchitectureDecision[];
  metrics: readonly ProjectMetric[];
  testingScope: LocalizedText;
  repoUrl: string;
  demoUrl?: string;
  diagram: ProjectDiagram;
}
