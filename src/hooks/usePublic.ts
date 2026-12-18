'use client';

import { useQuery } from '@tanstack/react-query';

import { PUBLIC_KEYS } from '@/constants/queryKeys';
import { publicService } from '@/services/public';

export function useHome() {
  return useQuery({
    queryKey: PUBLIC_KEYS.home,
    queryFn: ({ signal }) => publicService.home(signal),
  });
}

export function usePublicSite() {
  return useQuery({
    queryKey: PUBLIC_KEYS.site,
    queryFn: ({ signal }) => publicService.site(signal),
  });
}

export function useProjects() {
  return useQuery({
    queryKey: PUBLIC_KEYS.projects,
    queryFn: ({ signal }) => publicService.projects(signal),
  });
}

export function useProject(slug: string) {
  return useQuery({
    queryKey: PUBLIC_KEYS.project(slug),
    queryFn: ({ signal }) => publicService.project(slug, signal),
  });
}
