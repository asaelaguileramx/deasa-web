/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Real vehicle photos will come from the inventory feed CDN later; add domains here.
    remotePatterns: [
      { protocol: "https", hostname: "**.blob.core.windows.net" },
      { protocol: "https", hostname: "images.deasaautosales.com" }
    ]
  }
};
export default nextConfig;
