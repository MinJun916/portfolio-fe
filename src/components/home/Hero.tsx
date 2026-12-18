import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

import type { SiteData } from '@/types/admin';

const Hero = ({ site: { hero } }: { site: SiteData }) => {
  return (
    <section className="bg-primary flex min-h-[calc(100vh-3.5rem)] flex-shrink-0 snap-start flex-col items-center justify-center px-4 py-12 sm:min-h-[calc(100vh-4rem)] sm:px-6 sm:py-20">
      <div className="mx-auto flex max-w-[720px] flex-col items-center gap-6 text-center sm:gap-8">
        {/* 개발자 직함 */}
        <p
          className="hero-fade-in text-muted-foreground text-sm font-medium sm:text-base"
          style={{ animationDelay: '0.1s' }}
        >
          {hero.eyebrow}
        </p>

        {/* 대표 제목 */}
        <h1
          className="hero-fade-in text-foreground text-3xl font-semibold tracking-tight sm:text-5xl md:text-6xl md:tracking-tighter"
          style={{ animationDelay: '0.2s' }}
        >
          {hero.title}
        </h1>

        {/* 소개 문구 */}
        <p
          className="hero-fade-in text-foreground max-w-[440px] text-lg leading-relaxed whitespace-pre-line sm:text-xl"
          style={{ animationDelay: '0.35s' }}
        >
          {hero.description}
        </p>

        <Link
          href="/projects"
          className="no-print hero-fade-in text-foreground hover:border-foreground/15 border-foreground/[0.08] mt-2 inline-flex items-center gap-1.5 rounded-xl border bg-white/90 px-4 py-2.5 text-sm font-medium shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:gap-2 sm:px-5 sm:py-3 sm:text-base"
          style={{ animationDelay: '0.5s' }}
        >
          {hero.ctaLabel}
          <ChevronRight className="size-4 shrink-0 sm:size-4.5" />
        </Link>
      </div>
    </section>
  );
};

export default Hero;
