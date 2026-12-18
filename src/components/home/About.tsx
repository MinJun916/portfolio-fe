import AnimateInView from '@/components/shared/AnimateInView';
import { parseBold } from '@/lib/parseBold';

import type { SiteData } from '@/types/admin';

const About = ({ site: { about } }: { site: SiteData }) => {
  return (
    <section
      id="about"
      className="mx-auto flex min-h-[calc(100vh-3.5rem)] w-full max-w-[1200px] flex-shrink-0 snap-start flex-col justify-center px-4 py-12 sm:min-h-[calc(100vh-4rem)] sm:px-6 sm:py-16 md:px-10"
    >
      <div className="w-full max-w-[720px]">
        <AnimateInView delay={0}>
          <h2 className="text-foreground mb-8 text-left text-xl font-bold sm:mb-12 sm:text-2xl md:text-3xl">
            {about.title}
          </h2>
        </AnimateInView>
        <div className="flex flex-col gap-6 text-left break-keep sm:gap-8">
          {about.paragraphs.map((paragraph, index) => (
            <AnimateInView key={index} delay={(index + 1) * 80}>
              <p className="text-foreground/90 text-[15px] leading-[1.85] whitespace-pre-line sm:text-base md:text-lg md:leading-[1.9]">
                {parseBold(paragraph)}
              </p>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
