import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname },
  async redirects() {
    return [{ source: '/events', destination: '/upcoming-events', permanent: false }];
  },
};

export default nextConfig;
