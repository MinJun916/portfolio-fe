import { useState } from 'react';

import { useUnsavedChanges } from './useUnsavedChanges';

export function useEditorDraft<T>(initial: T, version?: number) {
  // 다시 조회해도 편집을 시작한 버전으로 저장해야 다른 사람의 수정을 덮어쓰지 않는다.
  const [draft, setDraft] = useState<{ value: T; version?: number }>();
  useUnsavedChanges(!!draft);
  return {
    value: draft ? draft.value : initial,
    version: draft ? draft.version : version,
    dirty: !!draft,
    change(value: T) {
      setDraft(
        JSON.stringify(value) === JSON.stringify(initial)
          ? undefined
          : { value, version: draft ? draft.version : version },
      );
    },
    clear: () => setDraft(undefined),
  };
}
