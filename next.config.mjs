/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // static site: no server or backend needed
  images: { unoptimized: true },
  trailingSlash: true,
};
export default nextConfig;
