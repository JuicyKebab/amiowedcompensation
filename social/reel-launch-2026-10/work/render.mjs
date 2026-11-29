import { chromium } from 'playwright-core';
import fs from 'fs';
import { pathToFileURL } from 'url';
const mode = process.argv[2] || 'probe';
const DIR = process.cwd();
const b = await chromium.launch({ channel: 'chrome' });
const ctx = await b.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();
await p.goto(pathToFileURL(DIR + '/scene.html').href, { waitUntil: 'load' });
await p.evaluate(() => document.fonts.ready);
async function shot(t, path) {
  await p.evaluate((tt) => window.seek(tt), t);
  await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  await p.screenshot({ path });
}
if (mode === 'probe') {
  fs.mkdirSync('probe', { recursive: true });
  const times = { '01_hookflap':0.8,'02_hookH':2.2,'03_s1to2':3.2,'04_count':4.0,'05_reveal':5.8,'06_check0':7.0,'07_typing':8.1,'08_press':8.55,'09_result':9.4,'10_route':11.3,'11_routeeq':12.7,'12_honest':15.3,'13_cta':18.2,'14_s5to6':16.5 };
  for (const [k, t] of Object.entries(times)) await shot(t, `probe/${k}.png`);
  console.log('probe done');
} else {
  fs.mkdirSync('frames', { recursive: true });
  const FPS = 30, DUR = 19.0, N = Math.round(FPS * DUR);
  for (let i = 0; i < N; i++) { await shot(i / FPS, `frames/f${String(i).padStart(4, '0')}.png`); if (i % 60 === 0) console.log('frame', i, '/', N); }
  console.log('frames done', N);
}
await b.close();
