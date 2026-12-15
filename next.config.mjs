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
      // Local backend (php artisan serve)
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8000",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;