/**
 * prerender.mjs
 *
 * Runs after "vite build" and "vite build --ssr" complete.
 * For each route, it calls the server-side render() function,
 * injects the HTML into the built index.html template,
 * and writes a static index.html file for that route.
 *
 * pathToFileURL is used everywhere file paths are converted to import()
 * URLs so that Windows absolute paths (C:\...) are handled correctly.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const ROUTES = [
  "/",
  "/case-study/vention",
  "/case-study/fabulingua",
  "/case-study/hippocratic-ai",
  "/case-study/helpcare-ai",
  "/case-study/elate-staffing",
  "/case-study/forplayers",
  "/case-study/crawford-thomas",
  "/case-study/connect-group",
];

async function prerender() {
  // Read the client-built index.html as the injection template
  const templatePath = path.resolve(__dirname, "dist", "index.html");
  const template = fs.readFileSync(templatePath, "utf-8");

  // Use pathToFileURL so Windows drive-letter paths become valid file:// URLs
  const serverEntryPath = path.resolve(
    __dirname,
    "dist",
    "server",
    "entry-server.js"
  );
  const serverEntryUrl = pathToFileURL(serverEntryPath).href;

  const { render } = await import(serverEntryUrl);

  console.log("\n[prerender] Generating static HTML files...\n");

  for (const url of ROUTES) {
    const appHtml = render(url);
    const html = template.replace("<!--app-html-->", appHtml);

    const outPath =
      url === "/"
        ? path.resolve(__dirname, "dist", "index.html")
        : path.resolve(__dirname, "dist", ...url.split("/").filter(Boolean), "index.html");

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, "utf-8");
    console.log(`  OK  ${url}  ->  ${path.relative(__dirname, outPath)}`);
  }

  console.log("\n[prerender] Done. Deploy the dist/ folder.\n");
}

prerender().catch((err) => {
  console.error("[prerender] Failed:", err);
  process.exit(1);
});
