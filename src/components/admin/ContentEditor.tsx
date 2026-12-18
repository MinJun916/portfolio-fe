'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

import { ContentFields } from '@/components/admin/ContentFields';
import { QueryStatus } from '@/components/admin/QueryStatus';
import { RESOURCE_LABELS } from '@/constants/admin';
import { EMPTY_CONTENT, EMPTY_WORK_PROJECT, workContentError } from '@/constants/admin-fields';
import { useContentDetail, useSaveContent } from '@/hooks/useAdmin';
import { useEditorDraft } from '@/hooks/useEditorDraft';
import { apiError } from '@/lib/api';

import { EditorBar } from './EditorBar';

import type { ContentMap, InputMap, ProjectInput, Resource } from '@/types/admin';

export default function ContentEditor({
  resource,
  id,
  createWork,
}: {
  resource: Resource;
  id: string;
  createWork: boolean;
}) {
  const query = useContentDetail(resource, id);
  const [reloadCount, setReloadCount] = useState(0);
  if (id !== 'new' && query.isPending) return <QueryStatus />;
  if (id !== 'new' && query.isError && !query.data)
    return (
      <QueryStatus
        error={query.error}
        retry={() => void query.refetch()}
        pending={query.isFetching}
      />
    );
  return (
    <Editor
      key={`${resource}:${id}:${reloadCount}:${createWork}`}
      resource={resource}
      id={id}
      record={query.data}
      createWork={createWork}
      reload={() =>
        void query.refetch().then((result) => {
          if (result.isSuccess) setReloadCount((count) => count + 1);
          else toast.error(apiError(result.error));
        })
      }
    />
  );
}

function Editor({
  resource,
  id,
  record,
  createWork,
  reload,
}: {
  resource: Resource;
  id: string;
  record?: ContentMap[Resource];
  createWork: boolean;
  reload: () => void;
}) {
  const router = useRouter();
  const { id: _id, version, createdAt: _created, updatedAt: _updated, ...fields } = record ?? {};
  void _id;
  void _created;
  void _updated;
  const draft = useEditorDraft<InputMap[Resource]>(
    record
      ? (fields as InputMap[Resource])
      : createWork
        ? EMPTY_WORK_PROJECT
        : EMPTY_CONTENT[resource],
    version,
  );
  const input = draft.value;
  const [validationError, setValidationError] = useState<string>();
  const project = resource === 'projects' ? (input as ProjectInput) : undefined;
  const work = project?.template === 'work' ? project : undefined;
  const save = useSaveContent(resource, id);
  return (
    <form
      className="admin-editor admin-page"
      aria-busy={save.isPending}
      onSubmit={(event) => {
        event.preventDefault();
        if (save.isPending || !draft.dirty) return;
        const error =
          work?.slug === 'etc'
            ? '업무 경험 주소에 etc를 사용할 수 없습니다.'
            : work
              ? workContentError(work.content)
              : undefined;
        setValidationError(error);
        if (error) return;
        save.mutate(
          { input, version: draft.version },
          {
            onSuccess: (result) => {
              draft.clear();
              toast.success('콘텐츠를 저장했습니다.');
              if (id === 'new') router.replace(`/admin/${resource}/${result.id}`);
            },
          },
        );
      }}
    >
      <header className="admin-page-header">
        <Link className="text-sm text-stone-500 hover:underline" href={`/admin/${resource}`}>
          ← {RESOURCE_LABELS[resource]} 목록
        </Link>
        <h1 className="admin-title">
          {work ? '업무 경험' : RESOURCE_LABELS[resource]} {id === 'new' ? '생성' : '수정'}
        </h1>
        <p className="text-sm text-stone-500">
          {record
            ? `${'title' in record ? record.title : RESOURCE_LABELS[resource]} · ${record.isPublished ? '공개 중' : '비공개'}`
            : '새 콘텐츠는 기본적으로 비공개입니다.'}
        </p>
        {work && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
            <p>업무 경험과 개별 사례의 공개를 모두 선택해야 해당 사례를 볼 수 있어요.</p>
            {record?.isPublished && 'slug' in record && (
              <Link
                href={`/projects/${record.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-blue-700 underline underline-offset-4"
              >
                저장된 공개 화면 보기 ↗
              </Link>
            )}
          </div>
        )}
      </header>
      <fieldset disabled={save.isPending}>
        <ContentFields
          kind={resource}
          value={input}
          onChange={(value) => {
            draft.change(value);
            setValidationError(undefined);
          }}
          editing={id !== 'new'}
        />
      </fieldset>
      <EditorBar
        dirty={draft.dirty}
        pending={save.isPending}
        error={validationError ?? (save.isError ? apiError(save.error) : undefined)}
        reload={save.isError && id !== 'new' ? reload : undefined}
        label={id === 'new' ? (work ? '업무 경험 생성' : '콘텐츠 생성') : '변경사항 저장'}
        published={input.isPublished}
      />
    </form>
  );
}
