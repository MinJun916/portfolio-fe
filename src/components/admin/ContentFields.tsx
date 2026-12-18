'use client';

import { useId, useState } from 'react';
import { flushSync } from 'react-dom';

import {
  CONTENT_FIELDS,
  fieldDefault,
  PROJECT_CONTENT,
  PROJECT_FIELDS,
} from '@/constants/admin-fields';
import { cn } from '@/lib/utils';

import type { Field } from '@/constants/admin-fields';
import type { InputMap, ProjectInput, ProjectTemplate, SiteData } from '@/types/admin';
import type { ReactNode } from 'react';

type FieldValues = InputMap & { site: SiteData };
type ContentFieldsProps<K extends keyof FieldValues> = {
  kind: K;
  value: FieldValues[K];
  onChange: (value: FieldValues[K]) => void;
  editing?: boolean;
  disabled?: boolean;
};
type FieldEditorProps = {
  field: Field;
  value: unknown;
  onChange: (value: unknown) => void;
  disabled?: boolean;
  work?: boolean;
};
function replaceProperty(value: Record<string, unknown>, key: string, next: unknown) {
  const updated = { ...value };
  if (next === undefined) delete updated[key];
  else updated[key] = next;
  return updated;
}
function Disclosure({
  label,
  children,
  open,
}: {
  label: string;
  children: ReactNode;
  open?: boolean;
}) {
  return (
    <details className="admin-work-disclosure" open={open}>
      <summary>{label}</summary>
      <div className="admin-work-disclosure-content">{children}</div>
    </details>
  );
}
function FieldEditor({ field, value, onChange, disabled, work = false }: FieldEditorProps) {
  const id = useId();
  const items = Array.isArray(value) ? value : [];
  const [itemIds, setItemIds] = useState(() => items.map((_, index) => index));
  const [newItemId, setNewItemId] = useState<number>();
  // 캐시를 다시 조회해 목록 길이가 달라지면 행 식별자도 새로 맞춘다.
  if (itemIds.length !== items.length) {
    setItemIds(items.map((_, index) => index));
    setNewItemId(undefined);
  }
  if (field.fields || field.item) {
    if (field.optional && value === undefined) {
      return (
        <div className="admin-field">
          <button
            type="button"
            className="admin-button admin-button-secondary"
            disabled={disabled}
            onClick={() => onChange(fieldDefault(field))}
          >
            {field.label} 추가
          </button>
        </div>
      );
    }
    const objectValue = (value ?? {}) as Record<string, unknown>;
    const move = (index: number, offset: number) => {
      const next = [...items];
      [next[index], next[index + offset]] = [next[index + offset], next[index]];
      const nextIds = [...itemIds];
      [nextIds[index], nextIds[index + offset]] = [nextIds[index + offset], nextIds[index]];
      setItemIds(nextIds);
      onChange(next);
    };
    const label = field.item ? `${field.label} (${items.length}/${field.maxItems})` : field.label;
    const group = (
      <fieldset
        className={cn('admin-card admin-field admin-field-group', work && 'admin-work-group')}
        disabled={disabled}
      >
        <legend className={work ? 'sr-only' : 'admin-field-legend'}>{label}</legend>
        {field.optional && (
          <button
            type="button"
            className="admin-button admin-button-secondary"
            onClick={() => {
              if (hasContent(value) && !window.confirm(`${field.label} 내용을 제거할까요?`)) return;
              setItemIds([]);
              setNewItemId(undefined);
              onChange(undefined);
            }}
          >
            {field.label} 제거
          </button>
        )}
        {field.fields &&
          Object.entries(field.fields).map(([key, child]) => (
            <FieldEditor
              key={key}
              field={child}
              value={objectValue[key]}
              disabled={disabled}
              work={work}
              onChange={(next) => onChange(replaceProperty(objectValue, key, next))}
            />
          ))}
        {field.item && (
          <>
            {items.map((item, index) => {
              const title =
                field.itemTitleKey && item && typeof item === 'object'
                  ? (item as Record<string, unknown>)[field.itemTitleKey]
                  : item;
              const displayTitle =
                typeof title === 'string' && title.trim()
                  ? title.trim().slice(0, 100)
                  : `${field.item!.label} ${index + 1}`;
              const visibility =
                field.itemTitleKey === 'title' &&
                item &&
                typeof item === 'object' &&
                'isPublished' in item
                  ? item.isPublished
                    ? ' · 공개'
                    : ' · 비공개'
                  : '';
              const content = (
                <div key={itemIds[index]} className="admin-card admin-array-item">
                  {!work && (
                    <p className="admin-item-label">
                      {field.label} {index + 1}
                    </p>
                  )}
                  <FieldEditor
                    field={field.item!}
                    value={item}
                    disabled={disabled}
                    work={work}
                    onChange={(next) =>
                      onChange(items.map((current, i) => (i === index ? next : current)))
                    }
                  />
                  <div className="admin-actions admin-item-actions">
                    <button
                      type="button"
                      className="admin-button admin-button-secondary"
                      disabled={index === 0 || disabled}
                      aria-label={`${field.label} ${index + 1}번 위로 이동`}
                      onClick={() => move(index, -1)}
                    >
                      위로
                    </button>
                    <button
                      type="button"
                      className="admin-button admin-button-secondary"
                      disabled={index === items.length - 1 || disabled}
                      aria-label={`${field.label} ${index + 1}번 아래로 이동`}
                      onClick={() => move(index, 1)}
                    >
                      아래로
                    </button>
                    <button
                      type="button"
                      className="admin-button-secondary admin-button-danger"
                      disabled={disabled}
                      aria-label={`${field.label} ${index + 1}번 삭제`}
                      onClick={() => {
                        if (
                          hasContent(item) &&
                          !window.confirm(`“${displayTitle}” 항목을 삭제할까요?`)
                        )
                          return;
                        setItemIds(itemIds.filter((_, i) => i !== index));
                        onChange(items.filter((_, i) => i !== index));
                      }}
                    >
                      삭제
                    </button>
                  </div>
                </div>
              );
              return work ? (
                <Disclosure
                  key={itemIds[index]}
                  label={displayTitle + visibility}
                  open={itemIds[index] === newItemId ? true : undefined}
                >
                  {content}
                </Disclosure>
              ) : (
                content
              );
            })}
            <button
              type="button"
              className="admin-button admin-button-secondary"
              disabled={disabled || items.length >= (field.maxItems ?? 100)}
              onClick={() => {
                const nextId = Math.max(newItemId ?? -1, ...itemIds) + 1;
                setItemIds([...itemIds, nextId]);
                setNewItemId(nextId);
                onChange([...items, fieldDefault(field.item!)]);
              }}
            >
              {field.label} 추가
            </button>
          </>
        )}
      </fieldset>
    );
    return work && field.item ? <Disclosure label={label}>{group}</Disclosure> : group;
  }
  const required = !field.optional && !field.nullable && field.type !== 'textarea';
  const normalize = (next: string) =>
    next === '' && field.nullable ? null : next === '' && field.optional ? undefined : next;
  return (
    <div
      className={cn(
        'admin-field',
        field.type === 'textarea' && 'admin-field-wide',
        field.type === 'checkbox' && 'admin-checkbox-field',
      )}
    >
      <label htmlFor={id}>
        {field.label}
        {required && field.type !== 'checkbox' ? ' *' : ''}
      </label>
      {field.type === 'checkbox' ? (
        <input
          id={id}
          type="checkbox"
          checked={Boolean(value)}
          disabled={disabled}
          onChange={(event) => onChange(event.target.checked)}
        />
      ) : field.type === 'select' ? (
        <select
          id={id}
          className="admin-input"
          value={String(value ?? '')}
          required={required}
          disabled={disabled}
          aria-describedby={field.hint ? `${id}-hint` : undefined}
          onChange={(event) => onChange(normalize(event.target.value))}
        >
          {field.optional && <option value="">{field.emptyOptionLabel ?? '기본값 사용'}</option>}
          {field.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : field.type === 'textarea' ? (
        <textarea
          id={id}
          className="admin-input"
          rows={4}
          value={String(value ?? '')}
          maxLength={field.maxLength}
          disabled={disabled}
          aria-describedby={field.hint ? `${id}-hint` : undefined}
          onChange={(event) => onChange(normalize(event.target.value))}
        />
      ) : (
        <input
          id={id}
          className="admin-input"
          type={field.type ?? 'text'}
          value={typeof value === 'number' ? value : String(value ?? '')}
          required={required}
          maxLength={field.maxLength}
          pattern={field.pattern}
          min={field.type === 'number' ? 0 : undefined}
          max={field.type === 'number' ? 100000 : undefined}
          step={field.type === 'number' ? 1 : undefined}
          disabled={disabled}
          aria-describedby={field.hint ? `${id}-hint` : undefined}
          onChange={(event) =>
            onChange(
              field.type === 'number'
                ? event.target.value === ''
                  ? ''
                  : Number(event.target.value)
                : normalize(event.target.value),
            )
          }
        />
      )}
      {field.hint && (
        <small id={`${id}-hint`} className="admin-hint">
          {field.hint}
        </small>
      )}
    </div>
  );
}
function hasContent(value: unknown): boolean {
  if (typeof value === 'string') return value.length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return value !== null && typeof value === 'object' && Object.values(value).some(hasContent);
}
export function ContentFields<K extends keyof FieldValues>({
  kind,
  value,
  onChange,
  editing = false,
  disabled = false,
}: ContentFieldsProps<K>) {
  const [active, setActive] = useState(0);
  const fields = CONTENT_FIELDS[kind].fields!;
  const objectValue = value as unknown as Record<string, unknown>;
  const project = kind === 'projects' ? (value as ProjectInput) : undefined;
  const work = project?.template === 'work' ? project : undefined;
  const change = (key: string, next: unknown) => {
    if (key === 'template' && project && next !== project.template) {
      if (
        hasContent(project.content) &&
        !window.confirm('템플릿을 변경하면 기존 상세 콘텐츠가 초기화됩니다. 변경할까요?')
      )
        return;
      onChange({
        ...project,
        template: next,
        content: structuredClone(PROJECT_CONTENT[next as ProjectTemplate]),
      } as FieldValues[K]);
    } else {
      onChange(replaceProperty(objectValue, key, next) as FieldValues[K]);
    }
  };
  const renderField = ([key, field]: [string, Field]) => {
    const workLabel =
      key === 'title' ? '업무 경험 제목' : key === 'description' ? '업무 경험 소개' : undefined;
    return (
      <FieldEditor
        key={key}
        field={work && workLabel ? { ...field, label: workLabel } : field}
        value={objectValue[key]}
        disabled={disabled || (editing && key === 'slug')}
        onChange={(next) => change(key, next)}
      />
    );
  };
  const entries = Object.entries(fields);
  if (!project && kind !== 'site')
    return <div className="admin-fields">{entries.map(renderField)}</div>;

  const primary = ['slug', 'title', 'subtitle', 'description', 'role', 'period'];
  const settings = ['showOnHome', 'isPublished', 'sortOrder'];
  const template = ['category', 'template'];
  const detail = (
    <>
      {project && !work && (
        <FieldEditor
          key={project.template}
          field={PROJECT_FIELDS[project.template]}
          value={project.content}
          disabled={disabled}
          onChange={(content) => onChange({ ...project, content } as FieldValues[K])}
        />
      )}
      {work && (
        <div className="admin-work-content">
          <h2 className="admin-field-legend">업무 경험 상세</h2>
          {Object.entries(PROJECT_FIELDS.work.fields!).map(([key, field]) => (
            <FieldEditor
              key={key}
              field={field}
              value={work.content[key as keyof typeof work.content]}
              disabled={disabled}
              work
              onChange={(next) =>
                onChange({
                  ...work,
                  content: { ...work.content, [key]: next },
                } as FieldValues[K])
              }
            />
          ))}
        </div>
      )}
    </>
  );
  const panels = project
    ? [
        {
          label: '기본 정보',
          body: entries
            .filter(([key]) => primary.includes(key) || (!work && template.includes(key)))
            .map(renderField),
        },
        {
          label: '상세 내용',
          body:
            project.template === 'none' ? (
              <p className="admin-field-wide">
                기본 정보에서 상세 템플릿을 선택하면 내용을 작성할 수 있어요.
              </p>
            ) : (
              detail
            ),
        },
        {
          label: '이미지·링크·태그',
          body: entries
            .filter(([key]) => ![...primary, ...template, ...settings, 'seo'].includes(key))
            .map(renderField),
        },
        {
          label: '공개·검색 설정',
          body: entries.filter(([key]) => settings.includes(key) || key === 'seo').map(renderField),
        },
      ]
    : entries.map((entry) => ({ label: entry[1].label, body: renderField(entry) }));

  return (
    <div
      className="grid min-w-0 gap-5"
      onInvalidCapture={(event) => {
        const field = event.target;
        if (!(field instanceof HTMLElement)) return;
        // 브라우저가 첫 오류에 초점을 옮기기 전에 해당 구역과 접힌 항목을 연다.
        if (
          field !==
          event.currentTarget.querySelector('input:invalid, textarea:invalid, select:invalid')
        ) {
          event.preventDefault();
          return;
        }
        const panel = field.closest<HTMLElement>('[data-panel]');
        if (panel) flushSync(() => setActive(Number(panel.dataset.panel)));
        for (let parent = field.parentElement; parent; parent = parent.parentElement) {
          if (parent instanceof HTMLDetailsElement) parent.open = true;
        }
      }}
    >
      <div className="admin-sections" role="group" aria-label="편집 구역">
        {panels.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
          >
            {label}
          </button>
        ))}
      </div>
      {panels.map(({ label, body }, index) => (
        <div key={label} hidden={index !== active} data-panel={index}>
          <div className="admin-fields">{body}</div>
        </div>
      ))}
    </div>
  );
}
