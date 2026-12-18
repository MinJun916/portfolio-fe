'use client';

import Header from '@/components/shared/Header';
import { PublicStatus } from '@/components/shared/PublicProvider';
import { useProjects, usePublicSite } from '@/hooks/usePublic';
import ProjectsLandingPage from '@/views/projects';

export default function ProjectList() {
  const site = usePublicSite();
  const projects = useProjects();
  if (!site.data || !projects.data)
    return <PublicStatus pending={site.isPending || projects.isPending} />;
  return (
    <>
      <Header site={site.data.data} />
      <ProjectsLandingPage site={site.data.data} projects={projects.data} />
    </>
  );
}
