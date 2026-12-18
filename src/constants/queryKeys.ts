import type { Resource } from '@/types/admin';

export const QUERY_KEYS = {
  site: ['admin', 'site'] as const,
  list: (resource: Resource) => ['admin', resource] as const,
  detail: (resource: Resource, id: string) => ['admin', resource, id] as const,
};

export const PUBLIC_KEYS = {
  home: ['public', 'home'],
  site: ['public', 'site'],
  projects: ['public', 'projects'],
  project: (slug: string) => ['public', 'projects', slug] as const,
} as const;
