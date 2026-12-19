// Hochaufloesender Zoom auf die FeaturedProjects-Ueberschrift
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle', timeout: 30000 });
  const h = page.locator('h2', { hasText: 'AUSGEWÄHLTE' });
  await h.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const box = await h.boundingBox();
  console.log('heading box:', JSON.stringify(box));
  await page.screenshot({
    path: path.join(__dirname, 'shots', 'validate', 'zoom-featured.png'),
    clip: { x: box.x - 80, y: box.y - 80, width: 700, height: 220 },
  });
  // Welche Elemente liegen ueber dem Heading? (Elemente am Heading-Mittelpunkt)
  const info = await page.evaluate(() => {
    const h2 = [...document.querySelectorAll('h2')].find((e) => e.textContent.toLowerCase().includes('ausgewählte'));
    const r = h2.getBoundingClientRect();
    const els = document.elementsFromPoint(r.x + 30, r.y + r.height / 2);
    return els.slice(0, 6).map((e) => `${e.tagName}.${(e.getAttribute('class') || '').slice(0, 80)}`);
  });
  console.log('Elemente ueber Heading-Startr:', JSON.stringify(info));
  await browser.close();
})().catch((e) => { console.error('FAIL:', e.message); process.exit(1); });
