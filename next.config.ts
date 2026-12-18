import { DIAGRAM_ORIGIN } from './src/constants/work-diagrams';

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactCompiler: true,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: `frame-src ${DIAGRAM_ORIGIN || "'none'"}`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
