// Mobile-Interaktionen: Burger-Menue (oeffnen/Navigation/schliessen),
// Sprachwechsel, Darkmode, Normalmodus auf Touch-Geraet — plus Header-Fit
// auf schmalen Viewports (390 px und 320 px) und Tap-Target-Groessen.
// Aufruf aus dem Projektroot:
//   NODE_PATH=~/.npm/_npx/e41f203b7505f1fb/node_modules node test/mobile-check.cjs
const { chromium, devices } = require('playwright');
const path = require('path');

const BASE = 'http://localhost:3000';
const SHOTS = path.join(__dirname, 'shots', 'validate');
const issues = [];
const note = (m) => { issues.push(m); console.log(`ISSUE: ${m}`); };

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ ...devices['iPhone 13'] });
  await ctx.addCookies([{ name: 'i18n_locale', value: 'de', url: BASE }]);
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));

  await page.goto(`${BASE}/`, { waitUntil: 'networkidle', timeout: 30000 });

  // --- 1) Header-Fit: alle Controls sichtbar und im Viewport ---
  const fit = await page.evaluate(() => {
    const vw = window.innerWidth;
    const header = document.querySelector('header');
    const controls = [...header.querySelectorAll('a, button')].map((el) => {
      const r = el.getBoundingClientRect();
      return { label: el.getAttribute('aria-label') || el.innerText.trim().slice(0, 20), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width), h: Math.round(r.height), visible: r.width > 0 && r.height > 0 };
    });
    return { vw, overflow: document.scrollingElement.scrollWidth - vw, controls };
  });
  console.log('HEADER 390px overflow:', fit.overflow, 'Controls:', JSON.stringify(fit.controls));
  if (fit.overflow > 1) note(`Mobile 390px: horizontaler Ueberlauf ${fit.overflow}px`);
  for (const c of fit.controls) {
    if (c.visible && (c.left < 0 || c.right > fit.vw)) note(`Mobile 390px: Control "${c.label}" ragt aus dem Viewport (${c.left}..${c.right})`);
    if (c.visible && (c.w < 24 || c.h < 24)) note(`Mobile 390px: Tap-Target "${c.label}" zu klein (${c.w}x${c.h}, WCAG min. 24px)`);
  }

  // --- 2) Burger-Menue oeffnen ---
  // Stabiler Selektor ueber aria-expanded: das aria-label wechselt beim
  // Oeffnen von "Menü öffnen" zu "Schließen". Nach frischen Seitenladungen
  // kann der Klick vor der Hydration landen — deshalb mit Retry arbeiten.
  const burger = page.locator('header button[aria-expanded]');
  const openMenu = async (nameRe) => {
    for (let i = 0; i < 3; i++) {
      await burger.click();
      try {
        await page.getByRole('navigation', { name: nameRe }).waitFor({ state: 'visible', timeout: 2500 });
        return true;
      } catch { /* Klick vor Hydration verloren — erneut versuchen */ }
    }
    return false;
  };
  if (!await openMenu(/hauptnavigation|main navigation/i)) note('Burger-Menue lies sich nicht oeffnen');
  const expanded = await burger.getAttribute('aria-expanded');
  if (expanded !== 'true') note('Burger: aria-expanded nicht true nach Klick');
  const menuLinks = await page.getByRole('navigation', { name: /hauptnavigation|main navigation/i }).last().getByRole('link').allInnerTexts();
  console.log('MENUE offen, Links:', JSON.stringify(menuLinks.map((s) => s.trim())));
  if (menuLinks.length !== 7) note(`Burger-Menue: ${menuLinks.length} Links (erwartet: 7)`);
  await page.screenshot({ path: path.join(SHOTS, 'mobile-menu-open.png') });

  // --- 3) Navigation ueber das Menue; Panel muss sich schliessen ---
  // NuxtLink navigiert client-seitig: auf die URL warten, nicht auf load.
  // Bei geschlossenem Panel ist auf Mobile KEIN Navigation-Landmark im
  // Accessibility-Tree (Desktop-Nav ist display:none) — Erwartung also 0.
  const panelNav = page.getByRole('navigation', { name: /hauptnavigation|main navigation/i });
  await panelNav.last().getByRole('link', { name: /projekte|projects/i }).click();
  await page.waitForURL('**/projekte**', { timeout: 15000 }).catch(() => note(`Menue-Navigation: URL bleibt ${page.url()}`));
  await panelNav.waitFor({ state: 'hidden', timeout: 5000 })
    .then(() => console.log('MENUE-NAVIGATION: OK, Panel geschlossen ->', page.url()))
    .catch(() => note('Menue nach Navigation nicht geschlossen'));

  // --- 4) Sprachwechsel auf Mobile (Switcher liegt in der Top-Bar) ---
  const switchLang = async () => {
    const link = page.getByRole('link', { name: /sprache wechseln|switch language/i });
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle', timeout: 15000 }).catch(() => null),
      link.click(),
    ]);
  };
  await switchLang();
  let lang = await page.evaluate(() => document.documentElement.lang);
  if (!lang.startsWith('en')) note(`Mobile Sprachwechsel DE->EN: lang=${lang}, url=${page.url()}`);
  else console.log('MOBILE SPRACHWECHSEL DE->EN: OK ->', page.url());
  // Menue auf EN pruefen
  if (!await openMenu(/main navigation|hauptnavigation/i)) note('EN-Menue lies sich nicht oeffnen');
  const enLinks = await page.getByRole('navigation', { name: /main navigation|hauptnavigation/i }).last().getByRole('link').allInnerTexts();
  console.log('MENUE EN Links:', JSON.stringify(enLinks.map((s) => s.trim())));
  if (!enLinks.some((s) => /projects/i.test(s))) note('Menue nach Sprachwechsel nicht auf Englisch');
  await page.screenshot({ path: path.join(SHOTS, 'mobile-menu-en.png') });
  // zurueck zu DE (die volle Seitenladung beim Sprachwechsel setzt das
  // Menue ohnehin zurueck, ein vorheriges Schliessen ist nicht noetig)
  await switchLang();
  lang = await page.evaluate(() => document.documentElement.lang);
  if (!lang.startsWith('de')) note(`Mobile Sprachwechsel EN->DE: lang=${lang}, url=${page.url()}`);
  else console.log('MOBILE SPRACHWECHSEL EN->DE: OK ->', page.url());

  // --- 5) Darkmode auf Mobile ---
  const darkBefore = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  await page.getByRole('button', { name: /farbschema wechseln|toggle color scheme/i }).click();
  await page.waitForTimeout(400);
  const darkAfter = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  if (darkBefore === darkAfter) note('Mobile Darkmode: Klasse unveraendert');
  else console.log(`MOBILE DARKMODE: OK (${darkBefore} -> ${darkAfter})`);
  await page.screenshot({ path: path.join(SHOTS, 'mobile-dark.png') });
  await page.getByRole('button', { name: /farbschema wechseln|toggle color scheme/i }).click();
  await page.waitForTimeout(300);

  // --- 6) Normalmodus auf Mobile (Icon-Button) ---
  await page.getByRole('button', { name: /normalmodus|normal mode/i }).click();
  await page.waitForTimeout(500);
  const normalOn = await page.evaluate(() => !!document.querySelector('.normal-mode'));
  if (!normalOn) note('Mobile Normalmodus: Klasse fehlt nach Klick');
  else console.log('MOBILE NORMALMODUS: OK');
  await page.screenshot({ path: path.join(SHOTS, 'mobile-normal.png'), fullPage: false });
  await page.getByRole('button', { name: /art-modus|art mode/i }).click();
  await page.waitForTimeout(400);

  // --- 7) Schmaler Viewport 320 px: Header-Fit ---
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  const fit320 = await page.evaluate(() => {
    const vw = window.innerWidth;
    const header = document.querySelector('header');
    const controls = [...header.querySelectorAll('a, button')].map((el) => {
      const r = el.getBoundingClientRect();
      return { label: el.getAttribute('aria-label') || el.innerText.trim().slice(0, 20), left: Math.round(r.left), right: Math.round(r.right), visible: r.width > 0 };
    });
    return { vw, overflow: document.scrollingElement.scrollWidth - vw, controls };
  });
  console.log('HEADER 320px overflow:', fit320.overflow, 'Controls:', JSON.stringify(fit320.controls));
  if (fit320.overflow > 1) note(`Mobile 320px: horizontaler Ueberlauf ${fit320.overflow}px`);
  for (const c of fit320.controls) {
    if (c.visible && (c.left < 0 || c.right > fit320.vw)) note(`Mobile 320px: Control "${c.label}" ragt aus dem Viewport (${c.left}..${c.right})`);
  }
  await page.screenshot({ path: path.join(SHOTS, 'mobile-320-header.png') });

  if (errors.length) note(`Console-/Seitenfehler: ${JSON.stringify(errors.slice(0, 3))}`);
  await browser.close();
  console.log(`\n=== ERGEBNIS: ${issues.length} Problem(e) ===`);
  issues.forEach((i) => console.log(` - ${i}`));
})().catch((e) => { console.error('FAIL:', e.message.split('\n').slice(0, 6).join(' | ')); process.exit(1); });
