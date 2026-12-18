import Link from 'next/link';

import ProjectHeroHeader from '@/components/projects/projectHero/ProjectHeroHeader';
import ProjectHeroImage from '@/components/projects/projectHero/ProjectHeroImage';
import ProjectHeroLinks from '@/components/projects/projectHero/ProjectHeroLinks';
import ProjectHeroMeta, {
  ProjectTechTags,
} from '@/components/projects/projectHero/ProjectHeroMeta';
import { getProjectImageSrc } from '@/components/projects/projectUrls';
import { parseBold } from '@/lib/parseBold';

import type { ContentMap } from '@/types/admin';

type ProjectChangelogProps = {
  project: Extract<ContentMap['projects'], { template: 'changelog' }>;
  copyright: string;
};

const ProjectChangelog = ({ project, copyright }: ProjectChangelogProps) => {
  const { title, subtitle, description, period, role, techStack, links, repository } = project;
  const imageSrc = getProjectImageSrc(project.imageSrc);
  const logoSrc = getProjectImageSrc(project.logoSrc);
  const { entries } = project.content;

  return (
    <section className="bg-primary-subtle flex min-h-[calc(100dvh-3.5rem)] w-full flex-col sm:min-h-[calc(100dvh-4rem)]">
      <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-8 px-4 py-12 sm:gap-10 sm:px-6 sm:py-16 md:gap-12 md:px-8 md:py-20">
        <div className="flex flex-col gap-6">
          <ProjectHeroHeader title={title} logoSrc={logoSrc} showLogoFallback={false} />
          {(subtitle || description) && (
            <div className="text-foreground/85 flex max-w-[640px] flex-col gap-2 text-base leading-relaxed sm:text-lg">
              {subtitle && <p>{subtitle}</p>}
              {description && description !== subtitle && <p>{description}</p>}
            </div>
          )}
          <ProjectHeroLinks links={links} repository={repository} />
          {period || role ? (
            <ProjectHeroMeta period={period} role={role} techStack={techStack} />
          ) : techStack.length > 0 ? (
            <ProjectTechTags techStack={techStack} />
          ) : null}
          {imageSrc && <ProjectHeroImage imageSrc={imageSrc} />}
        </div>

        <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 sm:gap-10">
          <h2 className="text-foreground text-left text-xl font-bold sm:text-2xl md:text-3xl">
            Changelog
          </h2>
          <div className="relative flex flex-col gap-8">
            {entries.map((entry, i) => (
              <div key={i} className="group relative">
                <div
                  className="bg-foreground/20 absolute top-14 -bottom-8 left-6 w-[2px] group-last:bottom-0"
                  aria-hidden
                />
                <div
                  className="border-foreground/50 bg-background absolute top-6 left-4 z-10 flex size-4 items-center justify-center rounded-full border-2"
                  aria-hidden
                >
                  <div className="bg-foreground/80 size-2 rounded-full" />
                </div>
                <div className="ml-12">
                  <div className="border-border/60 bg-primary/20 rounded-lg border shadow-sm">
                    <div className="flex flex-col gap-3 p-6">
                      {(entry.date || entry.title) && (
                        <div className="text-muted-foreground flex flex-col gap-0.5 text-xs font-medium sm:text-sm">
                          {entry.date && <span className="block">{entry.date}</span>}
                          {entry.title && (
                            <span className="text-foreground/90 block font-semibold sm:text-sm">
                              {entry.title}
                            </span>
                          )}
                        </div>
                      )}
                      <div className="text-foreground flex flex-col gap-2 text-sm leading-relaxed sm:text-base">
                        <p>{parseBold(entry.reason)}</p>
                        <p>{parseBold(entry.action)}</p>
                        {entry.result ? <p>{parseBold(entry.result)}</p> : null}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Link
          href="/projects"
          className="no-print text-foreground hover:border-foreground/15 border-foreground/[0.08] inline-flex w-fit items-center gap-2 rounded-xl border bg-white/90 px-5 py-2.5 text-sm font-medium shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
        >
          프로젝트 목록으로
        </Link>
        {copyright && <p className="text-xs text-neutral-700">{copyright}</p>}
      </div>
    </section>
  );
};

export default ProjectChangelog;
