import type { ContentMap, Site } from '@/types/admin';

export type PublicCard = Omit<ContentMap['projects'], 'content'>;
export type Home = {
  site: Site;
  experiences: ContentMap['experiences'][];
  techGroups: ContentMap['tech-groups'][];
  projects: PublicCard[];
};
