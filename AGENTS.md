# AGENTS.md — Arbeitsstand & Wissen für kommende Sitzungen

Letzte Aktualisierung: Session "Kreativ-Iteration geometrisch verspielter" (Iteration 1+2 fertig).
Normalmodus-Regression: Fix in main.css editiert, aber NOCH NICHT verifiziert — die Session wurde
von Adrian an dieser Stelle gestoppt ("schreibe die agents.md und dann mach nichts mehr weiter").
Nächste Session: erst verifizieren, dann Lint/Validierung; Commit/Push nur nach Rückversicherung
(siehe Abschnitt 6 und 9).

## 1. Projekt

Persönliche Website für **Adrian Germeck** (M.Sc. Software Engineer, München).
Nuxt-4-App mit zweisprachigem Content (DE Default, EN via Präfix), kubistischem
"Art-Modus" als Default-Design und schlichtem "Normalmodus" als Opt-out.

- **Verbindliche Spezifikation: `plan.md`** (Im Repo-Root). Bei Konflikten gilt plan.md,
  danach diese Datei, danach Absprache mit Adrian.
- **Kommunikation mit Adrian auf Deutsch.**
- Repo-Root: `/home/troy/Projekte/webseite/adriangermeck`

## 2. Verbindliche Regeln von Adrian (nicht ohne Nachfrage brechen)

**Erlaubt:**
- `npm run lint` / `npm run lint:fix`
- Read-only Kommandos, Datei-Edits, Playwright-Tests
- **Node-Befehle direkt ausführen** (ausdrücklich erlaubt)
- Dev-Server läuft auf `localhost:3000` und wird **von Adrian** gestartet/neu gestartet

**Verboten ohne ausdrückliche Aufforderung:**
- Server starten/stoppen (auch nicht "mal kurz neu starten" — Adrian macht das)
- Package-Installationen
- `npm run build`
- Git-Commit oder Push (Adrian committet selbst; nur auf explizite Aufforderung committen,
  dann mit dem Mistral-Vibe-Co-Author-Trailer)

**Inhaltliche Regeln:**
- Tailwind-First: so wenig eigenes CSS wie möglich (Utilities in `main.css` nur für
  Palette/Keyframes/Modus-Logik)
- Keine externen Daten zur Laufzeit (Datenschutz): Fonts self-hosted via @nuxt/fonts,
  Icons lokal via `@iconify-json/lucide` (serverBundle), keine externen Requests
- E-Mail-Adresse nur serverseitig auflösen (Obfuskation), außer Klartext in Impressum/Datenschutz
- Impressum & Datenschutz nach deutschem Recht
- SSR Default, DE+EN über @nuxtjs/i18n

## 3. Tech-Stack & Projektstruktur

- Nuxt 4.7, Nuxt UI 4.13, Tailwind 4.3, Nuxt Content 3.17, @nuxtjs/i18n 10.8,
  @nuxt/fonts, @nuxtjs/sitemap, @nuxt/eslint, Vue 3.5
- `nuxt.config.ts`: i18n `strategy: 'prefix_except_default'`, `defaultLocale: 'de'`,
  Locales via `file: 'de.json'/'en.json'` (Default-langDir `i18n/locales/`),
  `detectBrowserLanguage` mit Cookie `i18n_locale`, `redirectOn: 'root'`
- Komponenten ohne Pfad-Prefix (`components: [{ path: '~/components', pathPrefix: false }]`)
- Wichtige Verzeichnisse:
  - `app/components/ui/` — CubistPortrait, GeoConfetti, MarqueeBand, SectionHeading, FacetShapes, NormalModeButton
  - `app/components/home/` — HeroSection, AboutTeaser, FeaturedProjects, ContactCta
  - `app/components/layout/` — AppHeader (Navigation, Sprachwechsler, Darkmode, Normalmodus-Button)
  - `app/pages/` — index, projekte (+[slug]), ueber-mich, faehigkeiten, Erfolge, hobbies, kontakt, impressum, datenschutz
  - `i18n/locales/de.json` + `en.json` — **alle** Texte
  - `content/` — Projekt-Markdown + Rechtsseiten (datenschutz.de.md etc.)
  - `app/assets/css/main.css` — Palette als CSS-Variablen, Utilities, Normalmodus-Block
  - `test/` — Playwright-Skripte (siehe Abschnitt 7), `test/.gitignore` ignoriert `shots/`

