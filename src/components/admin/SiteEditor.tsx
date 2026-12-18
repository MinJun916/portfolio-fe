'use client';

import { useState } from 'react';
import { toast } from 'sonner';

import { ContentFields } from '@/components/admin/ContentFields';
import { QueryStatus } from '@/components/admin/QueryStatus';
import { CONTENT_FIELDS, fieldDefault } from '@/constants/admin-fields';
import { useSaveSite, useSite } from '@/hooks/useAdmin';
import { useEditorDraft } from '@/hooks/useEditorDraft';
import { apiError } from '@/lib/api';

import { EditorBar } from './EditorBar';

import type { Site, SiteData } from '@/types/admin';

const EMPTY_SITE = fieldDefault(CONTENT_FIELDS.site) as SiteData;

export default function SiteEditor() {
  const query = useSite();
  const [reloadCount, setReloadCount] = useState(0);
  if (query.isPending) return <QueryStatus />;
  if (query.isError && query.data === undefined)
    return (
      <QueryStatus
        error={query.error}
        retry={() => void query.refetch()}
        pending={query.isFetching}
      />
    );
  if (query.data === undefined) return null;
  return (
    <Form
      key={reloadCount}
      site={query.data}
      reload={() =>
        void query.refetch().then((result) => {
          if (result.isSuccess) setReloadCount((count) => count + 1);
          else toast.error(apiError(result.error));
        })
      }
    />
  );
}

function Form({ site, reload }: { site: Site | null; reload: () => void }) {
  const draft = useEditorDraft(site?.data ?? EMPTY_SITE, site?.version);
  const save = useSaveSite();
  return (
    <form
      className="admin-editor admin-page"
      aria-busy={save.isPending}
      onSubmit={(event) => {
        event.preventDefault();
        if (draft.dirty && !save.isPending)
          save.mutate(
            { version: draft.version, data: draft.value },
            {
              onSuccess: () => {
                draft.clear();
                toast.success('사이트 콘텐츠를 저장했습니다.');
              },
            },
          );
      }}
    >
      <header className="admin-page-header">
        <p className="admin-eyebrow">SITE</p>
        <h1 className="admin-title">사이트 콘텐츠</h1>
        <p className="mt-2 text-sm text-stone-500">
          프로필, 소개, 섹션 문구와 검색 정보를 관리합니다.
        </p>
      </header>
      <fieldset disabled={save.isPending}>
        <ContentFields kind="site" value={draft.value} onChange={draft.change} />
      </fieldset>
      <EditorBar
        dirty={draft.dirty}
        pending={save.isPending}
        error={save.isError ? apiError(save.error) : undefined}
        reload={save.isError ? reload : undefined}
        label={site ? '변경사항 저장' : '사이트 콘텐츠 등록'}
        published
      />
    </form>
  );
}
