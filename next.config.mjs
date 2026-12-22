/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  output: "export",

  // Each page exports as a folder (/who-we-are/index.html) so the host
  // serves its real HTML at /who-we-are/ instead of the homepage.
  trailingSlash: true,

  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },

  compress: true,
  poweredByHeader: false,
};

export default nextConfig;