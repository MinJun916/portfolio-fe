import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import KeywordChip from '@/components/home/KeywordChip';
import ProjectHeroLinks from '@/components/projects/projectHero/ProjectHeroLinks';
import { ProjectTechTags } from '@/components/projects/projectHero/ProjectHeroMeta';
import { getProjectImageSrc } from '@/components/projects/projectUrls';
import { parseBold } from '@/lib/parseBold';

import ReadingLayout from './ReadingLayout';

import type { ContentMap, WorkContent } from '@/types/admin';

type Work = Extract<ContentMap['projects'], { template: 'work' }>;
type Story = WorkContent['cases'][number];

const sectionNumber = (index: number) => String(index + 1).padStart(2, '0');
const heading = 'text-foreground text-xl font-semibold tracking-tight break-keep';

function Copy({ children }: { children: string }) {
  return children.trim() ? (
    <p className="leading-[1.85] whitespace-pre-line text-stone-700 sm:text-[1.0625rem]">
      {parseBold(children)}
    </p>
  ) : null;
}

function Figure({ section }: { section: WorkContent['architecture'][number] }) {
  const src = getProjectImageSrc(section.imageSrc);
  return src ? (
    <Image
      unoptimized
      src={src}
      alt={section.alt || section.title}
      width={1200}
      height={675}
      className="h-auto w-full rounded-xl border border-stone-200"
    />
  ) : null;
}

function WorkHeader({ project }: { project: Work }) {
  const { title, subtitle, description, period, role, logoSrc, imageSrc, links, repository } =
    project;
  const image = getProjectImageSrc(imageSrc);
  const logo = getProjectImageSrc(logoSrc);
  return (
    <div className="bg-primary flex justify-center">
      <div className="flex w-full max-w-6xl flex-col items-center gap-5 px-5 py-10 sm:px-8 md:flex-row md:gap-10 md:py-16 lg:py-20">
        <div className="flex w-full min-w-0 flex-1 flex-col gap-5 sm:gap-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-stone-600">
            <span className="font-semibold tracking-wide">Work Experience</span>
            {period && <span className="tabular-nums">{period}</span>}
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-4">
              {logo && (
                <Image
                  unoptimized
                  src={logo}
                  width={56}
                  height={56}
                  alt=""
                  className="size-12 shrink-0 rounded-xl object-contain sm:size-14"
                />
              )}
              <h1 className="text-foreground text-5xl font-bold tracking-tighter sm:text-6xl lg:text-7xl">
                {title}
              </h1>
            </div>
            {subtitle && (
              <p className="max-w-xl text-lg leading-relaxed font-medium tracking-tight whitespace-pre-line sm:text-xl">
                {parseBold(subtitle)}
              </p>
            )}
          </div>
          {description && description !== subtitle && <Copy>{description}</Copy>}
          {role && <p className="text-sm font-medium text-stone-600 sm:text-base">{role}</p>}
          {project.keywords.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {project.keywords.map((keyword, i) => (
                <KeywordChip key={i} keyword={keyword} />
              ))}
            </div>
          )}
          <ProjectHeroLinks links={links} repository={repository} />
        </div>
        {image && (
          <div className="relative aspect-video w-full md:aspect-[4/3] md:w-2/5">
            <Image src={image} alt="" unoptimized fill loading="eager" className="object-contain" />
          </div>
        )}
      </div>
    </div>
  );
}

