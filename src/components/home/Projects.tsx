import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

import ProjectCard from '@/components/home/ProjectCard';
import AnimateInView from '@/components/shared/AnimateInView';

import type { SiteData } from '@/types/admin';
import type { PublicCard } from '@/types/public';

const Projects = ({ site, projects }: { site: SiteData; projects: PublicCard[] }) => {
  if (projects.length === 0) return null;

  return (
    <section id="projects" className="bg-primary-subtle w-full flex-shrink-0 snap-start">
      <div className="mx-auto flex min-h-[calc(100vh-3.5rem)] w-full max-w-[1200px] flex-col justify-center gap-4 px-4 py-8 sm:min-h-[calc(100vh-4rem)] sm:gap-6 sm:px-6 sm:py-10 md:px-8 md:py-12">
        <AnimateInView delay={0}>
          <div className="flex w-full flex-wrap items-center justify-between gap-6">
            <div className="flex min-w-0 flex-1 flex-col gap-1 sm:gap-2">
              <h2 className="text-foreground m-0 text-xl leading-tight font-bold sm:text-2xl md:text-3xl">
                {site.sections.projects}
              </h2>
              <p className="text-foreground/80 text-left text-xs leading-relaxed whitespace-pre-line sm:text-sm md:text-base">
                {site.sections.majorProjectsDescription}
              </p>
            </div>
            <Link
              href="/projects"
              className="no-print text-foreground hover:border-foreground/15 border-foreground/[0.08] inline-flex shrink-0 items-center gap-1.5 rounded-xl border bg-white/90 px-4 py-2.5 text-sm font-medium shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:gap-2 sm:px-5 sm:py-3 sm:text-base"
            >
              전체 프로젝트 보기
              <ChevronRight className="size-4 shrink-0 sm:size-4.5" />
            </Link>
          </div>
        </AnimateInView>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:gap-5 lg:grid-cols-3">
          {projects.map((project, i) => (
            <AnimateInView key={project.id} delay={80 + i * 60}>
              <ProjectCard {...project} />
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
