# Projekt-Plan: Persönliche Website — Adrian Germeck

> **Für den KI-Agenten:** Dieses Dokument ist deine Arbeitsgrundlage. Lies es vollständig, bevor du mit der Implementierung beginnst. Es beschreibt Was, Warum und Wie der Website. Bei Unklarheiten frag nach, bevor du annimmst.

---

## 1. Projektübersicht

### Was wird gebaut?
Eine persönliche Portfolio- und Präsentationswebsite für **Adrian Germeck**. Die Seite stellt ihn als Person vor: Wer er ist, was er kann, was er gemacht hat, welche Projekte er realisiert hat, welche Erfolge er vorweisen kann und was seine Hobbies sind.

### Was wird NICHT gebaut?
- **Kein Login / keine Authentifizierung** — die Seite ist öffentlich lesbar, ohne Backend-Logins.
- **Kein CMS-Admin-Bereich** — Inhalte werden als Markdown-Dateien (Nuxt Content) gepflegt, nicht über ein UI.
- **Kein Shop, kein Buchungssystem, kein Kommentar-System.**
- **Kein Kontaktformular** — Kontakt läuft über die scraper-sichere E-Mail-Route (5.4) und Social Links.
- **Kein Tracking / keine Werbe-Netzwerke.**

### Zielgruppe
- Potenzielle Arbeitgeber / Kunden, die Adrian kennenlernen wollen
- Andere Entwickler / Kreative aus seinem Netzwerk
- Private Kontakte, die wissen wollen, woran er gerade arbeitet

### Tonalität
Professionell, aber persönlich. Nicht steif wie ein Lebenslauf, nicht albern. Authentisch und klar.

---

## 2. Tech-Stack (bereits installiert, nicht ändern)

| Technologie | Version | Zweck |
|---|---|---|
| **Nuxt** | 4.7.x | Full-Stack Vue Framework, SSR, file-based routing |
| **Nuxt UI** | 4.13.x | Komponenten-Bibliothek (125+ accessible Components) |
| **Tailwind CSS** | 4.3.x | Utility-First CSS, Mobile-First |
| **Nuxt Content** | 3.17.x | Markdown-basierte Inhaltsverwaltung |
| **@nuxt/fonts** | 1.2.x | Self-hosted Fonts (lokal, kein externes CDN) |
| **@nuxtjs/sitemap** | 9.x | Automatische sitemap.xml-Generierung |
| **@nuxtjs/i18n** | 10.x | Internationalisierung (Deutsch + Englisch) |
| **@nuxt/eslint** | 1.x | ESLint-Integration für Nuxt (lintet `.vue`/`.ts`, kennt Auto-Imports) |
| **TypeScript** | 6.x | Typsicherheit |

### Code-Qualität via CLI (verbindlich nutzen)
- **`npm run lint`** prüft alle `.vue`/`.ts`-Dateien (ESLint via `@nuxt/eslint`, Config: `eslint.config.mjs`). **Nach jeder Phase und vor jedem Abschluss ausführen** — keine neuen Lint-Fehler hinterlassen. Dies ist das einzige npm-Script, das der Agent eigenständig ausführen darf (weitere Betriebsregeln: siehe 7.0).
- **`npm run lint:fix`** behebt viele Befunde automatisch.
- Lint-Befunde nicht mit `eslint-disable` pauschal unterdrücken — nur in begründeten Einzelfall mit Kommentar.

### ESLint-Kriterien (festgelegt in `eslint.config.mjs`)
- **Errors (müssen behoben werden)**: `no-debugger`, `no-var`, `prefer-const`, `eqeqeq` (nur `===`), ungenutzte Variablen (`@typescript-eslint/no-unused-vars` + `vue/no-unused-vars`, mit `_`-Prefix als Ausnahme), `vue/no-mutating-props`, `vue/define-props-declaration` + `vue/define-emits-declaration` (Props/Emits müssen deklariert sein)
- **Warnings (sollen behoben werden)**: `no-console` (nur `warn`/`error` erlaubt), `@typescript-eslint/no-explicit-any`, `vue/no-v-html` (XSS-Risiko), `vue/require-explicit-emits`
- **Bewusst deaktiviert**: `vue/multi-word-component-names` (einsilbige Nuxt-Seiten wie `kontakt.vue`/`hobbies.vue` sind erlaubt)
- **Ignoriert**: `.agents/**` (Skills) und `references/**` (Referenz-Material) — kein Website-Code
- **Abnahme**: `npm run lint` ohne Errors **und ohne neue Warnings**

### Rendering-Strategie (verbindlich)
- **SSR ist der Default.** Alle Seiten werden serverseitig gerendert — das ist der Nuxt-Standard und soll so bleiben.
- **Client-seitige Ausführung nur wenn technisch unumgänglich** (z.B. Browser-APIs, interaktive Inseln wie Mobile-Menü, Dark-Mode-Toggle, Filter). Nie aus Bequemlichkeit.
- Keine SPA-Modi, kein `ssr: false`. Inhalte müssen im Seitenquelltext (View Source) sichtbar sein.

### Internationalisierung (i18n) — verbindlich
- **Zwei Locales**: `de` (Default) und `en`, über `@nuxtjs/i18n` (installiert).
- **Browser-Sprache erkennen**: `detectBrowserLanguage` aktivieren (mit Cookie, damit die manuelle Auswahl erhalten bleibt).
- **Language Switcher** im Header (Desktop und Mobile) — sichtbar, mit `DE`/`EN`-Kennzeichnung, wechselnd zwischen den Locales auf der gleichen Seite.
- **Lokalisierte Routen**: Deutsche Pfade ohne Prefix (Default), englische unter `/en` (Strategie `prefix_except_default`). Beispiel: `/ueber-mich` ↔ `/en/about`, `/projekte` ↔ `/en/projects`. Für englische Pfade eigene, englischsprachige Slugs verwenden — nicht einfach die deutschen übernehmen.
- **SEO**: `hreflang`-Annotationen (de, en, x-default) automatisch über das i18n-Modul; `og:locale` pro Seite setzen; Sitemap enthält beide Sprachversionen.
- **Inhalte**: Alle Inhalte (Nuxt Content + UI-Texte) in beiden Sprachen pflegen. UI-Texte über i18n-Translation-Dateien (`i18n/locales/de.json`, `i18n/locales/en.json`), Content über sprachspezifische Markdown-Dateien (siehe 3.2).

