import AnimateInView from '@/components/shared/AnimateInView';

import { getProjectImageSrc } from '../projectUrls';
import ProjectHeroHeader from './ProjectHeroHeader';
import ProjectHeroImage from './ProjectHeroImage';
import ProjectHeroLinks from './ProjectHeroLinks';
import ProjectHeroMeta from './ProjectHeroMeta';
import ProjectHeroSection from './ProjectHeroSection';

import type { ProjectBase } from '@/types/admin';

const ProjectHero = ({ project }: { project: ProjectBase }) => {
  const { title, subtitle, description, period, role, techStack, links, repository } = project;
  const imageSrc = getProjectImageSrc(project.imageSrc);
  const logoSrc = getProjectImageSrc(project.logoSrc) ?? imageSrc;

  return (
    <ProjectHeroSection hasImage={Boolean(imageSrc)}>
      <AnimateInView delay={0} variant="fade-up">
        <div className="flex flex-col gap-8 text-left sm:gap-10 md:gap-12">
          <div className="flex flex-col gap-4">
            <ProjectHeroHeader title={title} logoSrc={logoSrc} />
            <ProjectHeroLinks links={links} repository={repository} />
          </div>
          {(subtitle || description) && (
            <div className="text-foreground/80 flex max-w-[42rem] flex-col gap-2 text-base leading-[1.8] sm:text-lg">
              {subtitle && <p>{subtitle}</p>}
              {description && description !== subtitle && <p>{description}</p>}
            </div>
          )}
          <ProjectHeroMeta period={period} role={role} techStack={techStack} />
        </div>
      </AnimateInView>
      {imageSrc && (
        <AnimateInView delay={120} variant="fade-up">
          <ProjectHeroImage imageSrc={imageSrc} />
        </AnimateInView>
      )}
    </ProjectHeroSection>
  );
};

export default ProjectHero;
