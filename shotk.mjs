import { chromium } from '@playwright/test';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome-stable' });
const shots = [
  ['https://egypti.pages.dev/en/places/kalabsha/', 1280, 1000, '/downloads/kalabsha-en.png'],
  ['https://egypti.pages.dev/ar/places/kalabsha/', 390, 900, '/downloads/kalabsha-ar.png'],
];
for (const [url, w, h, out] of shots) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const r = await p.goto(url, { waitUntil: 'networkidle' });
  console.log(url, r.status());
  await p.waitForTimeout(1200);
  await p.screenshot({ path: out, fullPage: true });
  await p.close();
}
await b.close();
