/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",

  experimental: {
    serverActions: {
      bodySizeLimit: "100mb",
    },
  },

  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "api.namafoundation.org",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "api.namafoundation.org",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;