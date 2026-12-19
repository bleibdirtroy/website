// Vergleicht Hydration-Konsolenmeldungen auf / und /en
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  for (const route of ['/', '/en']) {
    const ctx = await browser.newContext({ locale: 'de-DE', viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const msgs = [];
    page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') msgs.push(m.type() + ': ' + m.text().slice(0, 300)); });
    page.on('pageerror', (e) => msgs.push('PAGEERROR: ' + e.message.slice(0, 300)));
    const res = await page.goto(`http://localhost:3000${route}`, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(1200);
    console.log(`=== ${route} -> ${res.status()} | title: ${await page.title()}`);
    console.log(msgs.length ? msgs.join('\n') : '(keine Konsolen-Fehler/Warnungen)');
    await ctx.close();
  }
  await browser.close();
})().catch((e) => { console.error('FAIL:', e.message); process.exit(1); });
