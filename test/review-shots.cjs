// Review-Screenshots ohne Reveal-Artefakte: reducedMotion 'reduce' schaltet
// die scroll-gesteuerten Einblend-Animationen laut main.css komplett ab.
const { chromium } = require('playwright');
const path = require('path');
const BASE = 'http://localhost:3000';
const SHOTS = path.join(__dirname, 'shots', 'validate');

const ROUTES = [
  ['/', 'home'], ['/ueber-mich', 'ueber-mich'], ['/projekte', 'projekte'],
  ['/faehigkeiten', 'faehigkeiten'], ['/erfolge', 'erfolge'], ['/hobbies', 'hobbies'],
  ['/kontakt', 'kontakt'], ['/impressum', 'impressum'], ['/datenschutz', 'datenschutz'],
  ['/projekte/allin-ai', 'projekt-allin-ai'],
  ['/en', 'en-home'], ['/en/projects', 'en-projects'],
];

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  for (const [route, name] of ROUTES) {
    await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle', timeout: 30000 });
    await page.screenshot({ path: path.join(SHOTS, `rm-${name}.png`), fullPage: true });
    console.log('Shot:', name);
  }
  await browser.close();
})().catch((e) => { console.error('FAIL:', e.message); process.exit(1); });
