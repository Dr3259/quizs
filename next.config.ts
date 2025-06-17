
import type {NextConfig} from 'next';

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
      // Removed placehold.co as we are using a local static image for the hero.
      // If you use other images from placehold.co elsewhere, you might want to keep it.
    ],
  },
};

export default nextConfig;
