/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  reactStrictMode: false,
  eslint: {
    ignoreDuringBuilds: true
  },
  async rewrites() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "admin.example.com"
          }
        ],
        destination: "/admin/:path*"
      }
    ];
  },
  images: {
    // 운영 환경에서는 실제 이미지 호스트를 env로 주입 (NEXT_PUBLIC_IMAGE_HOST)
    remotePatterns: [
      ...(process.env.NEXT_PUBLIC_IMAGE_HOST
        ? [{ protocol: "https", hostname: process.env.NEXT_PUBLIC_IMAGE_HOST }]
        : []),
      {
        protocol: "https",
        hostname: "dashboard-sandbox.tosspayments.com"
      },
      {
        protocol: "https",
        hostname: "dashboard.tosspayments.com"
      }
    ]
  }
};

export default nextConfig;
