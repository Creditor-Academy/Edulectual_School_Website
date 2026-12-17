import fs from "node:fs";
import path from "node:path";

export function readPublicRoutes(root = process.cwd()) {
  const appSource = fs.readFileSync(path.join(root, "src/App.jsx"), "utf8");
  const routes = [];
  const seen = new Set();

  for (const match of appSource.matchAll(/path="([^"]+)"/g)) {
    const route = match[1];
    if (route === "*" || seen.has(route)) continue;
    seen.add(route);
    routes.push(route);
  }

  routes.sort((a, b) => {
    if (a === "/") return -1;
    if (b === "/") return 1;
    return a.localeCompare(b);
  });

  return routes;
}
