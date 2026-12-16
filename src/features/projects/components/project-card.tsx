import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui';
import type { ProjectCaseStudy } from '../types';

export interface ProjectCardProps {
  project: ProjectCaseStudy;
}

/**
 * Minimal placeholder card displaying a portfolio case study entry.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card data-testid={`project-card-${project.slug}`}>
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-slate-500">
            {project.role} · {project.year}
          </span>
          <Badge variant="outline">{project.status}</Badge>
        </div>
        <CardTitle>{project.title}</CardTitle>
        <CardDescription>{project.summary}</CardDescription>
      </CardHeader>

      {project.highlights.length > 0 ? (
        <CardContent>
          <ul className="list-disc space-y-1 pl-4 text-sm text-slate-600">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CardContent>
      ) : null}

      <CardFooter>
        {project.tags.map((tag) => (
          <Badge key={tag} variant="secondary">
            {tag}
          </Badge>
        ))}
      </CardFooter>
    </Card>
  );
}
