import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import node from "@astrojs/node";

// Default: "hybrid" — every page is pre-rendered to static HTML except the
// API endpoints (prerender = false), which run on the Node server.
// PAGES_BASE (set by `npm run build:pages`): fully static build for GitHub
// Pages under /<repo>/; forms are then handled by the in-browser demo shim.
const pages = process.env.PAGES_BASE;
export default defineConfig(
  pages
    ? { site: "https://refat-dev.github.io", base: pages, output: "static", integrations: [tailwind(), sitemap()] }
    : { site: process.env.SITE_URL || "http://localhost:4321", output: "hybrid", adapter: node({ mode: "standalone" }), integrations: [tailwind(), sitemap()] },
);
