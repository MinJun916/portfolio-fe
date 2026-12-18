'use client';

import { ArrowUpRight, BriefcaseBusiness, FolderOpen, Globe, Layers, Plus } from 'lucide-react';
import Link from 'next/link';

import { QueryStatus } from '@/components/admin/QueryStatus';
import { useContentList } from '@/hooks/useAdmin';

const cards = [
  {
    href: '/admin/site',
    title: '사이트',
    description: '소개, 연락처와 검색 정보를 관리합니다.',
    icon: Globe,
  },
  {
    href: '/admin/projects',
    title: '프로젝트 · 업무 경험',
    description: '프로젝트와 업무 경험의 상세 페이지를 편집합니다.',
    icon: FolderOpen,
  },
  {
    href: '/admin/experiences',
    title: '홈 타임라인',
    description: '홈에 표시할 경력과 활동 이력을 관리합니다.',
    icon: BriefcaseBusiness,
  },
  {
    href: '/admin/tech-groups',
    title: '기술 스택',
    description: '기술 그룹과 표시 순서를 정리합니다.',
    icon: Layers,
  },
];

export default function Dashboard() {
  const projects = useContentList('projects');
  // 캐시의 표시 순서를 유지하면서 최근 수정 순서만 따로 계산합니다.
  const recentProjects = [...(projects.data ?? [])]
    .sort((first, second) => Date.parse(second.updatedAt) - Date.parse(first.updatedAt))
    .slice(0, 5);

  return (
    <div className="admin-page">
      <header className="admin-page-heading">
        <h1 className="admin-title">포트폴리오 관리</h1>
        <div className="admin-actions">
          <Link className="admin-button" href="/admin/projects/new?type=work">
            <Plus size={16} aria-hidden />새 업무 경험
          </Link>
          <Link className="admin-button admin-button-secondary" href="/admin/projects/new">
            <Plus size={16} aria-hidden />새 프로젝트
          </Link>
        </div>
      </header>
      <section className="admin-dashboard-section" aria-labelledby="admin-recent-heading">
        <div className="admin-section-heading">
          <h2 id="admin-recent-heading">최근 수정한 프로젝트 · 업무 경험</h2>
          <Link className="admin-button admin-button-secondary" href="/admin/projects">
            전체 목록
          </Link>
        </div>
        {projects.isPending && <QueryStatus />}
        {projects.isError && (
          <QueryStatus
            error={projects.error}
            retry={() => void projects.refetch()}
            pending={projects.isFetching}
          />
        )}
        {projects.data &&
          (recentProjects.length === 0 ? (
            <div className="admin-card grid gap-1">
              <p className="font-semibold">아직 등록된 프로젝트와 업무 경험이 없습니다.</p>
              <p className="admin-muted">상단의 버튼으로 첫 항목을 만들어보세요.</p>
            </div>
          ) : (
            <ul className="admin-content-list" aria-busy={projects.isFetching}>
              {recentProjects.map((project) => (
                <li className="border-(--admin-border) [&+li]:border-t" key={project.id}>
                  <Link
                    className="flex min-h-12 items-center justify-between gap-4 px-4 py-3 hover:bg-slate-50 sm:px-5"
                    href={`/admin/projects/${project.id}`}
                  >
                    <div className="grid min-w-0 gap-1">
                      <span className="admin-content-title">{project.title}</span>
                      <div className="admin-muted flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                        <span>{project.template === 'work' ? '업무 경험' : '프로젝트'}</span>
                        <time dateTime={project.updatedAt}>
                          {new Date(project.updatedAt).toLocaleDateString('ko-KR')} 수정
                        </time>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="admin-publish-badge" data-published={project.isPublished}>
                        {project.isPublished ? '공개 중' : '비공개'}
                      </span>
                      <ArrowUpRight size={16} aria-hidden />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ))}
      </section>
      <section className="admin-dashboard-section" aria-labelledby="admin-content-heading">
        <div className="admin-section-heading">
          <h2 id="admin-content-heading">콘텐츠 관리</h2>
        </div>
        <div className="admin-dashboard-grid">
          {cards.map(({ href, title, description, icon: Icon }) => (
            <Link key={href} href={href} className="admin-card admin-dashboard-card">
              <span className="admin-dashboard-icon">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3>
                {title}
                <ArrowUpRight size={18} aria-hidden="true" />
              </h3>
              <p className="admin-muted">{description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
