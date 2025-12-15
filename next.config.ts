import type {NextConfig} from 'next';
require('dotenv').config({ path: './.env.local' });

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
    ],
  },
  // The public directory is not automatically created.
  // This setting is not required for Next.js to serve files from the public directory
  // but can be useful for clarity or if moving the public directory.
  // By default, Next.js serves static files from the `public` directory at the project root.
  // Ensure the directory exists.
};

export default nextConfig;
