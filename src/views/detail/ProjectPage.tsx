'use client';

import { notFound, useParams } from 'next/navigation';

import Header from '@/components/shared/Header';
import { PublicStatus } from '@/components/shared/PublicProvider';
import { useProject, usePublicSite } from '@/hooks/usePublic';
import Detail from '@/views/detail';
import WorkDetail from '@/views/work';

export default function ProjectDetail() {
  const { slug, caseSlug } = useParams<{ slug: string; caseSlug?: string }>();
  const site = usePublicSite();
  const project = useProject(slug);
  if (project.data === null) notFound();
  if (!site.data || !project.data)
    return <PublicStatus pending={site.isPending || project.isPending} />;
  if (caseSlug && project.data.template !== 'work') notFound();
  return (
    <>
      <Header site={site.data.data} />
      {project.data.template === 'work' ? (
        <WorkDetail
          project={project.data}
          caseSlug={caseSlug}
          copyright={site.data.data.profile.copyright}
        />
      ) : (
        <Detail project={project.data} copyright={site.data.data.profile.copyright} />
      )}
    </>
  );
}
