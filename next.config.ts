import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: "/blog-details",
        destination: "/news-details",
        permanent: false,
      },
      {
        source: "/new-password-2",
        destination: "/new-password",
        permanent: false,
      },
      {
        source: "/index-2",
        destination: "/",
        permanent: false,
      },
      {
        source: "/index-4",
        destination: "/",
        permanent: false,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
