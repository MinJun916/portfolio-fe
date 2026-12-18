import ProjectContribution from '@/components/projects/projectContribution';
import ProjectFooter from '@/components/projects/projectFooter';
import ProjectHero from '@/components/projects/projectHero';
import ProjectOverview from '@/components/projects/projectOverview';
import ProjectPeerReview, { PEER_REVIEW_TITLE } from '@/components/projects/projectPeerReview';
import ProjectReview from '@/components/projects/projectReview';
import ProjectTableOfContents from '@/components/projects/ProjectTableOfContents';
import ProjectTechStack from '@/components/projects/projectTechStack';
import ProjectTroubleShooting from '@/components/projects/projectTroubleShooting';

import ProjectChangelog from './ProjectChangelog';

import type { ContentMap } from '@/types/admin';

type ProjectDetailProps = {
  project: ContentMap['projects'];
  copyright: string;
};

const ProjectDetail = ({ project, copyright }: ProjectDetailProps) => {
  if (project.template === 'changelog') {
    return <ProjectChangelog project={project} copyright={copyright} />;
  }

  if (project.template !== 'case-study') return null;

  const { overview, contribution, troubleShooting, review, peerReview, techStack } =
    project.content;
  const hasPeerReview =
    peerReview && (peerReview.strengths.length > 0 || peerReview.improvements.length > 0);
  const tocItems = [
    { id: 'section-overview', label: overview.title },
    { id: 'section-contribution', label: contribution.title },
    { id: 'section-trouble-shooting', label: troubleShooting.title },
    { id: 'section-review', label: review.title },
    ...(hasPeerReview ? [{ id: 'section-peer-review', label: PEER_REVIEW_TITLE }] : []),
    { id: 'section-tech-stack', label: techStack.title },
  ];

  return (
    <div className="project-detail-page">
      <ProjectHero project={project} />
      <ProjectOverview overview={overview} />
      <ProjectContribution contribution={contribution} />
      <ProjectTroubleShooting troubleShooting={troubleShooting} />
      <ProjectReview review={review} />
      {hasPeerReview && <ProjectPeerReview content={peerReview} />}
      <ProjectTechStack techStack={techStack} />
      <ProjectFooter copyright={copyright} />
      <ProjectTableOfContents items={tocItems} />
    </div>
  );
};

export default ProjectDetail;
