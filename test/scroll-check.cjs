// Check des scroll-gesteuerten Portrait-Zusammenfuegens (Touch) und des
// unveraenderten Hover-Verhaltens (Desktop) gegen localhost:3000.
// Aufruf aus dem Projektroot:
//   NODE_PATH=~/.npm/_npx/e41f203b7505f1fb/node_modules node test/scroll-check.cjs
const { chromium, devices } = require('playwright');
const path = require('path');

const SHOTS = path.join(__dirname, 'shots');
const BASE = 'http://localhost:3000';

const assembleValues = (page) => page.evaluate(() =>
  [...document.querySelectorAll('.portrait-shard')].map((s) => s.style.getPropertyValue('--assemble') || '0'),
);

(async () => {
  const browser = await chromium.launch({ headless: true });

  // --- 1) Touch-Geraet (iPhone 13): Scroll-Steuerung ---
  const mobile = await browser.newContext({ ...devices['iPhone 13'] });
  const page = await mobile.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));

  await page.goto(`${BASE}/`, { waitUntil: 'networkidle', timeout: 30000 });
  console.log('MOBILE hover:none matcht:', await page.evaluate(() => window.matchMedia('(hover: none)').matches));

  // Portrait-Position bestimmen und in drei Scroll-Stufen fahren:
  // Oberkante bei 90 % / 60 % / 30 % der Viewport-Hoehe.
  const absTop = await page.evaluate(() => {
    const el = document.querySelector('.cubist-portrait');
    return el.getBoundingClientRect().top + window.scrollY;
  });
  const vh = page.viewportSize().height;
  const stages = [
    ['scroll-start', 0.9],
    ['scroll-mid', 0.6],
    ['scroll-done', 0.3],
  ];
  for (const [name, frac] of stages) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.max(0, absTop - vh * frac));
    await page.waitForTimeout(250);
    const values = await assembleValues(page);
    console.log(`MOBILE ${name}:`, JSON.stringify(values));
    await page.screenshot({ path: path.join(SHOTS, `${name}.png`) });
  }

  // Reduced Motion: statisch zusammengefuegt, keine Listener noetig.
  const rm = await browser.newContext({ ...devices['iPhone 13'], reducedMotion: 'reduce' });
  const rmPage = await rm.newPage();
  await rmPage.goto(`${BASE}/`, { waitUntil: 'networkidle', timeout: 30000 });
  console.log('MOBILE reduced-motion assemble:', JSON.stringify(await assembleValues(rmPage)));
  await rm.close();
  await mobile.close();

  // --- 2) Desktop: Hoververhalten muss unveraendert bleiben ---
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const dPage = await desktop.newPage();
  dPage.on('pageerror', (e) => errors.push(String(e)));
  await dPage.goto(`${BASE}/`, { waitUntil: 'networkidle', timeout: 30000 });
  console.log('DESKTOP hover:none matcht:', await dPage.evaluate(() => window.matchMedia('(hover: none)').matches));
  const before = await dPage.evaluate(() => {
    const el = document.querySelector('.portrait-shard');
    return { translate: getComputedStyle(el).translate, assemble: el.style.getPropertyValue('--assemble') || '0' };
  });
  console.log('DESKTOP vor Hover:', JSON.stringify(before));
  await dPage.locator('.cubist-portrait').hover();
  await dPage.waitForTimeout(1200); // Transitions (500 ms) + max. Delay (410 ms)
  const after = await dPage.evaluate(() => {
    const el = document.querySelector('.portrait-shard');
    return { translate: getComputedStyle(el).translate, rotate: getComputedStyle(el).rotate };
  });
  console.log('DESKTOP nach Hover:', JSON.stringify(after));
  await dPage.screenshot({ path: path.join(SHOTS, 'desktop-hover.png') });
  await desktop.close();

  console.log('CONSOLE_ERRORS:', JSON.stringify(errors));
  await browser.close();
})().catch((e) => { console.error('FAIL:', e.message.split('\n').slice(0, 6).join(' | ')); process.exit(1); });
