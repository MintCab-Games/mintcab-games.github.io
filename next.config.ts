import type { NextConfig } from "next";

// Static export for GitHub Pages (a root user/org site, so no basePath).
// trailingSlash makes every page a folder with index.html, which GitHub Pages serves at /page/.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
