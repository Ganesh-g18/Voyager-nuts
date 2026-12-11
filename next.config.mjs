/** @type {import('next').NextConfig} */
// GitHub Pages serves this repo at /Voyager-nuts, so the build needs that
// prefix. The deploy workflow sets NEXT_PUBLIC_BASE_PATH. A local build
// without it stays at the site root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    unoptimized: true,
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
};
export default nextConfig;