### Vorhandene Skills (pflichtend nutzen!)
Das Projekt hat Skills in `.agents/skills/` hinterlegt. **Lies die jeweilige SKILL.md bevor du Code schreibst:**

| Skill | Wann nutzen |
|---|---|
| `nuxt` | Immer — Nuxt-spezifische Patterns, Directory-Struktur, Best Practices |
| `nuxt-ui` | Immer bei UI-Arbeit — Komponenten-Auswahl, Theming, Conventions |
| `ui-taste` | Bei Design-Entscheidungen, Layouts, visueller Politur — Anti-UI-Slop Playbooks |

### Wichtige Nuxt UI Regeln (aus dem Skill)
1. App immer in `<UApp>` wrappen (in `app.vue`)
2. **Semantic Colors verwenden** — `text-default`, `bg-elevated`, `border-muted` etc. Niemals rohe Tailwind-Farben wie `text-gray-500`
3. Icons im Format `i-{collection}-{name}` (Standard: `lucide`)
4. Theme-Dateien unter `.nuxt/ui/<component>.ts` für Slot-Namen lesen

---

## 3. Seitenstruktur & Content-Architektur

### 3.1 Seiten (Routes)

Alle Routen existieren in beiden Locales. Deutsche Pfade ohne Prefix (Default-Locale `de`), englische unter `/en` mit eigenen englischen Slugs:

| Route (DE) | Route (EN) | Datei | Inhalt |
|---|---|---|---|
| `/` | `/en` | `app/pages/index.vue` | Startseite: Hero, Kurzvorstellung, Featured Projects, Call-to-Action |
| `/ueber-mich` | `/en/about` | `app/pages/ueber-mich.vue` | Ausführliche Bio, Werdegang, Timeline |
| `/projekte` | `/en/projects` | `app/pages/projekte/index.vue` | Übersicht aller Projekte (Filter/Kategorien) |
| `/projekte/[slug]` | `/en/projekte/[slug]` | `app/pages/projekte/[slug].vue` | Projekt-Detailseite (aus Nuxt Content) |
| `/faehigkeiten` | `/en/skills` | `app/pages/faehigkeiten.vue` | Skills, Technologien, Werkzeuge |
| `/erfolge` | `/en/achievements` | `app/pages/erfolge.vue` | Erfolge, Zertifizierungen, Auszeichnungen, Meilensteine |
| `/hobbies` | `/en/hobbies` | `app/pages/hobbies.vue` | Hobbies und Interessen außerhalb der Arbeit |
| `/kontakt` | `/en/contact` | `app/pages/kontakt.vue` | Kontaktmöglichkeiten, Social Links |
| `/impressum` | `/en/imprint` | `app/pages/impressum.vue` | Impressum (rechtliche Texte ggf. nur auf Deutsch, dann Hinweis auf EN-Seite) |
| `/datenschutz` | `/en/privacy` | `app/pages/datenschutz.vue` | Datenschutzerklärung (dto.) |

Die Zuordnung DE-Pfad ↔ EN-Pfad wird pro Seite via `definePageMeta({ i18n: { paths: { de, en } } })` definiert (i18n v10), damit der Language Switcher immer auf die korrekte Übersetzungsseite führt.

**Ausnahme Projekt-Detailseiten**: Dort werden die Standard-Pfade verwendet (`/projekte/:slug` und `/en/projekte/:slug`), weil Custom Paths auf dynamischen Routen mit @nuxtjs/i18n v10 + vue-router 5 nicht korrekt aufgelöst werden (Parameter wird escaped, Route 404). Statische Seiten nutzen weiterhin eigene englische Slugs.

### 3.2 Nuxt Content Struktur

Inhalte liegen als Markdown in `content/`, **pro Locale eigene Dateien** (Suffix-Schema: `*.de.md` und `*.en.md`):

```
content/
├── ueber-mich.de.md        # Bio, Werdegang (DE)
├── ueber-mich.en.md        # Bio, Werdegang (EN)
├── faehigkeiten.de.md      # Skills als strukturierte Daten (DE)
├── faehigkeiten.en.md      # (EN)
├── erfolge.de.md           # Erfolge, Zertifizierungen (DE)
├── erfolge.en.md           # (EN)
├── hobbies.de.md           # Hobbies (DE)
├── hobbies.en.md           # (EN)
├── projekte/
│   ├── projekt-a.de.md     # Einzelnes Projekt mit Frontmatter (DE)
│   ├── projekt-a.en.md     # (EN) — gleiches Projekt, gleiche Basis-ID
│   ├── projekt-b.de.md
│   ├── projekt-b.en.md
│   └── ...
├── kontakt.de.md           # Kontaktdaten, Social Links (DE)
└── kontakt.en.md           # (EN)
```

Die Sprachversionen desselben Projekts werden über den gemeinsamen Dateistamm gepaart (z.B. `projekt-a.de.md` ↔ `projekt-a.en.md`), damit der Language Switcher auf Projekt-Detailseiten die Übersetzungsseite findet. UI-Texte (Navigation, Buttons, Labels) liegen nicht in Markdown, sondern in `i18n/locales/de.json` und `i18n/locales/en.json`.

**Frontmatter-Schema für Projekte** (`content/projekte/*.md`):
```yaml
---
title: "Projektname"
description: "Kurzbeschreibung (1-2 Sätze)"
date: 2025-01-15
tags: ["Nuxt", "TypeScript", "Tailwind"]
image: "/images/projekte/projekt-a.webp"
repo: "https://github.com/..."       # optional
demo: "https://..."                   # optional
featured: true                        # auf Startseite hervorheben?
status: "abgeschlossen"               # "abgeschlossen" | "in-arbeit" | "archiviert"
---
```

**Wichtig — Custom Fields brauchen ein zod-Schema**: Nuxt Content v3 verwirft Frontmatter-Felder, die nicht in `content.config.ts` deklariert sind (Seiten zeigen dann nur Titel/Beschreibung, aber z.B. keine Timeline- oder Item-Einträge). Alle verwendeten Custom Fields (`timeline`, `categories`, `items`, `tags`, `date`, `image`, `repo`, `demo`, `featured`, `status`) sind dort im Collection-Schema definiert. Bei neuen Frontmatter-Feldern muss das Schema erweitert werden.

### 3.3 Komponenten-Struktur

