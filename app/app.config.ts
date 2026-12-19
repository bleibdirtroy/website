export default defineAppConfig({
  // ZENTRALE STELLE fuer das Farbschema: primary aendern = komplettes Schema aendert sich.
  // Kubistisches Redesign (Adrian, Dez. 2026): Amber (= Ochre) als Primaerfarbe,
  // Stone (= warmes Grau) als Neutralton. Die kubistische Palette (Papier, Ink,
  // Terracotta, Blau, Oliv) liegt als CSS-Variablen in app/assets/css/main.css.
  ui: {
    colors: {
      primary: 'amber',
      neutral: 'stone',
    },
    // Kantige Plakat-Optik statt rund-glättender Standard-Optik:
    button: {
      base: 'rounded-none font-display font-bold uppercase tracking-wider',
    },
    badge: {
      base: 'rounded-none font-display font-bold uppercase tracking-wide',
    },
    card: {
      root: 'rounded-none',
    },
  },

  // Social-Media-Profile. URLs sind noch NICHT von Adrian geliefert:
  // Leere url = Link wird nicht gerendert (TODO in plan.md Abschnitt 6.2).
  socials: [
    { name: 'GitHub', icon: 'i-lucide-github', url: '' }, // TODO: URL von Adrian nachreichen
    { name: 'LinkedIn', icon: 'i-lucide-linkedin', url: '' }, // TODO: URL von Adrian nachreichen
  ],
})
