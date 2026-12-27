// Ruta de Chrome o Edge para los scripts que capturan páginas (CV en PDF, imágenes OG).
import { existsSync } from "node:fs";

export function findBrowser() {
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
  return browser;
}
