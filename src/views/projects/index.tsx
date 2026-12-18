import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

import Footer from '@/components/home/Footer';
import ProjectCard from '@/components/home/ProjectCard';
import SideProjectCard from '@/components/home/SideProjectCard';
import WorkList from '@/components/home/WorkList';
import AnimateInView from '@/components/shared/AnimateInView';

import type { SiteData } from '@/types/admin';
import type { PublicCard } from '@/types/public';

const ProjectsLandingPage = ({ site, projects }: { site: SiteData; projects: PublicCard[] }) => {
  const { sections } = site;
  const majorProjects = projects.filter((project) => project.category === 'major');
  const compactSections = [
    {
      category: 'side',
      title: sections.sideProjects,
      description: sections.sideProjectsDescription,
    },
    {
      category: 'etc',
      title: sections.etcProjects,
      description: sections.etcProjectsDescription,
    },
  ];

  return (
    <>
      <section className="projects-list-page bg-primary-subtle flex min-h-[calc(100vh-3.5rem)] w-full flex-shrink-0 snap-start flex-col sm:min-h-[calc(100vh-4rem)]">
        <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-8 px-4 py-12 sm:gap-10 sm:px-6 sm:py-16 md:gap-12 md:px-8 md:py-20">
          <AnimateInView delay={0}>
            <header>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <h1 className="text-foreground m-0 text-2xl leading-tight font-bold tracking-tight sm:text-3xl md:text-4xl">
                    {sections.projectsPageTitle}
                  </h1>
                  <p className="text-foreground/80 max-w-[540px] text-sm leading-relaxed whitespace-pre-line sm:text-base">
                    {sections.projectsPageDescription}
                  </p>
                </div>
                <Link
                  href="/"
                  className="no-print text-foreground hover:border-foreground/15 border-foreground/[0.08] inline-flex shrink-0 items-center gap-1.5 rounded-xl border bg-white/90 px-4 py-2.5 text-sm font-medium shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:gap-2 sm:px-5 sm:py-3 sm:text-base"
                >
                  전체 포트폴리오 보러 가기
                  <ChevronRight className="size-4 shrink-0 sm:size-4.5" />
                </Link>
              </div>
            </header>
          </AnimateInView>

          <WorkList projects={projects} />
          {projects.length === 0 && (
            <p className="text-muted-foreground text-sm">등록된 프로젝트가 없습니다.</p>
          )}

          {majorProjects.length > 0 && projects.some(({ category }) => category === 'work') && (
            <h2 className="text-foreground text-xl font-bold tracking-tight sm:text-2xl">
              {sections.projects}
            </h2>
          )}
          {majorProjects.length > 0 && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
              {majorProjects.map((project, i) => (
                <AnimateInView key={project.id} delay={80 + i * 80}>
                  <ProjectCard {...project} />
                </AnimateInView>
              ))}
            </div>
          )}

          {projects.some(({ category }) => category === 'side' || category === 'etc') && (
            <div className="projects-list-page-section-2 flex flex-col gap-8 sm:gap-10 md:gap-12">
              {compactSections.map(({ category, title, description }) => {
                const categoryProjects = projects.filter(
                  (project) => project.category === category,
                );
                if (categoryProjects.length === 0) return null;

                return (
                  <AnimateInView key={category} delay={0}>
                    <div className="flex flex-col gap-6 sm:gap-8">
                      <div className="flex flex-col gap-1">
                        <h2 className="text-foreground text-lg font-bold tracking-tight sm:text-xl md:text-2xl">
                          {title}
                        </h2>
                        <p className="text-foreground/80 text-sm leading-relaxed whitespace-pre-line sm:text-base">
                          {description}
                        </p>
                      </div>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                        {categoryProjects.map((project, i) => (
                          <AnimateInView key={project.id} delay={80 + i * 80}>
                            <SideProjectCard {...project} />
                          </AnimateInView>
                        ))}
                      </div>
                    </div>
                  </AnimateInView>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <Footer site={site} />
    </>
  );
};

export default ProjectsLandingPage;
