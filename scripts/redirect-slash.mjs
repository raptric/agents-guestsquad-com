// The Vercel adapter matches redirect sources without a trailing slash only,
// so /old-page/ would 404. Let every page redirect accept both forms.
import { readFileSync, writeFileSync } from "node:fs";

const file = ".vercel/output/config.json";
const config = JSON.parse(readFileSync(file, "utf8"));
let changed = 0;
for (const route of config.routes) {
  if (route.status !== 301 || !route.headers?.Location || !route.src.endsWith("$")) continue;
  if (route.src.endsWith("\\.md$") || route.src.endsWith("/?$")) continue;
  route.src = `${route.src.slice(0, -1)}/?$`;
  changed++;
}
const expected = Object.keys(JSON.parse(readFileSync("src/data/redirects.json", "utf8"))).some((from) => !from.endsWith(".md"));
if (!changed && expected) throw new Error("redirect-slash: found no page redirects to update");
writeFileSync(file, JSON.stringify(config, null, 2));
console.log(`redirect-slash: ${changed} redirects accept a trailing slash`);
