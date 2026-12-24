/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  
  // PWA: registrar service worker
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript" },
          { key: "Cache-Control", value: "no-cache" },
        ],
      },
    ];
  },
};

export default nextConfig;