/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  async redirects() {
    return [
      // Enforce canonical www host (defense-in-depth alongside Vercel domain settings)
      {
        source: "/:path*",
        has: [{ type: "host", value: "techdefenderss.com" }],
        destination: "https://www.techdefenderss.com/:path*",
        permanent: true,
      },
      // Preserve SEO equity from legacy indexed blog URLs reported in Google Search Console
      {
        source: "/blog/zero-trust-architecture",
        destination: "/blog/zero-trust-cloud-infrastructure",
        permanent: true,
      },
      {
        source: "/blog/cloud-security-best-practices",
        destination: "/blog/zero-trust-cloud-infrastructure",
        permanent: true,
      },
      {
        source: "/blog/rising-threat-of-ransomware",
        destination: "/cybersecurity-services",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