```
app/
├── error.vue               # Fehlerseite (404 + allgemeine Fehler, zweisprachig)
├── components/
│   ├── layout/
│   │   ├── AppHeader.vue       # Navigation, Logo, Mobile Menu
│   │   ├── AppFooter.vue       # Footer mit Social Links, Copyright
│   │   ├── AppLogo.vue
│   │   ├── LanguageSwitcher.vue # DE/EN-Umschalter (Desktop + Mobile)
│   │   └── ColorModeToggle.vue # Dark-/Light-Mode-Umschalter
│   ├── home/
│   │   ├── HeroSection.vue     # Großer Einstieg mit Foto + Claim
│   │   ├── AboutTeaser.vue     # Kurzvorstellung mit Link zu /ueber-mich
│   │   ├── FeaturedProjects.vue
│   │   └── ContactCta.vue      # Call-to-Action Band
│   ├── projects/
│   │   ├── ProjectCard.vue     # Karte für Projekt-Übersicht
│   │   ├── ProjectGrid.vue
│   │   └── ProjectFilter.vue   # Tag-basierter Filter
│   ├── about/
│   │   ├── Timeline.vue        # Werdegang als scroll-animierte Timeline (siehe 4.6)
│   │   └── SkillBadge.vue
│   └── ui/                     # Wiederverwendbare UI-Bausteine
│       ├── SectionHeading.vue
│       ├── SocialLink.vue
│       └── TagList.vue
├── composables/
│   └── useRevealOnScroll.ts  # Intersection-Observer-Logik für Scroll-Animationen (4.6), zentral statt pro Komponente
├── layouts/
│   └── default.vue             # Header + Slot + Footer
├── pages/
│   └── ... (siehe 3.1)
└── assets/
    └── css/
        └── main.css            # Tailwind + Nuxt UI Imports + Custom Tokens
```

**Fehlerseite (`app/error.vue`)**: Fängt 404 (unbekannte Routen, ungültige Projekt-Slugs) und allgemeine Fehler ab. Zweisprachig, mit klarer Meldung und Link zurück zur Startseite. Im Production-Modus keine Stacktraces oder internen Details anzeigen.

---

## 4. Design-Richtlinien

> **Änderung Dez. 2026 (Entscheidung 14, hat Vorrang vor 4.2/4.3):** Komplett-Redesign im **Kubismus-Stil** (Inspiration Picasso: geometrische Facetten, mehrere Perspektiven, kräftige Ink-Konturen, Kollagen-Optik). Umgesetzt als: kubistische Palette als CSS-Variablen in `main.css` (`--color-paper/-ink/-ochre/-terracotta/-cubist/-olive/-on-accent` inkl. `.dark`-Overrides), Nuxt-UI-Semantik (`--ui-*`) zentral darauf gemappt, `app.config.ts` primary `amber`/neutral `stone`, harte versetzte Schatten (`shadow-hard*`-Utilities), kantige Komponenten (rounded-none), schiefe Karten, Facetten-Dekor (`FacetShapes.vue`), fragmentiertes Portrait (`CubistPortrait.vue`) und Laufband (`MarqueeBand.vue`). Die Regeln 4.1 (Mobile First), 4.4 (max. 2 Fonts), 4.5 (Bilder) und 4.6 (Motion-Leitplanken inkl. Reduced Motion) gelten weiter; 4.2 (Anti-Slop) und 4.3 (Petrol-Startfarbe) sind durch diese Entscheidung ersetzt.

