import { Github, Globe, Server } from 'lucide-react';

import type { ProjectLink } from '@/types/projects';

export const PROJECT_LINKS = [
  { type: 'fe', label: 'FE', icon: Github },
  { type: 'be', label: 'BE', icon: Github },
  { type: 'demo', label: 'Demo', icon: Globe },
  { type: 'api', label: 'API', icon: Server },
] satisfies { type: ProjectLink['type']; label: string; icon: typeof Github }[];
