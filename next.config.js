/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  experimental: {
    serverActions: true,
  },
  async redirects() {
    return [
      {
        source: "/hobby/lsm-tree",
        destination: "https://screenshot-exact-replica-286.lovable.app/",
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;