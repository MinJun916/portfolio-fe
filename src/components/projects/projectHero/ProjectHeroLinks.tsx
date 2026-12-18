import { Github } from 'lucide-react';

import { PROJECT_LINKS } from '@/constants/projectLinks';

import { getProjectLinkHref } from '../projectUrls';

import type { ProjectLink } from '@/types/projects';

type ProjectHeroLinksProps = {
  links: ProjectLink[];
  repository: string | null;
};

const ProjectHeroLinks = ({ links, repository }: ProjectHeroLinksProps) => {
  const linksByType = new Map(links.map(({ type, href }) => [type, href]));
  const items = PROJECT_LINKS.flatMap(({ type, label, icon }) => {
    const href = getProjectLinkHref(linksByType.get(type));
    return href ? [{ href, label, icon }] : [];
  });
  const repositoryHref = getProjectLinkHref(repository);
  if (repositoryHref && !items.some(({ href }) => href === repositoryHref)) {
    items.push({ href: repositoryHref, label: 'GitHub', icon: Github });
  }

  if (items.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {items.map(({ href, label, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-foreground border-foreground/10 hover:border-foreground/20 bg-background/50 inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors"
        >
          <Icon className="size-4" />
          {label}
        </a>
      ))}
    </div>
  );
};

export default ProjectHeroLinks;
