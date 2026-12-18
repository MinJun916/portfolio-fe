import AnimateInView from '@/components/shared/AnimateInView';
import { ProfessionalTimeline, type TimelineItemData } from '@/components/ui/timeline2';

import type { ContentMap } from '@/types/admin';

type ExperienceProps = {
  title: string;
  experiences: ContentMap['experiences'][];
};

const Experience = ({ title, experiences }: ExperienceProps) => {
  if (experiences.length === 0) return null;

  const timelineData: TimelineItemData[] = experiences.map((experience) => ({
    id: experience.id,
    title: experience.title,
    type: experience.organization,
    duration: experience.period,
    icon: experience.iconKey,
    responsibilities: experience.responsibilities,
    skills: experience.skills,
  }));

  return (
    <section className="experience-section w-full flex-shrink-0 snap-start" aria-label={title}>
      <div className="mx-auto w-full max-w-[1200px] px-4 py-10 sm:px-6 sm:py-16 md:px-10">
        <div className="mx-auto max-w-3xl">
          <AnimateInView delay={0}>
            <h2 className="text-foreground mb-6 text-left text-xl font-bold sm:mb-10 sm:text-2xl md:text-3xl">
              {title}
            </h2>
          </AnimateInView>
          <AnimateInView delay={80}>
            <ProfessionalTimeline data={timelineData} expandMode="multi" />
          </AnimateInView>
        </div>
      </div>
    </section>
  );
};

export default Experience;
