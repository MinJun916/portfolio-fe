import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { getProjectImageSrc } from '@/components/projects/projectUrls';
import { parseBold } from '@/lib/parseBold';
import { cn } from '@/lib/utils';

import type { PublicCard } from '@/types/public';

export default function WorkList({
  projects,
  home = false,
}: {
  projects: PublicCard[];
  home?: boolean;
}) {
  const work = projects.filter(({ category }) => category === 'work');
  if (!work.length) return null;

  return (
    <section
      aria-label="업무 경험"
      className={cn(
        'flex flex-col gap-6 sm:gap-8',
        home && 'w-full snap-start items-center px-5 py-14 sm:px-8 sm:py-24',
      )}
    >
      <div className={cn('flex w-full flex-col gap-6', home && 'max-w-5xl')}>
        <h2 className="text-foreground text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
          Work Experience
        </h2>
        {work.map(({ id, slug, title, subtitle, role, period, imageSrc }) => {
          const image = getProjectImageSrc(imageSrc);
          return (
            <Link
              key={id}
              href={`/projects/${slug}`}
              className="work-link bg-primary text-foreground flex flex-col-reverse items-stretch overflow-hidden rounded-2xl sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-5 p-6 sm:p-9 md:p-12">
                <div className="flex flex-col gap-2">
                  {period && (
                    <span className="text-sm font-medium text-stone-600 tabular-nums">
                      {period}
                    </span>
                  )}
                  <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h3>
                  {role && <span className="text-sm font-medium">{role}</span>}
                </div>
                {subtitle && (
                  <p className="max-w-lg leading-relaxed break-keep text-stone-700">
                    {parseBold(subtitle)}
                  </p>
                )}
                <span className="flex items-center gap-1 text-sm font-semibold">
                  업무 경험 보기 <ArrowUpRight className="work-arrow size-4" aria-hidden />
                </span>
              </div>
              {image && (
                <div className="relative aspect-[2/1] w-full sm:aspect-[4/3] sm:w-2/5 sm:max-w-md">
                  <Image src={image} alt="" fill unoptimized className="object-contain" />
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
