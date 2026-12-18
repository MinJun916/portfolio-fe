import { Github } from 'lucide-react';
import Link from 'next/link';

import ProjectHeroLinks from '@/components/projects/projectHero/ProjectHeroLinks';
import { getProjectLinkHref } from '@/components/projects/projectUrls';

import type { PublicCard } from '@/types/public';

const SideProjectCard = ({
  title,
  description,
  subtitle,
  links,
  techStack,
  repository,
  slug,
  template,
}: PublicCard) => {
  const hasDetail = template !== 'none';
  const repoHref = getProjectLinkHref(repository);
  const baseClass =
    'border-border bg-card relative flex overflow-hidden rounded-lg border shadow-sm';
  const detailClass = 'transition-colors hover:border-primary-foreground/20 hover:shadow-md';

  return (
    <article className={`project-card ${baseClass} ${hasDetail ? detailClass : ''}`}>
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-3 sm:p-3.5">
        <div className="flex flex-1 flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <h3 className="text-foreground text-sm font-bold">
              {hasDetail ? (
                <Link href={`/projects/${slug}`} className="after:absolute after:inset-0">
                  {title}
                </Link>
              ) : (
                title
              )}
            </h3>
            {repoHref ? (
              <a
                href={repoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 relative z-10 inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[10px] font-medium transition-colors sm:text-xs"
              >
                <Github className="size-2.5 sm:size-3" />
                Repository
              </a>
            ) : (
              <span
                aria-disabled
                className="border-border bg-muted/50 text-muted-foreground inline-flex cursor-default items-center gap-0.5 rounded border px-1.5 py-0.5 text-[10px] font-medium sm:text-xs"
              >
                <Github className="size-2.5 sm:size-3" />
                Repository
              </span>
            )}
          </div>

          {links.length > 0 && (
            <div className="relative z-10 w-fit">
              <ProjectHeroLinks links={links} repository={null} />
            </div>
          )}
          {(description || subtitle) && (
            <p className="text-foreground/90 line-clamp-2 text-xs leading-relaxed">
              {description || subtitle}
            </p>
          )}
        </div>

        {techStack.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {techStack.map((tech, index) => (
              <span
                key={index}
                className="border-border bg-muted text-muted-foreground rounded border px-1.5 py-0.5 text-[10px] sm:text-xs"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

export default SideProjectCard;
