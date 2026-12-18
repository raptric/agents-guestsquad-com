import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://agents.guestsquad.com",
  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },
});
