'use client';

import { ArrowDown, ArrowUp, Plus } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';

import { AdminSpinner } from '@/components/admin/AdminSpinner';
import ConfirmDelete from '@/components/admin/ConfirmDelete';
import { QueryStatus } from '@/components/admin/QueryStatus';
import { RESOURCE_LABELS } from '@/constants/admin';
import { useContentActions, useContentList } from '@/hooks/useAdmin';
import { apiError } from '@/lib/api';

import type { Resource } from '@/types/admin';

export default function ContentList({ resource }: { resource: Resource }) {
  const [search, setSearch] = useState('');
  const [visibility, setVisibility] = useState('all');
  const query = useContentList(resource);
  const { remove, reorder, publish } = useContentActions(resource);
  const busy = remove.isPending || reorder.isPending || publish.isPending;
  const feedback = { onError: (error: unknown) => toast.error(apiError(error)) };
  const items = query.data ?? [];
  const keyword = search.trim().toLowerCase();
  const isFiltered = Boolean(keyword) || visibility !== 'all';
  const visibleItems = items
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => {
      if (visibility !== 'all' && item.isPublished !== (visibility === 'published')) return false;

      const fields = [item.title];
      if ('slug' in item) fields.push(item.slug);
      if ('organization' in item) fields.push(item.organization);
      return fields.some((field) => field.toLowerCase().includes(keyword));
    });
  const pendingLabel = remove.isPending
    ? '콘텐츠를 삭제하고 있습니다…'
    : reorder.isPending
      ? '표시 순서를 저장하고 있습니다…'
      : publish.isPending
        ? '공개 상태를 변경하고 있습니다…'
        : '최신 목록을 불러오고 있습니다…';

  function move(index: number, direction: number) {
    // 순서 저장에는 검색 결과가 아닌 전체 목록의 순서와 버전이 필요합니다.
    const destination = index + direction;
    if (isFiltered || busy || destination < 0 || destination >= items.length) return;

    const reordered = [...items];
    [reordered[index], reordered[destination]] = [reordered[destination], reordered[index]];
    reorder.mutate(
      reordered.map(({ id, version }) => ({ id, version })),
      { ...feedback, onSuccess: () => toast.success('표시 순서를 저장했습니다.') },
    );
  }

  function clearFilters() {
    setSearch('');
    setVisibility('all');
  }

  return (
    <div className="admin-page">
      <header className="admin-page-heading">
        <div className="admin-page-header">
          <h1 className="admin-title">{RESOURCE_LABELS[resource]}</h1>

          <p className="admin-muted">
            {resource === 'projects'
              ? '프로젝트와 업무 경험의 공개 상태와 표시 순서를 관리합니다.'
              : '공개 상태와 표시 순서를 관리합니다.'}
          </p>
        </div>
        <div className="admin-actions">
          {resource === 'projects' && (
            <Link
              className="admin-button admin-button-secondary"
              href="/admin/projects/new?type=work"
            >
              <Plus size={16} aria-hidden />새 업무 경험
            </Link>
          )}
          <Link className="admin-button" href={`/admin/${resource}/new`}>
            <Plus size={16} aria-hidden />
            {resource === 'projects' ? '새 프로젝트' : '새 콘텐츠'}
          </Link>
        </div>
      </header>
      {query.isPending ? (
        <QueryStatus />
      ) : query.isError && !query.data ? (
        <QueryStatus
          error={query.error}
          retry={() => void query.refetch()}
          pending={query.isFetching}
        />
      ) : (
        <>
          {(items.length > 0 || isFiltered) && (
            <div className="admin-card grid items-end gap-3 sm:grid-cols-[minmax(0,1fr)_10rem_auto]">
              <label className="grid min-w-0 gap-1 text-sm font-semibold">
                검색
                <input
                  className="admin-input"
                  type="search"
                  placeholder={
                    resource === 'projects'
                      ? '제목 또는 슬러그'
                      : resource === 'experiences'
                        ? '제목 또는 소속'
                        : '제목'
                  }
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </label>
              <label className="grid gap-1 text-sm font-semibold">
                공개 상태
                <select
                  className="admin-input"
                  value={visibility}
                  onChange={(event) => setVisibility(event.target.value)}
                >
                  <option value="all">전체</option>
                  <option value="published">공개 중</option>
                  <option value="private">비공개</option>
                </select>
              </label>
              {isFiltered && (
                <button
                  type="button"
                  className="admin-button admin-button-secondary"
                  onClick={clearFilters}
                >
                  필터 초기화
                </button>
              )}
            </div>
          )}
          <div className="admin-list-summary" role="status">
            <p>
              {isFiltered
                ? `검색 결과 ${visibleItems.length}개 / 전체 ${items.length}개`
                : `전체 ${items.length}개`}
            </p>
            {busy || query.isFetching ? (
              <span className="admin-actions admin-muted">
                <AdminSpinner />
                {pendingLabel}
              </span>
            ) : null}
            {isFiltered && (
              <p id="admin-reorder-hint" className="admin-muted">
                순서를 바꾸려면 검색과 필터를 초기화하세요.
              </p>
            )}
          </div>
          {query.isError && (
            <QueryStatus
              error={query.error}
              retry={() => void query.refetch()}
              pending={query.isFetching}
            />
          )}
          {items.length === 0 ? (
            <div className="admin-card admin-empty-state grid justify-items-center gap-2">
              <h2 className="font-semibold">아직 콘텐츠가 없습니다.</h2>
              <p className="admin-muted">상단의 버튼으로 첫 콘텐츠를 만들어보세요.</p>
            </div>
          ) : visibleItems.length === 0 ? (
            <div className="admin-card admin-empty-state grid justify-items-center gap-2">
              <h2 className="font-semibold">조건에 맞는 콘텐츠가 없습니다.</h2>
              <p className="admin-muted">검색어나 공개 상태를 바꿔보세요.</p>
            </div>
          ) : (
            <ul className="admin-content-list" aria-busy={busy || query.isFetching}>
              {visibleItems.map(({ item, index }) => (
                <li className="admin-content-row justify-between" key={item.id}>
                  <div className="flex min-w-0 flex-1 basis-full items-start gap-3 lg:basis-64">
                    <span
                      className="admin-content-order shrink-0"
                      aria-label={`표시 순서 ${index + 1}`}
                    >
                      {index + 1}
                    </span>
                    <div className="grid min-w-0 gap-1">
                      <Link className="admin-content-title" href={`/admin/${resource}/${item.id}`}>
                        {item.title}
                      </Link>
                      <div className="admin-muted flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                        {'template' in item && (
                          <>
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
                              {item.template === 'work' ? '업무 경험' : '프로젝트'}
                            </span>
                            <span>
                              {item.isPublished && item.showOnHome ? '홈에 표시 중' : '홈 미표시'}
                            </span>
                          </>
                        )}
                        <span>
                          {new Date(item.updatedAt).toLocaleDateString('ko-KR')} 수정 · v
                          {item.version}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="grid w-full grid-cols-2 items-center gap-2 sm:flex sm:flex-wrap lg:w-auto">
                    <button
                      className="admin-button-secondary admin-publish-button"
                      data-published={item.isPublished}
                      disabled={busy}
                      aria-label={`${item.title} ${item.isPublished ? '비공개로 변경' : '공개로 변경'}`}
                      onClick={() =>
                        publish.mutate(
                          { id: item.id, version: item.version, isPublished: !item.isPublished },
                          {
                            ...feedback,
                            onSuccess: () => toast.success('공개 상태를 변경했습니다.'),
                          },
                        )
                      }
                    >
                      {publish.isPending && publish.variables?.id === item.id ? (
                        <AdminSpinner />
                      ) : (
                        <span className="admin-status-dot" aria-hidden="true" />
                      )}
                      {item.isPublished ? '공개 중' : '비공개'}
                    </button>
                    <div
                      className="admin-reorder justify-end"
                      role="group"
                      aria-label={`${item.title} 표시 순서`}
                      aria-describedby={isFiltered ? 'admin-reorder-hint' : undefined}
                    >
                      <button
                        className="admin-button-secondary admin-icon-button"
                        aria-label={`${item.title} 위로 이동`}
                        disabled={isFiltered || busy || index === 0}
                        onClick={() => move(index, -1)}
                      >
                        <ArrowUp size={16} aria-hidden="true" />
                      </button>
                      <button
                        className="admin-button-secondary admin-icon-button"
                        aria-label={`${item.title} 아래로 이동`}
                        disabled={isFiltered || busy || index === items.length - 1}
                        onClick={() => move(index, 1)}
                      >
                        <ArrowDown size={16} aria-hidden="true" />
                      </button>
                    </div>
                    <Link
                      className="admin-button admin-button-secondary"
                      href={`/admin/${resource}/${item.id}`}
                    >
                      수정
                    </Link>
                    <ConfirmDelete
                      title={item.title}
                      pending={busy}
                      onConfirm={() =>
                        remove.mutate(
                          { id: item.id, version: item.version },
                          { ...feedback, onSuccess: () => toast.success('콘텐츠를 삭제했습니다.') },
                        )
                      }
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
          {(remove.isError || reorder.isError || publish.isError) && (
            <div role="alert" className="admin-card flex flex-col items-start gap-3 text-sm">
              <p className="whitespace-pre-wrap">
                {apiError(remove.error ?? reorder.error ?? publish.error)}
              </p>
              <button
                className="admin-button admin-button-secondary"
                onClick={() => {
                  remove.reset();
                  reorder.reset();
                  publish.reset();
                  void query.refetch();
                }}
              >
                최신 목록 다시 불러오기
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
