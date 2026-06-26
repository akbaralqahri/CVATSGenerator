/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // Don't block production builds on lint errors (keeps Vercel deploys green).
    ignoreDuringBuilds: true,
  },
  webpack: (config) => {
    // @react-pdf/renderer optionally pulls in "canvas"; alias it out for the browser bundle.
    config.resolve.alias = {
      ...config.resolve.alias,
      canvas: false,
    };
    return config;
  },
};

export default nextConfig;
