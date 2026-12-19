// Visueller Check der Website gegen den laufenden Dev-Server (localhost:3000).
// Aufruf aus dem Projektroot:
//   NODE_PATH=~/.npm/_npx/e41f203b7505f1fb/node_modules node test/visual-check.cjs
// (Playwright liegt im npx-Cache des Hosts, keine Installation noetig.
// Screenshots landen in test/shots/ und sind via test/.gitignore ignoriert.)
const { chromium } = require('playwright');
const path = require('path');

const SHOTS = path.join(__dirname, 'shots');
const BASE = 'http://localhost:3000';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));

  // 1) Art-Modus Desktop
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle', timeout: 30000 });
  console.log('MARQUEE:', JSON.stringify((await page.locator('.marquee-band').innerText()).replace(/\s+/g, ' ').slice(0, 120)));
  await page.screenshot({ path: path.join(SHOTS, 'art-desktop.png') });

  // 2) Normalmodus per Klick
  await page.getByRole('button', { name: 'Normalmodus' }).click();
  await page.waitForTimeout(700);
  console.log('NORMAL - Layout:', await page.evaluate(() => document.querySelector('.cubist-canvas')?.className));
  console.log('NORMAL - Portrait clip-path:', await page.evaluate(() => {
    const el = document.querySelector('.portrait-shard');
    return el ? getComputedStyle(el).clipPath : 'kein Element';
  }));
  await page.screenshot({ path: path.join(SHOTS, 'normal-desktop.png') });

  // 3) Zurueck in den Art-Modus
  await page.getByRole('button', { name: 'Art-Modus' }).click();
  await page.waitForTimeout(700);
  console.log('ART - Layout:', await page.evaluate(() => document.querySelector('.cubist-canvas')?.className));

  // 4) Mobile
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(SHOTS, 'art-mobile.png') });

  // 5) Unterseiten kurz durchgehen (Status + Console)
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const route of ['/ueber-mich', '/projekte', '/faehigkeiten', '/erfolge', '/hobbies', '/kontakt', '/impressum', '/datenschutz', '/en']) {
    const res = await page.goto(`${BASE}${route}`, { waitUntil: 'domcontentloaded', timeout: 20000 });
    console.log(`ROUTE ${route}: ${res?.status()}`);
  }

  console.log('CONSOLE_ERRORS:', JSON.stringify(errors));
  await browser.close();
})().catch((e) => { console.error('FAIL:', e.message.split('\n').slice(0, 6).join(' | ')); process.exit(1); });
