// Turns a drawing in draw.html into its poster picture and moving version.
//   npm install --no-save puppeteer-core     (once)
//   node posters/make.mjs <id> [<id> ...]    (no id: every poster)
// Needs Google Chrome, and ffmpeg for the moving version. CHROME can point to another browser.
import puppeteer from 'puppeteer-core';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const here = import.meta.dirname, FRAMES = 96;
const browser = await puppeteer.launch({ executablePath: process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--allow-file-access-from-files'] });
const open = async scale => { const p = await browser.newPage(); await p.setViewport({ width: 900, height: 1200, deviceScaleFactor: scale }); await p.goto('file://' + join(here, 'draw.html'), { waitUntil: 'networkidle0' }); await p.evaluate(() => document.fonts.ready); return p; };
const big = await open(1), small = await open(.72), all = await big.evaluate(() => ids), want = process.argv.slice(2).length ? process.argv.slice(2) : all;
for (const id of want) {
  if (!all.includes(id)) { console.log(`${id}: no drawing called that in draw.html`); process.exitCode = 1; continue; }
  await big.bringToFront(); await big.evaluate(i => show(i, 0), id); await big.screenshot({ path: join(here, id + '.webp'), type: 'webp', quality: 88 });
  const dir = mkdtempSync(join(tmpdir(), 'poster-')); await small.bringToFront();
  for (let k = 0; k < FRAMES; k++) { await small.evaluate((i, t) => show(i, t), id, k / FRAMES); await small.screenshot({ path: join(dir, String(k).padStart(3, '0') + '.jpg'), type: 'jpeg', quality: 93 }); }
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', '24', '-i', join(dir, '%03d.jpg'), '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', join(here, id + '.mp4')]);
  rmSync(dir, { recursive: true }); console.log(id);
}
await browser.close();
