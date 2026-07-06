import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/* On GitHub Pages a project site is served from a sub-path
 * (https://<user>.github.io/<repo>/), so assets need a basePath. A
 * user/org site or custom domain is served from the root and needs none.
 * The deploy workflow sets PAGES_BASE_PATH accordingly; locally it is empty. */
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Static export for production (deployed as static files on GitHub Pages).
  // In dev we keep the normal server so Turbopack HMR works.
  ...(isDev ? {} : { output: "export", distDir: "out" }),
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  reactStrictMode: false,
  // Expose the base path to client code so asset URLs (e.g. <img src>) resolve.
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
