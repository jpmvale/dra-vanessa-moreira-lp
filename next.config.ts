import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.clinovi.afortioriit.com.br',
      },
    ],
  },
}

export default nextConfig
