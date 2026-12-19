// Screenshots fuer Design-Iterationen: Desktop + Mobile, Art-Modus,
// reducedMotion damit die Scroll-Reveal-Artefakte nicht mitmischen.
// Aufruf: NODE_PATH=~/.npm/_npx/e41f203b7505f1fb/node_modules node test/iter-shots.cjs <prefix>
const { chromium, devices } = require('playwright');
const path = require('path');

const PREFIX = process.argv[2] || 'iter';
const BASE = 'http://localhost:3000';
const SHOTS = path.join(__dirname, 'shots', 'validate');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const errors = [];

  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle', timeout: 30000 });
  await page.screenshot({ path: path.join(SHOTS, `${PREFIX}-hero.png`) });
  await page.screenshot({ path: path.join(SHOTS, `${PREFIX}-home.png`), fullPage: true });
  const overflowD = await page.evaluate(() => document.scrollingElement.scrollWidth - window.innerWidth);
  console.log('DESKTOP overflow:', overflowD);

  const mctx = await browser.newContext({ ...devices['iPhone 13'], reducedMotion: 'reduce' });
  const mp = await mctx.newPage();
  mp.on('pageerror', (e) => errors.push(String(e)));
  await mp.goto(`${BASE}/`, { waitUntil: 'networkidle', timeout: 30000 });
  await mp.screenshot({ path: path.join(SHOTS, `${PREFIX}-mobile-hero.png`) });
  await mp.screenshot({ path: path.join(SHOTS, `${PREFIX}-mobile.png`), fullPage: true });
  const overflowM = await mp.evaluate(() => document.scrollingElement.scrollWidth - window.innerWidth);
  console.log('MOBILE overflow:', overflowM);

  // Normalmodus-Kurzcheck: Deko muss weg, Chips transparent
  await page.getByRole('button', { name: /normalmodus|normal mode/i }).click();
  await page.waitForTimeout(500);
  const normal = await page.evaluate(() => ({
    confettiVisible: [...document.querySelectorAll('.geo-confetti')].some((el) => getComputedStyle(el).display !== 'none'),
    chipBg: getComputedStyle(document.querySelector('.word-chip')).backgroundColor,
    marquees: [...document.querySelectorAll('.marquee-band')].filter((el) => getComputedStyle(el).display !== 'none').length,
  }));
  console.log('NORMALMODUS:', JSON.stringify(normal));
  await page.screenshot({ path: path.join(SHOTS, `${PREFIX}-normal.png`), fullPage: true });

  console.log('ERRORS:', JSON.stringify(errors));
  await browser.close();
})().catch((e) => { console.error('FAIL:', e.message.split('\n').slice(0, 4).join(' | ')); process.exit(1); });
