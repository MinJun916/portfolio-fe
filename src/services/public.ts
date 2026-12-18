import axios from 'axios';

import { publicApi, unwrap } from '@/lib/api';

import type { ApiResponse, ContentMap, Site } from '@/types/admin';
import type { Home, PublicCard } from '@/types/public';

async function get<T>(path: string, signal?: AbortSignal) {
  return unwrap((await publicApi.get<ApiResponse<T>>(path, { signal })).data);
}

export const publicService = {
  home: (signal?: AbortSignal) => get<Home>('/home', signal),
  site: (signal?: AbortSignal) => get<Site>('/site', signal),
  projects: (signal?: AbortSignal) => get<PublicCard[]>('/projects', signal),
  async project(slug: string, signal?: AbortSignal) {
    if (slug.length > 120 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
    try {
      const project = await get<ContentMap['projects']>(`/projects/${slug}`, signal);
      return project.template === 'none' ? null : project;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) return null;
      throw error;
    }
  },
};