### 4.1 Mobile First (pflichtend)
- **Alle Styles mobile-first schreiben**: Basis-Styles für kleine Screens, dann `sm:`, `md:`, `lg:`, `xl:` Breakpoints für größere.
- Tailwind Breakpoints: `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `2xl: 1536px`
- Navigation: Auf Mobile ein Hamburger-Menü (Nuxt UI `UDrawer` oder `USlideover`), ab `md:` horizontale Navigation.
- Typografie: Auf Mobile kleinere Schriftgrößen, die ab `md:` skalieren.
- Grid: Auf Mobile 1 Spalte, ab `sm:` 2 Spalten, ab `lg:` 3 Spalten (für Projekt-Karten etc.)

### 4.2 Design-Prinzipien (aus ui-taste Skill)
- **Anti-UI-Slop**: Vermeide generische AI-Look (lila-blaue Gradienten, gläserne Karten überall, übertriebene Rounded-Corners, Emoji-Icons als Platzhalter).
- **Klare visuelle Hierarchie**: Eine eindeutige Primär-Aktion pro Section, klare Abstände, konsistente Abstands-Skala.
- **Konsistentes Spacing**: Nutze Tailwinds Spacing-Skala konsistent (z.B. Section-Padding immer `py-16 md:py-24`).
- **Weniger ist mehr**: Weißraum ist ein Feature. Nicht jede Section braucht einen Hintergrund oder eine Card.
- **Dark Mode**: Nuxt UI unterstützt Dark Mode out-of-the-box. Stelle sicher, dass alle Sections in beiden Modi gut aussehen. Nutze semantic colors (`bg-default`, `bg-elevated`, `bg-muted`), damit Dark Mode automatisch funktioniert.

### 4.3 Farbgebung & Theming
- **Zentrale Stelle für das Farbschema** (ausdrücklicher Wunsch von Adrian): Das komplette Farbschema soll an **einer Stelle** schnell anpassbar sein. Konkret:
  - `app/app.config.ts` → `ui.colors.primary` (und ggf. `neutral`) auf eine Tailwind-Farbpalette setzen (Start: **Petrol/Blau**, z.B. `teal` oder eine custom Palette)
  - Eigene Akzent-Farben als **CSS-Variablen in `app/assets/css/main.css`** definieren (`:root { --color-brand: ... }` inkl. Dark-Mode-Überschreibung unter `.dark`)
  - **Verbot**: Farben hart in Komponenten zu codieren. Komponenten nutzen ausschließlich semantic tokens (`text-primary`, `bg-elevated`, `border-muted`, `text-default` etc.) und die zentralen CSS-Variablen. Ein Farbwechsel darf nie das Anfassen einzelner Komponenten erfordern.
- Start-Farbe: gedecktes **Petrol/Blau** — nicht das Standard-Nuxt-Grün.
- Nutze ausschließlich **semantic color tokens** von Nuxt UI (`primary`, `neutral`, `success`, `warning`, `error`, `info`).

### 4.4 Typografie
- Eine klare Font-Pairing: z.B. **Inter** oder **Geist** für Text, eine markante Display-Font für Überschriften (z.B. **Cal Sans**, **Satoshi** oder **Space Grotesk**).
- Fonts über **`@nuxt/fonts`** einbinden (ist installiert). Das Modul hostet die Fonts selbst (self-hosted, DSGVO-konform) — **keine externen Font-CDNs** wie Google Fonts direkt einbinden.
- Max. 2 Font-Familien.

### 4.5 Bilder & Medien
- Alle Bilder in `public/images/` ablegen.
- **Vorhandenes Foto**: `public/images/me/outside.jpg` (4032×3024, 1,1 MB) — vor Verwendung unbedingt verkleinern und komprimieren (WebP/AVIF, quadratische Variante für Porträt, Hero-Variante im Original-Seitenverhältnis). Niemals das 1,1-MB-Original direkt ausliefern.
- **Formate**: WebP oder AVIF, mit Fallback. Nutze `srcset` für responsive Bilder. Konvertierung nur mit **vorhandenen System-Tools** (`cwebp`, ImageMagick o.ä.) — keine npm-Packages installieren; falls kein Tool verfügbar ist, Adrian fragen (siehe 7.0).
- **Alt-Texte**: Pflicht für alle inhaltlich relevanten Bilder.
- **OG-Default-Bild**: Ein generisches Open-Graph-Bild (1200×630) aus dem Profilfoto ableiten (z.B. `public/images/og-default.webp`) — dient als `og:image`-Fallback für alle Seiten, die kein eigenes Bild haben.
- **Favicon**: `public/favicon.ico` ist vorhanden (Nuxt-Default) — optional durch ein persönliches Icon ersetzen.
- Profile-Foto: Quadratisch, min. 800x800px, gut komprimiert.
- Projekt-Bilder: 16:9 oder 4:3, min. 1200px breit.

### 4.6 Animationen & Motion (ausdrücklicher Wunsch von Adrian)
Die Website soll sich **polished und modern** anfühlen — mit schönen, flüssigen Animationen. Verbindliche Leitplanken:

- **Scroll-animierter Zeitstrahl**: Der Werdegang auf `/ueber-mich` wird als **animierte Timeline** umgesetzt (Komponente `Timeline.vue`): Beim Scrollen erscheinen die Stationen nacheinander (fade-in + slide-up), die Verbindungslinie wächst mit dem Scroll-Fortschritt mit, aktive Station wird hervorgehoben. Das ist das zentrale Motion-Feature der Seite.
- **Weitere dezente Motion**: Sanfte Fade-in/Slide-up beim Scrollen für Sections und Karten (Scroll-Trigger via `Intersection Observer`), Hover-Übergänge auf Karten/Buttons/Links (200–300ms, `ease-out`), sanfte Übergänge beim Language Switch und Dark-Mode-Wechsel. Hero mit subtiler Eingangsanimation beim Laden.
- **Technik**: Bevorzugt **CSS Transitions/Animations + Intersection Observer** (minimaler JS-Overhead, SSR-freundlich). Keine schwere Animation-Library nötig — falls ein Effekt eine schlanke Library (z.B. `motion-v`) erfordert, **muss das vorher bei Adrian angefragt werden** (Package-Installationen nur durch Adrian, siehe 7.0).
- **Performance**: Nur `transform` und `opacity` animieren (GPU-beschleunigt, kein Layout-Thrashing). Kein `width`/`height`/`top` animieren. Animationen dürfen die Lighthouse-Performance nicht spürbar drücken.
- **SSR-Konformität**: Inhalte müssen **ohne JavaScript vollständig sichtbar** sein (Progressive Enhancement: Animationen als Enhancement, nicht als Voraussetzung). Kein versteckter Content, der erst per JS eingeblendet wird und bei deaktiviertem JS unsichtbar bleibt.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` konsequent respektieren — alle Scroll- und Eingangsanimationen dann deaktivieren, Inhalte sofort sichtbar (siehe auch 5.3).
- **Anti-Slop**: Keine verspielten/übertriebenen Effekte (keine springenden Elemente, keine Parallax-Exzesse, keine endlosen Loop-Animationen). Motion soll führen und variieren, nicht ablenken.

### 4.7 Tailwind-First (verbindlich, Vorgabe von Adrian)
- **So wenig eigenes CSS wie möglich.** Styles ausschließlich als Tailwind-Utilities in den Komponenten. Eigenes CSS nur für Design-Tokens (`@theme` in `main.css`) und minimale Base-Styles (`@layer base`).
- **Animationen** (4.6) laufen **ohne JavaScript** über CSS scroll-driven animations (`animation-timeline: view()`), gekapselt in `@supports` + `prefers-reduced-motion: no-preference` in `main.css`. Browser ohne Support und Reduced-Motion-Nutzer sehen alle Inhalte sofort ohne Animation. Elemente werden über `data-reveal`-/`data-reveal-line`-Attribute markiert. Es gibt bewusst keinen JS-Mechanismus, der Inhalte verstecken könnte.
- **Markdown-Typografie** über `@tailwindcss/typography` (`prose`-Klassen) statt eigener CSS-Regeln. Paket ist nachzuinstallieren (nur durch Adrian); bis dahin existiert ein Übergangsblock `.content-body` in `main.css`, der danach entfernt wird.
- Keine ungenutzten CSS-Variablen oder Klassen hinterlassen.
- **Ausnahme Normalmodus** (Wunsch von Adrian, Dez. 2026, ersetzt den früheren Party-Modus): Default ist der kubistische Art-Modus; ein Button im Header (`NormalModeButton.vue`, `useNormalMode.ts`, Zustand in useState + Cookie `normal-mode`) schaltet auf eine sachliche, gut lesbare Darstellung um. Die Klasse `normal-mode` steht am Layout-Element (nicht auf `<html>`, damit sie nicht mit der Dark-Mode-Klasse kollidiert); das zugehörige CSS liegt als ein gebündelter Block unter `.normal-mode` in `main.css` — blendet Deko aus (Laufband, Facetten, Portrait-Facetten), deaktiviert Schieflagen/Animationen, weiche Schatten, ruhige Typografie, neutrale Blau/Grau-Palette. Der frühe Party-Modus (`usePartyMode`, `.party-mode`) wurde auf Wunsch von Adrian vollständig entfernt.

---

## 5. Moderne Web-Standards (Checkliste)