## 4. Design-System (Art-Modus = Default)

- Palette als CSS-Variablen in `main.css`: `--color-paper/-paper-deep/-ink/-ochre/-terracotta/-cubist/-olive/-on-accent/-crack`,
  `.dark`-Overrides, `--mode-art-*` für den Modusschalter. Nuxt-UI-Semantik ist gemappt.
- Utilities: `shadow-hard/-sm/-lg`, `.cubist-canvas`, `.facet-strip`, `.line-zigzag`,
  `@keyframes cubist-marquee`/`cubist-float`
- **Hero-Headline**: wortweise Collage-Chips (`.word-chip`) mit hartem Schatten, Schieflage
  (erst ab `sm:`), Hover strafft gestaffelt gerade. Chip-Farben via `chipClass()` in HeroSection:
  letztes Wort ochre, Index 1 Kontur-Schrift, Index 2 cubist-blau, sonst paper.
- **CubistPortrait**: 13 Splitter, exakte Kachelung (keine Überlappungen), Duotone.
  Desktop: Hover-Montage. Touch (`hover: none`): scroll-gesteuertes Zusammenfügen via
  `--assemble`-CSS-Var (0..1, gestaffelt via `data-delay`). Reduced Motion = statisch zusammengebaut.
- **GeoConfetti** (neu in Iteration 1): 8 gestreute SVG-Formen (circle/ring/square/triangle/plus/half/zigzag),
  schweben mit `cubist-float`, einzelne Formen `hidden sm:block`. Root `.geo-confetti`.
  Wird in Hero, AboutTeaser, FeaturedProjects, ContactCta eingesetzt.
- **Zwei gegenläufige Marquee-Bänder** im Hero (ochre vorwärts, terracotta rückwärts).
- **SectionHeading**: Ochre-Dreieck-Icon + Titel mit Risograph-Offset-Schatten
  (`sm:[text-shadow:8px_8px_0_var(--color-ochre)]`, auf Mobile bewusst kein Schatten,
  damit umbrechende Titel lesbar bleiben). `as`-Prop: `h2` Default, `h1` auf Unterseiten.
- **Normalmodus**: Cookie `normal-mode` (= '1'), Klasse `normal-mode` am Layout-Div,
  großer CSS-Block in `main.css` (ruhige Palette, Deko `display:none`, Catch-all
  `rotate/translate/scale: none !important`, Headline-Chips zurück zu nacktem Text).
  `NormalModeButton.vue` = Stil-Vorschau auf den Ziel-Modus.
- Scroll-Reveal rein CSS (`animation-timeline: view()`, `@supports`-Guard, Print-Guard).

## 5. i18n-Fallstricke (wichtig, kosten sonst Stunden)

