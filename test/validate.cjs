// Umfassende Validierung der Website gegen localhost:3000.
// Prueft: Status, Console-/Seitenfehler, externe Requests (Datenschutz),
// interne Links, gebrochene Bilder, fehlender alt-Text, horizontale
// Ueberlaeufe, Sprachwechsel, Darkmode, Normalmodus, E-Mail-Obfuskation.
// Screenshots landen in test/shots/validate/ (via test/.gitignore ignoriert).
// Aufruf aus dem Projektroot:
//   NODE_PATH=~/.npm/_npx/e41f203b7505f1fb/node_modules node test/validate.cjs
const { chromium, devices } = require('playwright');
const path = require('path');
const fs = require('fs');

const BASE = 'http://localhost:3000';
const SHOTS = path.join(__dirname, 'shots', 'validate');
fs.mkdirSync(SHOTS, { recursive: true });

const ROUTES = [
  ['/', 'home'],
  ['/ueber-mich', 'ueber-mich'],
  ['/projekte', 'projekte'],
  ['/faehigkeiten', 'faehigkeiten'],
  ['/erfolge', 'erfolge'],
  ['/hobbies', 'hobbies'],
  ['/kontakt', 'kontakt'],
  ['/impressum', 'impressum'],
  ['/datenschutz', 'datenschutz'],
];
const PROJECTS = ['allin-ai', 'daten-clustering', 'iot-management-plattform', 'mediaplayer-testsystem', 'pentest-management-tool', 'scan2cook'];
const EN_ROUTES = [
  ['/en', 'en-home'],
  ['/en/about', 'en-about'],
  ['/en/projects', 'en-projects'],
  ['/en/skills', 'en-skills'],
  ['/en/achievements', 'en-achievements'],
  ['/en/hobbies', 'en-hobbies'],
  ['/en/contact', 'en-contact'],
  ['/en/imprint', 'en-imprint'],
  ['/en/privacy', 'en-privacy'],
];

const issues = [];
const note = (msg) => { issues.push(msg); console.log(`ISSUE: ${msg}`); };