### 5.1 Performance & Rendering
- [ ] **SSR (Default)**: Alle Seiten serverseitig rendern. Client-seitige Ausführung nur wo technisch nötig (siehe Rendering-Strategie in Abschnitt 2). Build mit `npm run build` (Nitro-Node-Server), Deployment auf eigenem Server.
- [ ] **Bildoptimierung**: Alle Bilder komprimiert, responsive `srcset`, lazy loading (`loading="lazy"` außer Hero-Bild).
- [ ] **Font-Optimierung**: `font-display: swap`, Preload der Critical Fonts, keine externen Font-Requests.
- [ ] **Code-Splitting**: Nuxt macht das automatisch — keine manuellen Dynamic Imports nötig außer bei schweren Komponenten.
- [ ] **Wenig JavaScript**: So viel wie möglich serverseitig rendern. Interaktive Inseln nur wo nötig.
- [ ] **Lighthouse-Score**: Ziel ist 90+ in allen Kategorien (Performance, Accessibility, Best Practices, SEO).

### 5.2 SEO
- [ ] **Meta-Tags pro Seite**: `useSeoMeta()` oder `definePageMeta()` mit Title, Description, og:image — **in der jeweils aktiven Sprache**.
- [ ] **Semantisches HTML**: `header`, `nav`, `main`, `section`, `article`, `footer` korrekt verwenden. Genau ein `<h1>` pro Seite.
- [ ] **sitemap.xml**: Automatisch über `@nuxtjs/sitemap` generieren — Modul ist bereits registriert, noch `site.url` setzen. Sitemap enthält **beide Sprachversionen** aller Seiten.
- [ ] **hreflang**: `de`, `en` und `x-default` Annotationen über `@nuxtjs/i18n` (SEO-Feature des Moduls aktivieren).
- [ ] **robots.txt**: Bereits vorhanden in `public/robots.txt` — anpassen (Sitemap-URL eintragen).
- [ ] **Open Graph & Twitter Cards**: Für jede Seite definieren (Titel, Beschreibung, Bild), inkl. `og:locale` (`de_DE` / `en_US`).
- [ ] **Strukturierte Daten**: JSON-LD für `Person` auf der Startseite, `CreativeWork` für Projekte.
- [ ] **Sprechende URLs**: Lokalisiert pro Sprache (siehe 3.1) — deutsche Slugs für DE, englische Slugs für EN.
- [ ] **Canonical URLs** setzen (pro Locale auf die jeweilige Sprach-URL).

