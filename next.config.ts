import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  // Job Opportunities moved from /opportunities (2026-11-30); keep old
  // links and search results working.
  async redirects() {
    return [
      {
        source: '/opportunities',
        destination: '/job-opportunities',
        permanent: true,
      },
      {
        source: '/es/opportunities',
        destination: '/es/job-opportunities',
        permanent: true,
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
