/** @type {import('next').NextConfig} */
const isGhPages = process.env.GITHUB_PAGES === '1';

const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  ...(isGhPages
    ? {
        basePath: '/wrapped',
        assetPrefix: '/wrapped/',
      }
    : {}),
};

export default nextConfig;
