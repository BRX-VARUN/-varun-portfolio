/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.GITHUB_ACTIONS ? "/-varun-portfolio" : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
