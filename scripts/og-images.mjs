// Genera public/images/og/*.jpg (1200×630) capturando /og/<clave>/ con Chrome o Edge.
// Requiere el sitio corriendo (npm run dev). Uso: npm run og:images [-- http://localhost:4321]
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import sharp from "sharp";
import { findBrowser } from "./browser.mjs";

const base = process.argv[2] ?? "http://localhost:4321";
const browser = findBrowser();
const keys = await (await fetch(new URL("/og/keys.json", base))).json();
const outDir = resolve("public/images/og");
mkdirSync(outDir, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), "og-"));

for (const key of keys) {
  const png = join(tmp, `${key}.png`);
  execFileSync(browser, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    `--user-data-dir=${join(tmp, "profile")}`,
    "--window-size=1200,630",
    "--virtual-time-budget=5000",
    `--screenshot=${png}`,
    new URL(`/og/${key}/`, base).href
  ], { stdio: "ignore" });
  const out = join(outDir, `${key}.jpg`);
  await sharp(png).jpeg({ quality: 82, mozjpeg: true }).toFile(out);
  console.log(`${out} (${Math.round(statSync(out).size / 1024)} KB)`);
}
rmSync(tmp, { recursive: true, force: true });
