import { useEffect, useRef } from 'react';

import { AdminSpinner } from './AdminSpinner';

type Props = {
  dirty: boolean;
  pending: boolean;
  published: boolean;
  label: string;
  error?: string;
  reload?: () => void;
};

export function EditorBar({ dirty, pending, published, label, error, reload }: Props) {
  const button = useRef<HTMLButtonElement>(null);
  const editing = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (pending) return;
    if (document.activeElement === document.body) editing.current?.focus({ preventScroll: true });
    editing.current = null;
  }, [pending]);
  useEffect(() => {
    function save(event: KeyboardEvent) {
      if (
        !(event.metaKey || event.ctrlKey) ||
        event.key.toLowerCase() !== 's' ||
        event.altKey ||
        event.shiftKey ||
        event.isComposing
      )
        return;
      event.preventDefault();
      if (!button.current || button.current.disabled) return;
      editing.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      button.current.click();
    }
    window.addEventListener('keydown', save);
    return () => window.removeEventListener('keydown', save);
  }, []);

  return (
    <div className="admin-savebar">
      {error ? (
        <div
          role="alert"
          className="grid max-h-40 min-w-0 flex-1 gap-2 overflow-auto text-sm whitespace-pre-wrap text-red-700"
        >
          {error}
          {reload && (
            <button
              type="button"
              className="admin-button-secondary justify-self-start"
              onClick={() => {
                if (window.confirm('입력한 변경사항을 버리고 최신 콘텐츠를 불러올까요?')) reload();
              }}
            >
              최신 콘텐츠 불러오기
            </button>
          )}
        </div>
      ) : (
        <p role="status">
          {pending
            ? '저장 중…'
            : dirty
              ? published
                ? '저장하면 바로 공개됩니다'
                : '비공개로 저장됩니다'
              : '저장할 변경사항이 없습니다'}
        </p>
      )}
      <button
        ref={button}
        type="submit"
        className="admin-button"
        aria-keyshortcuts="Meta+S Control+S"
        disabled={!dirty || pending}
      >
        {pending && <AdminSpinner />}
        {pending ? '저장 중…' : label}
        <kbd className="hidden text-xs opacity-80 md:inline">⌘ / Ctrl S</kbd>
      </button>
    </div>
  );
}