function companySections(project: Work, cases: Story[]) {
  const { overview, journey, achievements, architecture, technologies, retrospective } =
    project.content;
  return [
    {
      id: 'overview',
      title: '서비스 소개',
      body: overview.some((p) => p.trim()) && (
        <div className="flex flex-col gap-4">
          {overview.map((p, i) => (
            <Copy key={i}>{p}</Copy>
          ))}
        </div>
      ),
    },
    {
      id: 'journey',
      title: '역할의 변화',
      body: journey.length > 0 && (
        <ol className="flex flex-col">
          {journey.map(({ period, title, description }, i) => (
            <li
              key={i}
              className="relative flex flex-col gap-2 border-l border-stone-300 pb-8 pl-6 last:border-transparent last:pb-0"
            >
              <span
                aria-hidden
                className="absolute top-1 -left-1.5 size-3 rounded-full border-2 border-white bg-stone-500 ring-1 ring-stone-300"
              />
              <span className="text-sm font-medium text-stone-600 tabular-nums">{period}</span>
              <h3 className={heading}>{title}</h3>
              <Copy>{description}</Copy>
            </li>
          ))}
        </ol>
      ),
    },
    {
      id: 'achievements',
      title: '핵심 성과',
      body: achievements.length > 0 && (
        <dl className="grid gap-3 sm:grid-cols-2">
          {achievements.map(({ label, value, description }, i) => (
            <div key={i} className="bg-primary-subtle flex flex-col gap-2 rounded-2xl p-6">
              <dt className="font-medium text-stone-600">{label}</dt>
              <dd className="flex flex-col gap-3">
                <strong className="text-foreground text-3xl tracking-tight tabular-nums">
                  {value}
                </strong>
                {description && (
                  <span className="text-sm leading-relaxed whitespace-pre-line text-stone-600">
                    {parseBold(description)}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      id: 'architecture',
      title: '서비스 구조',
      body: architecture.length > 0 && (
        <div className="flex flex-col gap-8">
          {architecture.map((item, i) => (
            <div key={i} className="flex flex-col gap-3">
              <h3 className={heading}>{item.title}</h3>
              <Copy>{item.description}</Copy>
              <Figure section={item} />
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'cases',
      title: '주요 업무 사례',
      body: cases.length > 0 && (
        <ol className="divide-y divide-stone-200 border-y border-stone-200">
          {cases.map((item, i) => (
            <li key={item.slug}>
              <Link
                className="work-link group flex items-start gap-3 py-6 sm:gap-5"
                href={`/projects/${project.slug}/${item.slug}`}
              >
                <span className="py-1 text-sm font-medium text-stone-500 tabular-nums">
                  {sectionNumber(i)}
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <h3 className={heading + ' underline-offset-4 group-hover:underline'}>
                    {item.title}
                  </h3>
                  {item.summary && (
                    <p className="text-base leading-relaxed whitespace-pre-line text-stone-600">
                      {parseBold(item.summary)}
                    </p>
                  )}
                </div>
                <ArrowUpRight aria-hidden className="work-arrow size-6 shrink-0" />
              </Link>
            </li>
          ))}
        </ol>
      ),
    },
    {
      id: 'technologies',
      title: '기술 스택',
      body: (technologies.length > 0 || project.techStack.length > 0) && (
        <div className="flex flex-col gap-6">
          {project.techStack.length > 0 && <ProjectTechTags techStack={project.techStack} />}
          {technologies.length > 0 && (
            <dl className="divide-y divide-stone-200">
              {technologies.map(({ group, names, description }, i) => (
                <div
                  key={i}
                  className="grid gap-2 py-5 first:pt-0 last:pb-0 sm:grid-cols-[9rem_1fr] sm:gap-4"
                >
                  <dt className="font-semibold text-stone-600">{group}</dt>
                  <dd className="flex min-w-0 flex-col gap-1.5">
                    <strong className="text-foreground font-semibold">{names}</strong>
                    <Copy>{description}</Copy>
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      ),
    },
    {
      id: 'retrospective',
      title: '회고',
      body: retrospective.length > 0 && (
        <div className="flex flex-col gap-8">
          {retrospective.map(({ title, description }, i) => (
            <div key={i} className="flex flex-col gap-3">
              <h3 className={heading}>{title}</h3>
              <Copy>{description}</Copy>
            </div>
          ))}
        </div>
      ),
    },
  ].filter((section) => section.body);
}

function CasePage({ project, cases, index }: { project: Work; cases: Story[]; index: number }) {
  const item = cases[index];
  if (!item) notFound();
  const parent = '/projects/' + project.slug;
  const sections = item.sections.map((section, i) => ({
    id: 'part-' + (i + 1),
    title: section.title,
    body: (
      <>
        <Copy>{section.description}</Copy>
        <Figure section={section} />
      </>
    ),
  }));
  return (
    <>
      <div className="bg-primary flex justify-center">
        <div className="flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 sm:py-16">
          <Link
            href={parent + '#cases'}
            className="work-link flex w-fit items-center gap-2 text-sm font-medium text-stone-700 hover:underline"
          >
            <ArrowLeft aria-hidden className="size-4 shrink-0" />
            {project.title} 업무 사례
          </Link>
          <div className="flex max-w-3xl flex-col gap-4">
            <span className="text-sm font-semibold tracking-wide text-stone-600 tabular-nums">
              Case Study {sectionNumber(index)}
            </span>
            <h1 className="text-foreground text-3xl leading-tight font-bold tracking-tight text-balance sm:text-5xl">
              {item.title}
            </h1>
            <Copy>{item.summary}</Copy>
          </div>
        </div>
      </div>
      <ReadingLayout key={item.slug} sections={sections} />
      {cases.length > 1 && (
        <nav
          aria-label="다른 업무 사례"
          className="no-print flex max-w-6xl flex-wrap justify-between gap-6 border-t border-stone-200 px-5 py-7 sm:px-8"
        >
          {[index - 1, index + 1].map(
            (i) =>
              cases[i] && (
                <Link
                  key={i}
                  href={parent + '/' + cases[i].slug}
                  className="work-link flex min-w-44 flex-1 flex-col gap-2 hover:underline"
                >
                  <span className="flex items-center gap-2 text-sm text-stone-600">
                    {i < index ? (
                      <>
                        <ArrowLeft className="size-4" aria-hidden />
                        이전 사례
                      </>
                    ) : (
                      <>
                        다음 사례
                        <ArrowRight className="size-4" aria-hidden />
                      </>
                    )}
                  </span>
                  <span className="font-semibold">{cases[i].title}</span>
                </Link>
              ),
          )}
        </nav>
      )}
    </>
  );
}

export default function WorkDetail({
  project,
  caseSlug,
  copyright,
}: {
  project: Work;
  caseSlug?: string;
  copyright: string;
}) {
  const cases = project.content.cases.filter((item) => item.isPublished);
  return (
    <main
      id="top"
      className="work-page flex min-h-[80dvh] flex-col items-center break-keep [&>*]:w-full"
    >
      {caseSlug ? (
        <CasePage
          project={project}
          cases={cases}
          index={cases.findIndex((item) => item.slug === caseSlug)}
        />
      ) : (
        <>
          <WorkHeader project={project} />
          <ReadingLayout key={project.slug} sections={companySections(project, cases)} />
        </>
      )}
      <footer className="bg-primary-subtle flex flex-wrap justify-center gap-x-10 gap-y-4 px-5 py-10 text-sm text-stone-600">
        <Link
          href={caseSlug ? '/projects/' + project.slug : '#top'}
          className="work-link font-semibold hover:underline"
        >
          {caseSlug ? project.title + ' 전체 보기' : '맨 위로'}
        </Link>
        <Link href="/projects" className="work-link font-semibold hover:underline">
          전체 프로젝트
        </Link>
        <span>{copyright}</span>
      </footer>
    </main>
  );
}
