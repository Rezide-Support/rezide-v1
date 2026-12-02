/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental:{
    inlineCss:false
  },
  async rewrites() {
    return [
      {
        source: "/v1/admin/:path*",
        destination: "https://api.rezide.in/v1/admin/:path*", // Proxy to Backend
      },
      {
        source: "/v1/api/:path*",
        destination: "https://api.rezide.in/v1/:path*", // Proxy to Backend
      }
      // {
      //   source: "/image/:path*",
      //   destination: "http://localhost:2000/catalog/:path*", // Proxy to Image
      // },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.rezide.in",
      },
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
      {
        protocol: "https",
        hostname: "cdn.rezide.in",
      }
    ],
  },
  async headers() {
  return [
    {
      source: "/v1/:path*",
      headers: [
        { key: "Cache-Control", value: "no-store, no-cache, must-revalidate, proxy-revalidate" },
        { key: "Pragma", value: "no-cache" },
      ],
    },
  ];
},
};

export default nextConfig;