### 5.3 Accessibility (a11y)
- [ ] **Tastatur-Navigation**: Alle interaktiven Elemente per Tab erreichbar, sichtbarer Focus-State.
- [ ] **ARIA-Labels**: Wo semantisches HTML nicht ausreicht (Icon-Buttons, Navigation).
- [ ] **Kontrast**: Text-Kontrast min. 4.5:1 (WCAG AA). Nuxt UI semantic colors helfen dabei.
- [ ] **Alt-Texte** für alle Bilder.
- [ ] **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` respektieren — Animationen deaktivieren.
- [ ] **Skip-to-Content Link** am Seitenanfang.
- [ ] **Keine Formulare** auf der Website (Entscheidung #3) — dieser Punkt entfällt bewusst; falls später doch ein Formular dazukommt: Labels, Fehlermeldungen, `aria-describedby`.

### 5.4 Security
- [ ] **Keine Secrets im Frontend**: Keine API-Keys, Tokens o.ä. im Client-Code. Da kein Login existiert, ist das Risiko gering — trotzdem darauf achten.
- [ ] **Externe Links**: `rel="noopener noreferrer"` bei allen `target="_blank"` Links.
- [ ] **Content Security Policy**: In `nuxt.config.ts` via `routeRules` oder Nitro-Headers sinnvolle CSP-Header setzen.
- [ ] **HTTPS**: Beim Deployment sicherstellen (Verification beim Hosting-Setup).
- [ ] **Dependency Hygiene**: Keine unnötigen Dependencies installieren (Installationen ohnehin nur durch Adrian, siehe 7.0). `npm audit` regelmäßig **durch Adrian** prüfen.
- [ ] **DSGVO/Privacy**: 
  - Keine externen Font-CDNs (Fonts lokal hosten via `@nuxt/fonts`)
  - Kein Tracking ohne Consent
  - Impressum und Datenschutzerklärung als eigene Seiten (`/impressum`, `/datenschutz`) — **in Deutschland pflicht**!
- [ ] **E-Mail-Adresse scraper-sicher** (ausdrücklicher Wunsch von Adrian, mit rechtlicher Ausnahme): Die Adresse **`adriangermeck@mailbox.org`** soll auf den Marketing-Seiten **nicht im HTML-Quelltext** stehen (keine Klartext-`mailto:`-Links). **Ausnahme (Entscheidung von Adrian, Dez. 2026): In Impressum und Datenschutzerklärung steht die Adresse im Klartext** — § 5 Abs. 1 Nr. 2 DDG und Art. 13 DSGVO verlangen die klare Angabe; der Scraper-Schutz darf die Rechtspflicht nicht unterlaufen. Auf der Kontaktseite bleibt der Schutz aktiv. Umsetzung als **Server-Route mit Redirect** (passt zur SSR-Strategie):
  - Server-Route z.B. `server/routes/mail.ts` (oder `/api/contact`), die per `sendRedirect` auf `mailto:adriangermeck@mailbox.org` weiterleitet
  - Die Adresse liegt dabei nur serverseitig — als Default in der Server-Route hinterlegt, überschreibbar über `NUXT_CONTACT_EMAIL`-Env-Variable (nie im Client-Bundle)
  - Im Frontend verlinkt der Kontakt-Button auf die Server-Route (`/mail`) statt auf `mailto:` — im HTML erscheint nur `/mail`, nie die Adresse
  - Fallback-Text wie "E-Mail schreiben" als Link-Text, keine addr-Like-Strings im DOM
  - **Nicht** allein auf JS-Obfuskation setzen (Crawler führen zunehmend JS aus); die Server-Route ist die robuste Variante. Reine CSS/HTML-Tricks (unicode, comment-splitting) sind als zusätzliche Hürde optional, aber kein Ersatz.

---

## 6. Inhaltliche Anforderungen

### 6.1 Platzhalter-Inhalte
Der Agent soll **realistische Platzhalter-Inhalte** erstellen, die Adrian leicht ersetzen kann. Keine Lorem-Ipsum-Texte — die Platzhalter sollen so gut sein, dass die Seite damit schon präsentabel aussieht. Klare Markierung: `<!-- TODO: Durch echten Inhalt ersetzen -->` an den entsprechenden Stellen.

**Wichtig — Lebenslauf als Referenz (nicht einbetten)**: Adrians Lebenslauf liegt als zwei Seiten-Bilder vor: **`public/images/lebenslauf/page_1.jpg`** und **`page_2.jpg`** (je 1191×1685). Der Agent soll diese Bilder **lesen** (Vision/OCR) und daraus die echten Inhalte für Werdegang, Fähigkeiten, Projekte und Erfolge extrahieren. Der Lebenslauf wird **nicht** auf der Website eingebettet — weder als Bild angezeigt noch als PDF verlinkt. Er dient ausschließlich als Inhaltsquelle. Wo der Lebenslauf nichts hergibt, gelten die Platzhalter-Regeln (6.1).

**Privacy-Hinweis**: Da die Dateien aktuell in `public/` liegen, wären sie nach dem Deployment öffentlich unter `/images/lebenslauf/` abrufbar. Der Agent soll sie **nach der Content-Extraktion aus `public/` entfernen** (z.B. nach `references/lebenslauf/` im Projektroot verschieben, das nicht deployed wird) und das Adrian im Handoff mitteilen.

**Zweisprachigkeit**: Alle Inhalte werden auf **Deutsch und Englisch** erstellt (siehe 3.2). Die englischen Texte sind echte Übersetzungen der deutschen, keine Platzhalter auf Englisch.

### 6.2 Benötigte Inhalte (vom Nutzer zu liefern, Agent erstellt Platzhalter)

| Inhalt | Format | Anmerkung |
|---|---|---|
| **Name** | Text | Adrian Germeck |
| **Profilfoto** | Bild | **Vorhanden**: `public/images/me/outside.jpg` (4032×3024, 4:3 quer, 1,1 MB). Der Agent muss daraus web-taugliche Varianten erzeugen: quadratischer Crop (min. 800×800) für Porträt-Anwendungen, komprimiert als WebP/AVIF mit JPEG-Fallback, Original-Verhältnis für große Hero-Darstellung. Originale Datei behalten, Derivate unter `public/images/me/` ablegen (z.B. `outside-square.webp`, `outside-hero.webp`). |
| **Kurzbios** | Text | 1 Satz (Hero), 1 Absatz (About-Teaser), 1 Seite (Über mich) |
| **Werdegang** | Timeline-Daten | Stationen mit Zeitraum, Titel, Beschreibung |
| **Fähigkeiten** | Kategorien + Items | z.B. "Frontend: Nuxt, Vue, TypeScript..." |
| **Projekte** | Min. 3-6 Stück | Jeweils: Titel, Beschreibung, Tags, Bild, Links, Jahr |
| **Erfolge** | Liste | Zertifizierungen, Auszeichnungen, besondere Leistungen |
| **Hobbies** | Liste mit Beschreibung | 3-5 Hobbies |
| **Kontakt** | Links | E-Mail: **`adriangermeck@mailbox.org`** (nur als scraper-sichere Server-Route, siehe 5.4 — nie als Klartext im HTML). GitHub/LinkedIn-URLs siehe Social Links. |
| **Social Links** | URLs | **URLs muss Adrian nachreichen** (GitHub, LinkedIn, ggf. Mastodon) — der Agent darf **keine Profil-URLs erfinden**. Bis dahin Stellen klar als `TODO: URL von Adrian` markieren und Links deaktiviert/ausgeblendet darstellen. Icons: lucide (`i-lucide-github`, `i-lucide-linkedin`, `i-lucide-mail`) |

---

## 7. Arbeitsweise für den Agenten

### 7.0 Betriebsregeln — was der Agent ausführen darf (verbindlich, von Adrian)
- **Erlaubt**: Dateien lesen und schreiben, **`npm run lint`** und **`npm run lint:fix`** zur Code-Prüfung, read-only CLI-Kommandos (`ls`, `cat`, `grep`, `find`, `git status` etc.).
- **Verboten**: **Keinen Node-/Dev-Server starten oder stoppen** (`npm run dev`, `npm run preview`, `node .output/server/index.mjs` o.ä.). **Keine npm-Packages installieren oder entfernen** (`npm install`, `npm uninstall`, `npx`-Downloads) — das macht ausschließlich Adrian.
- **Weitere npm-Scripts** (`npm run build`, `npm run generate`) führt ebenfalls **Adrian** aus. Der Agent bittet bei Bedarf ausdrücklich darum und wartet auf das Ergebnis.
- **Fehlt etwas** (Package, System-Tool, Server-Test, Browser-Check): **Adrian Bescheid geben** statt selbst zu installieren oder zu starten. Der Agent liefert dann eine konkrete Checkliste, was Adrian prüfen soll.
- Bild-Konvertierungen (siehe 4.5): nur mit **bereits vorhandenen System-Tools** (z.B. `cwebp`, ImageMagick). Ist nichts verfügbar → Adrian fragen.

### 7.1 Subagenten — nur wo es wirklich parallelisierbar ist (Vorgabe von Adrian)
Subagenten sind **kein Selbstzweck**: Sie lohnen sich nur für Arbeitspakete, die unabhängig sind und eine klare Schnittstelle haben. Für dieses Projekt heißt das:

| Subagent | Aufgabe | Wann |
|---|---|---|
| **Content-Subagent** (1, parallel) | Liest den Lebenslauf (6.1), extrahiert die echten Inhalte und erstellt alle Markdown-Dateien in `content/` (je `.de.md` + `.en.md`); nur wo der Lebenslauf nichts hergibt: realistische Platzhalter. Übergibt am Ende eine Liste offener TODOs (z.B. fehlende Social-URLs, siehe 6.2). | Parallel zu Phase 1 und 3 (= Phase 2) |
| **Review-Subagent** (optional, 1 am Ende) | Read-only-Abschlussprüfung gegen die Checklisten in 5.2/5.3/5.4 und 9: SEO-Tags pro Sprache, semantisches HTML, Alt-Texte, externe Links mit `rel="noopener"`, keine E-Mail-Adresse im HTML, DE/EN-Inhalte vollständig und konsistent. Schreibt **keinen** Code, sondern liefert eine Befundliste an den Hauptagenten. | Nach Phase 5, vor der Übergabe an Adrian |

**Components, Pages und Layout baut der Hauptagent sequenziell selbst** (Phasen 1, 3, 4). Grund: Design-Konsistenz (Farben, Spacing, Motion aus 4.x) und i18n sind Querschnittsthemen — parallele Agenten würden das Design auseinanderziehen, und der Integrations-overhead (Props-/Event-Verträge, Integrations-Debugging) würde den Zeitgewinn übersteigen.

**Wichtig**: Du als Hauptagent behältst die Übersicht, reviewst die Ergebnisse der Subagenten und integrierst sie. Dem Content-Subagenten gibst du vor Start das Frontmatter-Schema (3.2) mit; seine Markdown-Dateien prüfst du stichprobenartig gegen den Lebenslauf. Max. **1 Subagent gleichzeitig** (plus optional der Review-Subagent am Ende).

### 7.2 Reihenfolge der Implementierung

1. **Phase 1 — Fundament**
   - `app.vue` mit `<UApp>` wrapper einrichten
   - `app/assets/css/main.css` mit Tailwind + Nuxt UI imports + zentrale CSS-Farbvariablen
   - `app/app.config.ts` mit Theme (Primary Color Petrol/Blau, Fonts)
   - **`@nuxtjs/i18n` konfigurieren**: Locales `de`/`en`, `detectBrowserLanguage`, `i18n/locales/de.json` + `en.json` anlegen; lokalisierte Pfade pro Seite via `definePageMeta` (Mapping aus 3.1)
   - **`@nuxtjs/sitemap` und `@nuxt/fonts` sind bereits in `nuxt.config.ts` registriert** — nur noch modul-spezifische Optionen setzen (z.B. `site.url` für Sitemap)
   - Default-Layout mit Header (inkl. Language Switcher) + Footer

2. **Phase 2 — Content** (durch den **Content-Subagenten**, siehe 7.1; läuft parallel zu Phase 1 und 3)
   - **Lebenslauf-Bilder lesen** (`public/images/lebenslauf/page_1.jpg` + `page_2.jpg`, siehe 6.1) und Inhalte daraus extrahieren
   - Alle Markdown-Dateien in `content/` erstellen — **jeweils als `.de.md` und `.en.md`**
   - Frontmatter-Schemas definieren und dokumentieren
   - Lebenslauf-Bilder nach Extraktion **aus `public/` entfernen** (siehe 6.1)

3. **Phase 3 — Komponenten**
   - Basis-Komponenten (SectionHeading, TagList, SocialLink)
   - Layout-Komponenten (Header, Footer)
   - Section-Komponenten (Hero, ProjectCard, Timeline, etc.)

4. **Phase 4 — Seiten**
   - Alle Routes aus Abschnitt 3.1 implementieren
   - Nuxt Content Queries einbinden

5. **Phase 5 — Politur**
   - **Animationen implementieren und verfeinern** (scroll-animierte Timeline, Section-Eingänge, Hover-States — siehe 4.6), inkl. Reduced-Motion-Umsetzung
   - Responsive Feinschliff, Dark Mode, Accessibility und SEO-Meta-Tags **im Code** umsetzen und per Review prüfen
   - **Visuelle Verifikation (Mobile/Desktop, Dark Mode, Lighthouse) an Adrian übergeben** — braucht laufenden Server, den nur Adrian starten darf (siehe 7.0/7.3). Der Agent liefert die konkrete Checkliste.

6. **Phase 6 — Rechtliches & Deployment-Vorbereitung**
   - Impressum und Datenschutz-Seiten (Platzhalter-Texte, die Adrian rechtssicher ersetzen lassen muss)
   - **Scraper-sichere E-Mail-Kontaktroute** (Server-Route mit `mailto:`-Redirect, siehe 5.4) implementieren; **Funktionstest durch Adrian** (braucht laufenden Server, siehe 7.0)
   - `robots.txt` und Sitemap (`@nuxtjs/sitemap` konfigurieren, beide Locales)
   - **Build & SSR-Server-Test an Adrian übergeben** (Checkliste liefern; der Agent darf gemäß 7.0 keine Server starten und kein `npm run build` ausführen)

### 7.3 Verification (nach jeder Phase)
**Der Agent selbst prüft** (siehe Betriebsregeln 7.0):
- [ ] **`npm run lint` läuft ohne neue Befunde durch** (siehe Abschnitt 2, Code-Qualität)
- [ ] Hauptagent hat die Ergebnisse der Subagenten reviewt und integriert

**Adrian prüft** (der Agent darf keine Server starten — er stellt die Checkliste und bittet um Rückmeldung):
- [ ] `npm run dev` startet ohne Fehler, alle Seiten im Browser erreichbar und fehlerfrei
- [ ] Mobile Viewport (390px) und Desktop (1440px) geprüft
- [ ] Dark Mode funktioniert auf allen Seiten
- [ ] Keine Console-Errors
- [ ] `npm run build` läuft durch

---

## 8. Deployment

**Ziel-Umgebung: Eigener Server mit Node.js** (Entscheidung von Adrian). Es wird **SSR** gefahren, kein statisches Hosting.

- **Build**: `npm run build` erzeugt den Nitro-Output in `.output/`
- **Betrieb**: Node-Server starten via `node .output/server/index.mjs` (Port über `PORT`-Env, Standard 3000). Process Manager wie `pm2` oder `systemd`-Service für Dauerbetrieb.
- **Reverse Proxy**: Nginx oder Caddy vor den Node-Server — SSL/TLS (Let's Encrypt), HTTP/2, Gzip/Brotli-Kompression.
- **Caching-Headers**: Statische Assets unter `/_nuxt/` mit langem Cache (`immutable`), HTML-Seiten mit kurzem Cache oder `no-cache`.
- **`better-sqlite3`**: Als native Dependency auf dem Server verfügbar halten (Node-Version und Build-Tools beachten). Bei Nuxt Content mit SSR ist das unkritisch, solange der Server die Dependency zur Laufzeit auflösen kann.
- **Umgebungsvariablen**: `NUXT_SITE_URL` (für Sitemap/Canonical/OG-URLs) und `NUXT_CONTACT_EMAIL` (für die Kontakt-Server-Route, Default `adriangermeck@mailbox.org`, siehe 5.4) auf dem Server setzen.

Der Agent soll die Website so bauen, dass sie mit `npm run build` + Node-Server läuft. `nuxt generate` (SSG) ist **nicht** das Ziel — keine Build-Strategie darauf auslegen.

---

## 9. Definition of Done

Die Website ist fertig, wenn die folgenden Kriterien erfüllt sind. **Hinweis zu den Betriebsregeln (7.0)**: Der Agent verifiziert selbst nur per `npm run lint` und Code-Review. Alle Punkte, die einen laufenden Server oder Browser brauchen (mit * markiert), **verifiziert Adrian** — der Agent liefert die Checkliste und bittet um Durchführung.

- [ ] Alle Routes aus Abschnitt 3.1 existieren und mit Inhalt gefüllt sind — **in beiden Sprachen (DE + EN)**
- [ ] **Fehlerseite** (`app/error.vue`) vorhanden: 404 und allgemeine Fehler zweisprachig abgefangen*, mit Link zur Startseite, keine Stacktraces im Production-Modus
- [ ] Language Switcher funktioniert*: wechselt zwischen DE und EN auf der jeweils korrekten Übersetzungsseite; Browser-Sprache wird beim ersten Besuch erkannt
- [ ] Farbschema zentral an einer Stelle anpassbar (app/app.config.ts + CSS-Variablen in main.css), Start: Petrol/Blau
- [ ] Mobile First umgesetzt* — auf dem Smartphone (390px) und Desktop (1440px) gut nutzbar
- [ ] Dark Mode auf allen Seiten funktioniert*
- [ ] **Animationen***: Scroll-animierte Timeline auf `/ueber-mich` funktioniert flüssig; Section-Eingänge und Hover-States sind dezent und polished; bei `prefers-reduced-motion` sind alle Animationen deaktiviert und Inhalte sofort sichtbar; Inhalte sind auch ohne JavaScript vollständig sichtbar
- [ ] Navigation (Header + Mobile Menu + Footer) auf allen Seiten konsistent
- [ ] Nuxt Content eingebunden — Inhalte lassen sich über Markdown pflegen (je Sprache eigene Dateien)
- [ ] SEO: Meta-Tags pro Sprache, Open Graph, hreflang, semantisches HTML, sitemap.xml (beide Locales), robots.txt
- [ ] Accessibility: Tastatur-Navigation, Kontraste, Alt-Texte, Reduced Motion
- [ ] Security: Keine Secrets im Code, externe Links mit `rel="noopener"`, CSP-Header, **E-Mail-Adresse nicht im HTML-Quelltext auffindbar** (Server-Route mit mailto-Redirect)
- [ ] Rechtliches: Impressum + Datenschutz vorhanden (als Platzhalter)
- [ ] `npm run build` läuft fehlerfrei durch* und der SSR-Server (`node .output/server/index.mjs`) startet und liefert alle Seiten korrekt aus* (beides führt Adrian aus)
- [ ] SSR verifiziert*: Inhalte sind im Seitenquelltext (View Source) sichtbar, nicht erst nach Client-Hydration
- [ ] Lighthouse-Score 90+* in allen Kategorien
- [ ] Code ist aufgeräumt: Keine ungenutzten Dateien, keine Console-Logs, TypeScript ohne Fehler, **`npm run lint` ohne Errors und ohne neue Warnings** (Kriterien siehe Abschnitt 2)

---

## 10. Entscheidungen von Adrian (verbindlich, nicht mehr offen)

1. **Primary Color**: Start mit **Petrol/Blau**. Das Farbschema muss **zentral an einer Stelle** schnell anpassbar sein (Umsetzung: `app/app.config.ts` + CSS-Variablen in `main.css`, siehe 4.3) — kein hart codiertes Farbwert in Komponenten.
2. **Sprache**: **Deutsch und Englisch** über `@nuxtjs/i18n` (installiert). Language Switcher auf der Seite, Browser-Sprache wird automatisch übernommen (mit Cookie für manuelle Auswahl). Details in Abschnitt 2 (i18n) und 3.1/3.2.
3. **Kontakt**: **Kein Kontaktformular**, nur E-Mail + Social Links. Ziel-Adresse: **`adriangermeck@mailbox.org`**. Die E-Mail-Adresse wird auf der Kontaktseite **scraper-sicher** eingebunden (Server-Route mit `mailto:`-Redirect, siehe 5.4). **Rechtliche Ausnahme (Dez. 2026): In Impressum und Datenschutzerklärung steht die Adresse im Klartext** — das schreibt § 5 Abs. 1 Nr. 2 DDG bzw. Art. 13 DSGVO vor; Rechtscompliance hat Vorrang vor Scraper-Schutz.
4. **Inhalte**: Adrians **Lebenslauf liegt vor** als `public/images/lebenslauf/page_1.jpg` + `page_2.jpg`. Er dient **ausschließlich als Referenz** für die Inhalte (Werdegang, Fähigkeiten, Projekte, Erfolge) — wird **nicht** auf der Website eingebettet. Nach der Extraktion aus `public/` entfernen (Privacy, siehe 6.1).
5. **Tiptap-Dependencies**: Vorerst **ignorieren** — nicht entfernen, nicht verwenden. Kein Teil des Scopes.
6. **Rendering**: SSR als Default, client-seitig nur wenn unumgänglich.
7. **Hosting**: Eigener Server, `npm run build` + Node-Server (Nitro) hinter Reverse Proxy.
8. **Fonts**: `@nuxt/fonts` (installiert, self-hosted).
9. **Sitemap**: `@nuxtjs/sitemap` (installiert).
10. **Foto**: Vorhanden unter `public/images/me/outside.jpg` — Agent erzeugt web-taugliche Derivate (siehe 4.5 und 6.2).
11. **Animationen**: Gewünscht sind **flüssige, polished, moderne Animationen** — zentral ein **scroll-animierter Zeitstrahl** für den Werdegang, dazu dezente Scroll-Eingänge und Hover-Übergänge. Leitplanken in 4.6 (Performance, Reduced Motion, SSR-Konformität, Anti-Slop).
12. **Code-Qualität**: **ESLint ist installiert** (`@nuxt/eslint` + `eslint`, Scripts `npm run lint` / `npm run lint:fix`). Der Agent führt `npm run lint` nach jeder Phase aus und hinterlässt keine neuen Befunde (Details in Abschnitt 2).
13. **Betriebsregeln**: Der Agent darf **nur `npm run lint`/`lint:fix` und read-only Kommandos** ausführen. **Keine Server starten/stoppen, keine Packages installieren, kein `npm run build`** — all das macht Adrian. Bei Bedarf (Package, Tool, Server-Test) gibt der Agent Bescheid statt selbst zu handeln. Vollständig in 7.0.
14. **Design (Dez. 2026)**: **Komplett-Redesign im Kubismus-Stil** (Inspiration Picasso) — wild, künstlerisch, plakathaft. Eigene SVG/CSS-Kunst im Kubismus-Stil, keine reproduzierten Werke (Urheberrecht). Details und Vorrang-Regelung siehe Hinweis am Anfang von Abschnitt 4.