1. **Marquee-Listen sind Semikolon-separierte Strings** in den Locale-JSONs
   (`"marquee": "Software Engineering;CI/CD;..."`), konsumiert via `t(key).split(';')`.
   - NICHT Pipe `|` separatieren: vue-i18n parst `|` als Plural-Form.
   - NICHT als JSON-Array mit `tm()/rt()`: **tm() liefert im Dev-Server auf dem Server
     Strings, auf dem Client kompilierte AST-Objekte → Hydration-Mismatch** (Father-Error
     "An error occurred", Title kaputt). Das wurde in dieser Session per Bisect bewiesen.
     Nach JSON-Strukturänderungen (Array↔String) hing der Client-Locale-Bundle außerdem
     im korrupten HMR-Zustand fest („Not found key" nur auf dem Client) — half nur
     **Dev-Server-Neustart durch Adrian**.
2. `t()` selbst ist auf Server und Client konsistent (auch mit Apostrophen wie "I'm").
3. Nuxt dekodiert Cookies mit JSON.parse → Vergleiche mit `String(cookie.value)==='1'`.
4. EN-Projekt-URLs sind dokumentierterweise `/en/projekte/:slug` (i18n-v10-Limitation,
   in `app/pages/projekte/[slug].vue` kommentiert).
5. Laufende Warnung (bekannt, unverändert): "I18n `baseUrl` is required to generate valid
   SEO tag links" — für Produktion `NUXT_SITE_URL`/baseUrl setzen.

## 6. Aktueller Arbeitsstand — HIER WEITERMACHEN

**Auftrag von Adrian (laufend):** "Mach die Seite geometrisch verspielter, schau sie dir
mit Playwright an, iteriere solange bis du zufrieden bist."

**Erledigt in dieser Session (alles uncommitted):**
- Iteration 1: `GeoConfetti.vue` neu; Hero-Headline als Collage-Chips; zweites Marquee-Band;
  `home.marquee2` in de.json/en.json; GeoConfetti in AboutTeaser/FeaturedProjects/ContactCta;
  `::selection` (ochre) + `:focus-visible` (3px ochre) in main.css.
- Hydration-Bug gefunden & gefixt (tm/rt → Semikolon-Strings, siehe Abschnitt 5.1).
- Iteration 2 (nach Screenshot-Review):
  - `FeaturedProjects.vue`: FacetShapes von `-left-16 top-10` (kollidierte mit der
    Überschrift) nach `-right-16 -top-10` verschoben; erster GeoConfetti-Kreis dort per
    `[&>svg:first-child]:hidden` ausgeblendet (kollidierte auf Desktop+Mobile mit der
    Überschrift/Beschreibung).
  - `SectionHeading.vue`: Textschatten 5px→8px und erst ab `sm:` (Mobile blieb verwaschen).
  - `MarqueeBand.vue`: `relative` auf den Root (Bänder lagen unter dem Hero-Splitter,
    der „Bruchglas" überdeckte).
- Screenshot-Review iter3: Desktop und Mobile sauber, kein Overflow, keine Konsolenfehler.

**Normalmodus-Bug: Fix editiert, aber NOCH NICHT verifiziert (Session hier gestoppt):**
Im **Normalmodus waren die Hero-Wörter „bin" und „Germeck." unsichtbar** (leere umrandete
Boxen in `test/shots/validate/iter3-normal.png`; EN betroffen: „Adrian"/„Germeck."). Ursache:
`chipClass()` vergibt `text-on-accent` (hell) für cubist-/ochre-Chips; der Normalmodus entfernt
die Chip-Hintergründe, aber nicht die helle Textfarbe → hell auf hell.
**Bereits editiert (unverifiziert):** in `app/assets/css/main.css` im Block
`.normal-mode .word-chip` wurde `color: var(--color-ink);` plus Kommentar ergänzt.
Spezifität 0,2,0 schlägt die Utility `text-on-accent`; kein `!important` nötig, die Farben
kommen aus Klassen, nicht aus Inline-Styles.
**Nächste Session zuerst:** `iter-shots.cjs iter4` laufen lassen und
`test/shots/validate/iter4-normal.png` ansehen — alle Hero-Wörter müssen im Normalmodus
lesbar sein (DE: „Hallo, ich bin Adrian Germeck.", EN entsprechend).

**Danach noch offen (Reihenfolge für die nächste Session):**
1. Normalmodus verifizieren (siehe oben).
2. `npm run lint` (letzte Edits: main.css, SectionHeading, FeaturedProjects, MarqueeBand, HeroSection).
3. `test/validate.cjs` und `test/mobile-check.cjs` komplett durchlaufen lassen (Regressionstest).
4. Adrian das Ergebnis zeigen; erst wenn er zufrieden ist, ist die Kreativ-Iteration done.
5. Commit + Push: Adrian hatte "und dann commiten und pushen" angefordert, dann aber mit
   "schreibe die agents.md und dann mach nichts mehr weiter" gestoppt → **vor dem Committen
   kurz rückversichern**, ob er es jetzt will. Es wurde noch nichts committet.

## 7. Playwright-/Test-Setup (funktionierend)

- Aufruf aus Projektroot:
  `NODE_PATH=~/.npm/_npx/e41f203b7505f1fb/node_modules node test/<script>.cjs`
  (Playwright kommt aus dem npx-Cache; Chromium in `~/.cache/ms-playwright/`).
- Smart-Approve blockiert gelegentlich inline `node -e` und /tmp-Zugriffe → Skripte als
  Dateien nach `test/` schreiben und so ausführen.
- Vorhandene Skripte (Plain-Node-CJS, noch NICHT auf `@playwright/test`-Specs umgestellt —
  Adrian wünscht sich langfristig den `import { test, expect } from '@playwright/test'`-Stil):
  - `validate.cjs` — Komplettvalidierung: 9 DE- + 9 EN-Routen, Console-Fehler, externe
    Requests, Bilder/alt, h1, html-lang, Overflow, Link-Crawl, Sprachwechsel, Darkmode,
    Normalmodus, E-Mail-Obfuskation
  - `mobile-check.cjs` — Burger-Menü, Sprachwechsel mobil, Header-Fit 390px/320px, Tap-Targets
  - `scroll-check.cjs` — Scroll-Montage des Portraits auf Touch
  - `iter-shots.cjs <prefix>` — Iterations-Screenshots (Desktop/Mobile/Normalmodus)
    nach `test/shots/validate/<prefix>-*.png`
  - `debug-error.cjs` — vergleicht Konsolen-Meldungen auf `/` und `/en`
  - `detail-shots.cjs`, `zoom-featured.cjs` — Detail-/Zoom-Screenshots (neu diese Session)
  - `reveal-check.cjs`, `review-shots.cjs`, `visual-check.cjs`, `lang-probe.cjs` — ältere Helfer
- Test-Lektionen:
  - Full-Page-Screenshots zeigen Scroll-Reveal-Elemente auf opacity 0 → Kontexte mit
    `reducedMotion: 'reduce'` erzeugen.
  - Burger-Locator stabil über `header button[aria-expanded]`; nach Full-Page-Load kann ein
    Klick vor Hydration landen → Retry-Helper + waitFor aufs Panel.
  - NuxtLink navigiert client-seitig → `waitForURL` statt `waitForLoadState`.
  - Scroll-Animationen laufen bidirektional (zurückscrollen = wieder zerstreut).

## 8. Weitere offene Punkte (aus früheren Sessions, unbestätigt)

- Kontakt-Seite verspricht Social-Media-Links, aber `app.config.ts`-Socials sind leer —
  URLs von Adrian nötig oder Text entschärfen.
- Projekt-Bilder sind noch Platzhalter (TODO).
- Ältere Testskripte auf `@playwright/test`-Spec-Stil umstellen (Adrians Wunsch).
- `baseUrl` für SEO-Tags setzen (siehe 5.5).

## 9. Git

- Adrian committet selbst (Ausnahme: ausdrückliche Aufforderung). Stand bei Session-Übergabe:
  alle Änderungen aus den Abschnitten 5+6 sind **uncommitted** im Working Tree — auch der
  Normalmodus-Fix aus Abschnitt 6. Adrian hatte "und dann commiten und pushen" gesagt und
  direkt danach gestoppt ("mach nichts mehr weiter"); es wurde **nichts** committet oder
  gepusht. Vor weiterem Arbeiten `git status`/`git diff` prüfen, um Adrians zwischenzeitliche
  Commits nicht zu übersehen.
