import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";
import redirects from "./src/data/redirects.json";

// Pages are prerendered (static). Only /mcp and /api/v1/* run as serverless functions.
export default defineConfig({
  site: "https://agents.guestsquad.com",
  output: "static",
  adapter: vercel(),
  redirects,
  trailingSlash: "ignore",
  build: { format: "directory" },
});
