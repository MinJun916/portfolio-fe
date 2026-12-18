'use client';

import { notFound, useParams } from 'next/navigation';

import Header from '@/components/shared/Header';
import { PublicStatus } from '@/components/shared/PublicProvider';
import { useProject, usePublicSite } from '@/hooks/usePublic';
import Detail from '@/views/detail';

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const site = usePublicSite();
  const project = useProject(slug);
  if (project.data === null) notFound();
  if (!site.data || !project.data)
    return <PublicStatus pending={site.isPending || project.isPending} />;
  return (
    <>
      <Header site={site.data.data} />
      <Detail project={project.data} copyright={site.data.data.profile.copyright} />
    </>
  );
}
