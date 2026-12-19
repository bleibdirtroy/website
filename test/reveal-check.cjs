// Prueft, ob data-reveal-Elemente beim echten Scrollen vollstaendig einblenden
// (Full-Page-Screenshots ohne Scrollen zeigen sie sonst auf opacity 0).
const { chromium } = require('playwright');
const path = require('path');
const BASE = 'http://localhost:3000';
const SHOTS = path.join(__dirname, 'shots', 'validate');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  for (const [route, name] of [['/', 'home'], ['/projekte', 'projekte']]) {
    await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' });
    // Schrittweise nach unten scrollen wie ein echter Nutzer
    const height = await page.evaluate(() => document.scrollingElement.scrollHeight);
    for (let y = 0; y < height; y += 450) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(120);
    }
    await page.waitForTimeout(500);
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll('[data-reveal]')]
        .map((el) => ({ op: getComputedStyle(el).opacity, cls: el.className.slice(0, 40) }))
        .filter((e) => Number(e.op) < 0.99),
    );
    console.log(`${name}: data-reveal-Elemente mit opacity < 1 nach Scrollen:`, JSON.stringify(hidden));
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(SHOTS, `${name}-scrolled.png`), fullPage: true });
  }
  await browser.close();
})().catch((e) => { console.error('FAIL:', e.message); process.exit(1); });
