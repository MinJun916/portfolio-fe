import TechIcon from '@/components/home/TechIcon';
import AnimateInView from '@/components/shared/AnimateInView';

import type { ContentMap } from '@/types/admin';

type TechStackProps = {
  title: string;
  techGroups: ContentMap['tech-groups'][];
};

const TechStack = ({ title, techGroups }: TechStackProps) => {
  if (techGroups.length === 0) return null;

  return (
    <section className="bg-primary-subtle w-full flex-shrink-0 snap-start">
      <div className="mx-auto flex min-h-[calc(100vh-3.5rem)] w-full max-w-[1200px] flex-col justify-center px-4 py-10 sm:min-h-[calc(100vh-4rem)] sm:px-6 sm:py-16 md:px-10">
        <div className="w-full">
          <AnimateInView delay={0}>
            <h2 className="text-foreground mb-8 text-xl font-bold sm:mb-12 sm:text-2xl md:text-3xl">
              {title}
            </h2>
          </AnimateInView>

          <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 sm:gap-x-16 sm:gap-y-12">
            {techGroups.map((group, index) => (
              <AnimateInView key={group.id} delay={(index + 1) * 60}>
                <div className="flex flex-col gap-4">
                  <h3 className="text-foreground text-xs font-semibold tracking-[0.2em] uppercase">
                    {group.title}
                  </h3>
                  <ul className="flex flex-wrap gap-3">
                    {group.items.map((item, itemIndex) => (
                      <TechIcon key={itemIndex} iconName={item.iconName}>
                        {item.name}
                      </TechIcon>
                    ))}
                  </ul>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
