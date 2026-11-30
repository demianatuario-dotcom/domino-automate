import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ['firebase-admin', 'pg'],
  /* Routing handled by src/middleware.ts for full UTF-8 / percent-encoded support */
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Alt-Svc',
            value: 'clear',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
