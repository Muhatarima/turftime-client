/** @type {import('next').NextConfig} */
const nextConfig = {
  // Send every /api request to our Express server
  async rewrites() {
    return [
      { source: "/api/:path*", destination: `${process.env.API_URL}/api/:path*` },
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
