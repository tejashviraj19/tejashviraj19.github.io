/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  output: "export", // fully static site -> deploy anywhere (Vercel, Netlify, GitHub Pages, Cloudflare Pages)
  trailingSlash: true,
  images: { unoptimized: true }, // images are pre-optimised to WebP in /public
  basePath,
  reactStrictMode: true,
};

export default nextConfig;