async function auditPage(page, label, { screenshot = true } = {}) {
  const errors = [];
  const external = [];
  const bad = [];
  const onConsole = (m) => { if (m.type() === 'error') errors.push(m.text()); };
  const onPageError = (e) => errors.push(String(e));
  const onRequest = (r) => {
    const u = r.url();
    if (!u.startsWith(BASE) && !u.startsWith('data:') && !u.startsWith('blob:')) external.push(u);
  };
  const onResponse = (r) => { if (r.status() >= 400) bad.push(`${r.status()} ${r.url()}`); };
  page.on('console', onConsole);
  page.on('pageerror', onPageError);
  page.on('request', onRequest);
  page.on('response', onResponse);

  const res = await page.goto(`${BASE}${label.path}`, { waitUntil: 'networkidle', timeout: 30000 });
  if (!res || res.status() !== 200) note(`${label.name}: Status ${res ? res.status() : 'keine Antwort'}`);

  // Horizontaerer Ueberlauf
  const overflow = await page.evaluate(() => document.scrollingElement.scrollWidth - window.innerWidth);
  if (overflow > 1) note(`${label.name}: horizontaler Ueberlauf um ${overflow}px`);

  // Gebrochene Bilder / fehlender alt-Text
  const imgs = await page.evaluate(() => [...document.querySelectorAll('img')].map((i) => ({
    src: i.getAttribute('src'), ok: i.complete && i.naturalWidth > 0, alt: i.getAttribute('alt'),
  })));
  for (const i of imgs) {
    if (!i.ok) note(`${label.name}: gebrochenes Bild ${i.src}`);
    if (i.alt === null) note(`${label.name}: Bild ohne alt-Attribut: ${i.src}`);
  }

  // Links/Buttons ohne zugaenglichen Namen
  const unnamed = await page.evaluate(() => {
    const els = [...document.querySelectorAll('a, button')];
    return els.filter((e) => !(e.innerText || '').trim() && !e.getAttribute('aria-label') && !e.querySelector('img[alt]:not([alt=""])')).length;
  });
  if (unnamed > 0) note(`${label.name}: ${unnamed} Link(s)/Button(s) ohne zugaenglichen Namen`);

  // Genau eine h1
  const h1s = await page.evaluate(() => document.querySelectorAll('h1').length);
  if (h1s !== 1) note(`${label.name}: ${h1s} h1-Elemente (erwartet: 1)`);

  // html-lang passt zur Route (de-DE bzw. en-US aus der locales-Konfig)
  const lang = await page.evaluate(() => document.documentElement.lang);
  const expected = label.path.startsWith('/en') ? 'en' : 'de';
  if (!lang.startsWith(expected)) note(`${label.name}: html lang="${lang}" (erwartet: ${expected}*)`);

  if (screenshot) {
    await page.screenshot({ path: path.join(SHOTS, `${label.name}.png`), fullPage: true });
  }

  page.off('console', onConsole);
  page.off('pageerror', onPageError);
  page.off('request', onRequest);
  page.off('response', onResponse);

  if (errors.length) note(`${label.name}: Console-/Seitenfehler: ${JSON.stringify(errors.slice(0, 3))}`);
  if (external.length) note(`${label.name}: EXTERNE Requests: ${JSON.stringify([...new Set(external)].slice(0, 5))}`);
  if (bad.length) note(`${label.name}: HTTP >= 400: ${JSON.stringify(bad.slice(0, 5))}`);

  // Interne Links sammeln (fuer den Link-Crawl)
  const links = await page.evaluate(() => [...document.querySelectorAll('a[href]')]
    .map((a) => a.getAttribute('href'))
    .filter((h) => h && (h.startsWith('/') || h.startsWith(window.location.origin))));
  return links;
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  // --- 1) Alle DE-Routen + Projektseiten ---
  const allLinks = new Set();
  for (const [route, name] of ROUTES) {
    const links = await auditPage(page, { path: route, name });
    links.forEach((l) => allLinks.add(l));
  }
  for (const slug of PROJECTS) {
    const links = await auditPage(page, { path: `/projekte/${slug}`, name: `projekt-${slug}` });
    links.forEach((l) => allLinks.add(l));
  }

  // --- 2) Alle EN-Routen (ohne Screenshots ausser Home/Projects) ---
  for (const [route, name] of EN_ROUTES) {
    const shot = name === 'en-home' || name === 'en-projects';
    const links = await auditPage(page, { path: route, name, screenshot: shot });
    links.forEach((l) => allLinks.add(l));
  }
  for (const slug of PROJECTS) {
    // EN-Projekt-Details nutzen dokumentierterweise /en/projekte/:slug
    // (Custom Paths auf dynamischen Routen: i18n-v10-Limitation, siehe [slug].vue)
    await auditPage(page, { path: `/en/projekte/${slug}`, name: `en-projekt-${slug}`, screenshot: false });
  }

  // --- 3) Link-Crawl: jede gesammelte interne URL muss 200 liefern ---
  const api = await ctx.request;
  for (const link of allLinks) {
    const url = link.startsWith('http') ? link : `${BASE}${link}`;
    if (url.startsWith(`${BASE}/projekte/`) || url.startsWith(`${BASE}/en/projekte/`)) continue; // schon geprueft
    try {
      const r = await api.get(url, { maxRedirects: 0, timeout: 10000 });
      const status = r.status();
      if (status >= 400) note(`Link ${link}: Status ${status}`);
      else if (status >= 300 && status < 400) {
        const loc = r.headers()['location'] || '';
        // mailto:-Redirects sind gewollt (serverseitige E-Mail-Aufloesung via /mail)
        if (!loc.startsWith('/') && !loc.startsWith(BASE) && !loc.startsWith('mailto:')) {
          note(`Link ${link}: Redirect auf extern ${loc}`);
        }
      }
    } catch (e) { note(`Link ${link}: ${e.message.split('\n')[0]}`); }
  }
  console.log(`LINK-CRAWL: ${allLinks.size} interne Links geprueft`);

  // --- 4) Sprachwechsel: DE -> EN -> DE auf der Startseite ---
  // Ausgangspunkt deterministisch auf Deutsch stellen: Das Cookie i18n_locale
  // steuert die Root-Weiterleitung (detectBrowserLanguage) — nach den EN-Audits
  // oben steht es auf "en" und "/" wuerde nach /en umleiten.
  await ctx.addCookies([{ name: 'i18n_locale', value: 'de', url: BASE }]);
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  const switchLang = async () => {
    const link = page.getByRole('link', { name: /sprache wechseln|switch language/i });
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle', timeout: 15000 }).catch(() => null),
      link.click(),
    ]);
  };
  await switchLang();
  let url = page.url();
  let lang = await page.evaluate(() => document.documentElement.lang);
  if (!url.includes('/en') || !lang.startsWith('en')) note(`Sprachwechsel DE->EN fehlgeschlagen: ${url} lang=${lang}`);
  else console.log('SPRACHWECHSEL DE->EN: OK ->', url);
  await switchLang();
  url = page.url();
  lang = await page.evaluate(() => document.documentElement.lang);
  if (url.includes('/en') || !lang.startsWith('de')) note(`Sprachwechsel EN->DE fehlgeschlagen: ${url} lang=${lang}`);
  else console.log('SPRACHWECHSEL EN->DE: OK ->', url);

  // --- 5) Darkmode-Toggle (ueber aria-label, nicht ueber Position) ---
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  const darkBefore = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  const modeToggle = page.getByRole('button', { name: /farbschema wechseln|toggle color scheme/i });
  await modeToggle.click();
  await page.waitForTimeout(400);
  const darkAfter = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  if (darkBefore === darkAfter) note('Darkmode-Toggle: Klasse hat sich nicht geaendert');
  else console.log(`DARKMODE: OK (${darkBefore} -> ${darkAfter})`);
  await page.screenshot({ path: path.join(SHOTS, 'dark-home.png'), fullPage: true });
  // zurueckschalten
  await modeToggle.click();
  await page.waitForTimeout(300);

  // --- 6) Normalmodus auf Start- und Projektseite (Labels zweisprachig) ---
  for (const [route, name] of [['/', 'normal-home'], ['/projekte', 'normal-projekte']]) {
    await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: /normalmodus|normal mode/i }).click();
    await page.waitForTimeout(600);
    const hasClass = await page.evaluate(() => !!document.querySelector('.normal-mode'));
    if (!hasClass) note(`Normalmodus ${route}: Klasse fehlt nach Klick`);
    await page.screenshot({ path: path.join(SHOTS, `${name}.png`), fullPage: true });
    await page.getByRole('button', { name: /art-modus|art mode/i }).click();
    await page.waitForTimeout(400);
  }
  console.log('NORMALMODUS: geprüft');

  // --- 7) E-Mail-Obfuskation: Klartext nur in Impressum/Datenschutz erlaubt ---
  for (const [route, name] of ROUTES) {
    await page.goto(`${BASE}${route}`, { waitUntil: 'domcontentloaded' });
    const html = await page.content();
    const hasMail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(html.replace(/&commat;|&#64;|&#x40;/g, '@'));
    const allowed = name === 'impressum' || name === 'datenschutz';
    if (hasMail && !allowed) note(`${name}: E-Mail-Adresse im Klartext im HTML`);
    if (!hasMail && allowed) console.log(`EMAIL ${name}: keine Klartext-Adresse gefunden (Pruefung noetig)`);
  }
  console.log('EMAIL-CHECK: fertig');

  // --- 8) Mobile: alle Hauptrouten auf Ueberlauf + Fehler pruefen ---
  const mctx = await browser.newContext({ ...devices['iPhone 13'] });
  const mpage = await mctx.newPage();
  for (const [route, name] of ROUTES) {
    await auditPage(mpage, { path: route, name: `mobile-${name}`, screenshot: name === 'home' || name === 'projekte' || name === 'kontakt' });
  }
  await mctx.close();

  await browser.close();
  console.log(`\n=== ERGEBNIS: ${issues.length} Problem(e) ===`);
  issues.forEach((i) => console.log(` - ${i}`));
})().catch((e) => { console.error('FAIL:', e.message.split('\n').slice(0, 6).join(' | ')); process.exit(1); });
