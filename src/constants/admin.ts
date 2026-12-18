import type { Resource } from '@/types/admin';

export const RESOURCE_LABELS: Record<Resource, string> = {
  projects: '프로젝트 · 업무 경험',
  experiences: '홈 타임라인',
  'tech-groups': '기술 그룹',
};

export function isResource(value: string): value is Resource {
  return Object.hasOwn(RESOURCE_LABELS, value);
}
