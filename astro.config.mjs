import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import node from "@astrojs/node";

// "hybrid": every page is pre-rendered to static HTML except the
// API endpoints (prerender = false), which run on the Node server.
export default defineConfig({
  site: process.env.SITE_URL || "http://localhost:4321",
  output: "hybrid",
  adapter: node({ mode: "standalone" }),
  integrations: [tailwind(), sitemap()],
});
