const withAnalyzer = require("@next/bundle-analyzer")({
  enabled:
    process.env.ANALYZE === "true" && process.env.NODE_ENV !== "development",
});

// GITHUB_PAGES=true builds a fully static site into ./out for GitHub Pages.
// Other deployments (Cloudflare) keep the default Next.js build.
const isGitHubPages = process.env.GITHUB_PAGES === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  ...(isGitHubPages && {
    output: "export",
    images: { unoptimized: true },
    trailingSlash: true,
  }),
};

module.exports = withAnalyzer(nextConfig);
