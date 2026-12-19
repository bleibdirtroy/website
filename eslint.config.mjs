// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

// Projekt-Kriterien (dokumentiert in plan.md, Abschnitt 2 "Code-Qualität via CLI").
// Errors = müssen behoben werden. Warnings = sollen behoben werden, blockieren nicht.
export default withNuxt(
  {
    // Nicht lintbar: Skill-Dateien, Referenz-Material (z.B. Lebenslauf) und
    // Testskripte (berichten bewusst per console.log) sind nicht Teil des
    // Website-Codes.
    ignores: ['.agents/**', 'references/**', 'test/**'],
  },
  {
    rules: {
      // === Errors: echte Fehler und gefährliche Patterns ===
      'no-debugger': 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      'eqeqeq': ['error', 'always'],
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      'vue/no-unused-vars': 'error',
      'vue/no-mutating-props': 'error',
      'vue/define-props-declaration': 'error',
      'vue/define-emits-declaration': 'error',

      // === Warnings: Code-Qualität und Sicherheit ===
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      '@typescript-eslint/no-explicit-any': 'warn',
      'vue/no-v-html': 'warn',
      'vue/require-explicit-emits': 'warn',

      // === Bewusst deaktiviert ===
      // Einsilbige Nuxt-Seiten (kontakt.vue, hobbies.vue) und Auto-Import-Komponenten
      // wären sonst ständig betroffen.
      'vue/multi-word-component-names': 'off',
    },
  },
)
