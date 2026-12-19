// Detail-Shots: SectionHeadings und Deko-Kollisionen
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle', timeout: 30000 });
  const shots = path.join(__dirname, 'shots', 'validate');
  const headings = page.locator('h2');
  const n = await headings.count();
  for (let i = 0; i < n; i++) {
    // Eltern-Container (inkl. Deko drumherum) screenshotten, scrollt automatisch
    await headings.nth(i).locator('..').locator('..').screenshot({
      path: path.join(shots, `detail-heading-${i}.png`),
    });
    console.log(i, await headings.nth(i).innerText());
  }
  await browser.close();
})().catch((e) => { console.error('FAIL:', e.message); process.exit(1); });
