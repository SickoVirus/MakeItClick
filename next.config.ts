import path from "node:path";
import type { NextConfig } from "next";

/* Cloudflare Pages sets CF_PAGES=1 on every build. There the site ships as plain
   files in `out/`, with the photos as they are: no server, so no image resizing.
   Anywhere else (Vercel, local) the build does not change. */
const staticExport: NextConfig =
  process.env.CF_PAGES === "1" ? { output: "export", images: { unoptimized: true } } : {};

const nextConfig: NextConfig = {
  ...staticExport,
  reactStrictMode: true,
  poweredByHeader: false,
  // Pin the workspace root: a stray lockfile further up the tree would
  // otherwise make Turbopack infer the home directory as the project root.
  turbopack: {
    root: path.resolve(process.cwd()),
  },
};

export default nextConfig;
