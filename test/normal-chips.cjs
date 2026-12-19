// Normalmodus-Chip-Inspektion: computed Styles aller word-chips + 2x Screenshot
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle', timeout: 30000 });
  await page.getByRole('button', { name: /normalmodus|normal mode/i }).click();
  await page.waitForTimeout(800);
  const styles = await page.evaluate(() => [...document.querySelectorAll('.word-chip')].map((el) => {
    const cs = getComputedStyle(el);
    return {
      word: el.textContent,
      bg: cs.backgroundColor,
      color: cs.color,
      border: cs.borderColor + ' ' + cs.borderWidth,
      shadow: cs.boxShadow,
      padding: cs.padding,
    };
  }));
  console.log(JSON.stringify(styles, null, 1));
  const h1 = page.locator('h1');
  await h1.screenshot({ path: path.join(__dirname, 'shots', 'validate', 'normal-h1.png') });
  await browser.close();
})().catch((e) => { console.error('FAIL:', e.message); process.exit(1); });
