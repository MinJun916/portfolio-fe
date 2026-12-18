'use client';

import About from '@/components/home/About';
import Experience from '@/components/home/Experience';
import Footer from '@/components/home/Footer';
import Hero from '@/components/home/Hero';
import Projects from '@/components/home/Projects';
import TechStack from '@/components/home/TechStack';
import WorkList from '@/components/home/WorkList';
import Header from '@/components/shared/Header';
import { PublicStatus } from '@/components/shared/PublicProvider';
import { useHome } from '@/hooks/usePublic';

export default function HomePage() {
  const { data, isPending } = useHome();
  if (!data) return <PublicStatus pending={isPending} />;
  const site = data.site.data;
  return (
    <>
      <Header site={site} />
      <Hero site={site} />
      <WorkList projects={data.projects} home />
      <About site={site} />
      <TechStack title={site.sections.techStack} techGroups={data.techGroups} />
      <Experience title={site.sections.experience} experiences={data.experiences} />
      <Projects
        site={site}
        projects={data.projects.filter((project) => project.category !== 'work')}
      />
      <Footer site={site} />
    </>
  );
}
