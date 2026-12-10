#!/usr/bin/env node
// Copies a project's theme file (docs/vrd/theme.js) into the THEME block of one or more VRD pages, in place.
// Usage: node apply-theme.mjs <theme.js> <vrd.html>...
import { readFileSync, writeFileSync } from "node:fs";

const [themeFile, ...pages] = process.argv.slice(2);
if (!themeFile || !pages.length) {
  console.error("Usage: node apply-theme.mjs <theme.js> <vrd.html>...");
  process.exit(1);
}
const theme = readFileSync(themeFile, "utf8").trim();
if (!/\bconst THEME\s*=/.test(theme) || /<\/script/i.test(theme)) {
  console.error(`${themeFile}: needs "const THEME=" and no </script>.`);
  process.exit(1);
}
const block = /(<script id="vrd-theme">\n)[\s\S]*?(\n<\/script>)/;
for (const page of pages) {
  const html = readFileSync(page, "utf8");
  if (!block.test(html)) {
    console.error(`${page}: no <script id="vrd-theme"> block.`);
    process.exitCode = 1;
    continue;
  }
  writeFileSync(page, html.replace(block, (_, open, close) => open + theme + close));
  console.log(`${page}: THEME updated.`);
}
