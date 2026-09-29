import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const outDir = "dist/spa";
const { paths, renderHead } = await import(pathToFileURL(join(process.cwd(), "dist/seo/prerender.js")).href);

const template = readFileSync(join(outDir, "index.html"), "utf-8");
const titleTag = /<title>[\s\S]*?<\/title>/;
if (!titleTag.test(template)) throw new Error("index.html has no <title> to replace");

// Untouched copy used as the SPA fallback for routes without a pre-rendered page.
writeFileSync(join(outDir, "app.html"), template);

for (const path of paths) {
  const html = template.replace(titleTag, renderHead(path));
  const file = path === "/" ? join(outDir, "index.html") : join(outDir, path.slice(1) + ".html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log("prerendered", path, "->", file);
}

rmSync("dist/seo", { recursive: true, force: true });
