// Genera public/cv/*.pdf imprimiendo /cv/ y /en/cv/ con Chrome o Edge en modo headless.
// Requiere el sitio corriendo (npm run dev). Uso: npm run cv:pdf [-- http://localhost:4321]
import { execFileSync } from "node:child_process";
import { mkdirSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { findBrowser } from "./browser.mjs";

const base = process.argv[2] ?? "http://localhost:4321";
const browser = findBrowser();

const outDir = resolve("public/cv");
mkdirSync(outDir, { recursive: true });

for (const [locale, path] of [["es", "/cv/"], ["en", "/en/cv/"]]) {
  const out = resolve(outDir, `rolando-yanique-cv-${locale}.pdf`);
  execFileSync(browser, [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--virtual-time-budget=5000",
    `--print-to-pdf=${out}`,
    new URL(path, base).href
  ], { stdio: "ignore" });
  console.log(`${out} (${Math.round(statSync(out).size / 1024)} KB)`);
}
