import { PROJECT_CONTENT_MAX_WIDTH_CLASS } from '../constants';

type ProjectHeroSectionProps = {
  hasImage: boolean;
  children: React.ReactNode;
};

const ProjectHeroSection = ({ children, hasImage }: ProjectHeroSectionProps) => (
  <section className="project-detail-cover bg-primary flex min-h-[calc(100dvh-3.5rem)] w-full max-w-full flex-shrink-0 snap-start snap-always items-center px-4 py-10 sm:min-h-[calc(100dvh-4rem)] sm:px-6 md:px-8">
    <div
      className={`mx-auto grid w-full min-w-0 grid-cols-1 gap-8 ${hasImage ? 'md:grid-cols-2' : ''} md:items-center md:gap-12 ${PROJECT_CONTENT_MAX_WIDTH_CLASS}`}
    >
      {children}
    </div>
  </section>
);

export default ProjectHeroSection;
