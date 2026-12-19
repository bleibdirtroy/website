export default defineAppConfig({
  // ZENTRALE STELLE fuer das Farbschema: primary aendern = komplettes Schema aendert sich.
  // Start: Petrol/Blau (teal). Neutrale Farbe: slate.
  ui: {
    colors: {
      primary: 'teal',
      neutral: 'slate',
    },
  },

  // Social-Media-Profile. URLs sind noch NICHT von Adrian geliefert:
  // Leere url = Link wird nicht gerendert (TODO in plan.md Abschnitt 6.2).
  socials: [
    { name: 'GitHub', icon: 'i-lucide-github', url: '' }, // TODO: URL von Adrian nachreichen
    { name: 'LinkedIn', icon: 'i-lucide-linkedin', url: '' }, // TODO: URL von Adrian nachreichen
  ],
})
