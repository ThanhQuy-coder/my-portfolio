import { siteConfig } from '@/config/site';
import { mockProjects, ProjectCard } from '@/features/projects';

/**
 * Minimal placeholder home view displaying the owner name and one sample project card.
 */
function HomePlaceholderPage() {
  const sampleProject = mockProjects.find((project) => project.featured) ?? mockProjects[0];

  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">{siteConfig.ownerName}</h1>
        <p className="text-base text-slate-600">{siteConfig.description}</p>
      </section>

      <section aria-labelledby="sample-project-heading" className="space-y-4">
        <h2
          id="sample-project-heading"
          className="text-sm font-semibold uppercase tracking-wider text-slate-500"
        >
          Sample Case Study
        </h2>
        {sampleProject ? <ProjectCard project={sampleProject} /> : null}
      </section>
    </div>
  );
}

/**
 * Application route entry placeholder ready to be expanded with a router library.
 */
export function AppRouter() {
  return <HomePlaceholderPage />;
}
