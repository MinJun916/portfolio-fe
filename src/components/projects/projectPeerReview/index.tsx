import ProjectSection from '@/components/projects/ProjectSection';
import AnimateInView from '@/components/shared/AnimateInView';

import type { CaseStudyContent } from '@/types/admin';

export type ProjectPeerReviewProps = {
  content: NonNullable<CaseStudyContent['peerReview']>;
};

export const PEER_REVIEW_TITLE = '5. 팀원들의 피어 리뷰';
const SECTION_DESCRIPTION = '팀원들이 실제로 작성해준 피어 리뷰입니다.';

const ProjectPeerReview = ({ content }: ProjectPeerReviewProps) => {
  const lists = [
    { label: '[강점]', items: content.strengths },
    { label: '[보완해야 할 점]', items: content.improvements },
  ].filter(({ items }) => items.length > 0);

  return (
    <ProjectSection
      id="section-peer-review"
      title={PEER_REVIEW_TITLE}
      maxWidth="wide"
      titleClassName="mb-4 sm:mb-5"
    >
      <AnimateInView delay={0} variant="fade-up">
        <div className="flex flex-col gap-8 sm:gap-10">
          <p className="text-foreground/70 text-sm sm:text-base">{SECTION_DESCRIPTION}</p>
          {lists.map(({ label, items }) => (
            <div key={label} className="flex flex-col gap-3 sm:gap-4">
              <h3 className="text-foreground border-primary-foreground/10 border-b pb-2 text-base font-semibold sm:text-lg">
                {label}
              </h3>
              <ul className="text-foreground/85 marker:text-foreground/50 flex list-disc flex-col gap-2 pl-5 sm:pl-6">
                {items.map((item, i) => (
                  <li
                    key={i}
                    className="text-[15px] leading-[1.85] break-keep sm:text-base sm:leading-[1.9]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </AnimateInView>
    </ProjectSection>
  );
};

export default ProjectPeerReview;
