/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // This is the critical line.
  images: {
    unoptimized: true,   // Required for static sites.
  },
  // Note: 'typedRoutes' is not a valid top-level Next config key here.
  // If you need typed routes, configure them per Next.js docs or upgrade Next and follow the new API.
};

export default nextConfig;
