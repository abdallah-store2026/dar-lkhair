/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/dar-lkhair',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
