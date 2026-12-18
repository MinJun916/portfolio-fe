import { ChevronRight, Github } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import KeywordChip from '@/components/home/KeywordChip';
import { getProjectImageSrc, getProjectLinkHref } from '@/components/projects/projectUrls';
import { PROJECT_LINKS } from '@/constants/projectLinks';

import type { PublicCard } from '@/types/public';

const ProjectCard = ({
  title,
  subtitle,
  description,
  repository,
  imageSrc,
  slug,
  template,
  links,
  role,
  keywords,
  period,
  techStack,
}: PublicCard) => {
  const hasDetail = template !== 'none';
  const repo = getProjectLinkHref(repository);
  const image = getProjectImageSrc(imageSrc);
  const linkByType = new Map(links.map(({ type, href }) => [type, href]));
  const baseClass =
    'project-card border-border bg-card group relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-lg border shadow-sm sm:min-h-[500px] md:min-h-[560px] print:h-auto print:min-h-0';
  const detailClass =
    'hover:border-foreground/20 focus-within:ring-ring cursor-pointer transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-lg focus-within:ring-2 active:translate-y-0 active:scale-[0.99] active:shadow-sm';

  return (
    <article className={`${baseClass} ${hasDetail ? detailClass : ''}`}>
      <div className="flex min-h-full flex-1 flex-col">
        {/* 위: 이미지 영역 */}
        <div className="bg-muted relative aspect-[2/1] w-full flex-shrink-0 overflow-hidden">
          {image && (
            <Image
              src={image}
              alt=""
              fill
              unoptimized={!image.startsWith('/')}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-contain object-center"
            />
          )}
        </div>

        {/* 아래: 텍스트 정보 영역 */}
        <div className="flex flex-1 flex-col gap-2.5 p-2.5 sm:gap-3 sm:p-3 md:gap-4 md:p-4">
          <div className="flex flex-col gap-1.5 sm:gap-2">
            <h2 className="text-foreground text-base font-bold sm:text-lg md:text-xl">{title}</h2>
            {subtitle && <p className="text-muted-foreground text-sm leading-snug">{subtitle}</p>}
            {description && description !== subtitle && (!hasDetail || !subtitle) && (
              <p className="text-muted-foreground text-sm">{description}</p>
            )}
            <div className="flex flex-wrap gap-1.5">
              {repo && !links.some((link) => getProjectLinkHref(link.href) === repo) && (
                <a
                  href={repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-secondary relative z-10 flex items-center gap-1 rounded-md px-2 py-1 text-xs"
                >
                  <Github className="size-3" />
                  Repository
                </a>
              )}
              {PROJECT_LINKS.map(({ type, label, icon: Icon }) => {
                const linkHref = getProjectLinkHref(linkByType.get(type));
                const color =
                  type === 'fe' || type === 'be'
                    ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                    : 'bg-foreground/10 text-foreground hover:bg-foreground/15';

                if (linkHref) {
                  return (
                    <a
                      key={type}
                      href={linkHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`relative z-10 inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium transition-colors sm:px-2.5 sm:py-1 ${color}`}
                    >
                      <Icon className="size-3 sm:size-3.5" />
                      {label}
                    </a>
                  );
                }
                return (
                  <span
                    key={type}
                    aria-disabled
                    className="border-border bg-muted/50 text-muted-foreground inline-flex cursor-default items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium sm:px-2.5 sm:py-1"
                  >
                    <Icon className="size-3 sm:size-3.5" />
                    {label}
                  </span>
                );
              })}
            </div>
          </div>

          {/* 본문: Role, Keywords, 기간 */}
          <div className="flex flex-1 flex-col justify-start gap-2 text-xs sm:gap-2.5 sm:text-sm md:gap-4">
            {role && (
              <div>
                <p className="text-muted-foreground mb-0.5 text-xs font-semibold tracking-wider uppercase">
                  Role
                </p>
                <p className="text-foreground/90 leading-snug">{role}</p>
              </div>
            )}
            {keywords.length > 0 && (
              <div>
                <p className="text-muted-foreground mb-0.5 text-xs font-semibold tracking-wider uppercase">
                  Keywords
                </p>
                <p className="text-foreground/90 flex flex-wrap gap-1.5 leading-snug">
                  {keywords.map((kw, index) => (
                    <KeywordChip key={index} keyword={kw} />
                  ))}
                </p>
              </div>
            )}
            {period && (
              <div>
                <p className="text-muted-foreground mb-0.5 text-xs font-semibold tracking-wider uppercase">
                  기간
                </p>
                <p className="text-foreground/90 leading-snug">{period}</p>
              </div>
            )}
          </div>

          {techStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {techStack.map((tech, index) => (
                <span
                  key={index}
                  className="border-border bg-muted text-muted-foreground rounded-md border px-2 py-0.5 text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* 상세 링크의 클릭 영역을 카드 전체로 넓히고 외부 링크는 위에 배치합니다. */}
          {hasDetail && (
            <Link
              href={`/projects/${slug}`}
              aria-label={`${title} 상세 보기`}
              className="no-print text-muted-foreground group-hover:text-foreground mt-3 flex items-center gap-1 text-xs font-medium transition-colors outline-none after:absolute after:inset-0 sm:mt-4 sm:text-sm"
            >
              상세 보기
              <ChevronRight className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 sm:size-4" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
