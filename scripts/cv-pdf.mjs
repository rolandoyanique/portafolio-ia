// Genera public/cv/*.pdf imprimiendo /cv/ y /en/cv/ con Chrome o Edge en modo headless.
// Requiere el sitio corriendo (npm run dev). Uso: npm run cv:pdf [-- http://localhost:4321]
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { resolve } from "node:path";

const base = process.argv[2] ?? "http://localhost:4321";
const candidates = [
  process.env.BROWSER,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium"
].filter(Boolean);
const browser = candidates.find((path) => existsSync(path));
if (!browser) {
  console.error("No se encontró Chrome ni Edge. Define BROWSER con la ruta del ejecutable.");
  process.exit(1);
}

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
