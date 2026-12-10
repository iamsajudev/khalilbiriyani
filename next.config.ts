import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      ...Array.from({ length: 11 }, (_, index) => ({
        source: `/index-${index + 1}`,
        destination: "/",
        permanent: true,
      })),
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
        source: "/shop-grid-sidebar",
        destination: "/shop",
        permanent: true,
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
