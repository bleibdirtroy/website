import { defineContentConfig, defineCollection, z } from '@nuxt/content'

// Eine Collection fuer alle Markdown-Inhalte. Die Locale steht im Dateinamen
// (z.B. ueber-mich.de.md -> stem "ueber-mich.de"); Seiten filtern per stem.
//
// WICHTIG: Nuxt Content v3 persistiert nur Felder, die im Schema deklariert sind.
// Ohne diese Definition wuerden timeline/categories/items/tags/... still
// verworfen und die Seiten nur Titel + Beschreibung zeigen.
export default defineContentConfig({
  collections: {
    site: defineCollection({
      type: 'page',
      source: '**/*.md',
      schema: z.object({
        // ueber-mich: Werdegang
        timeline: z.array(z.object({
          period: z.string(),
          title: z.string(),
          text: z.string(),
        })).optional(),
        // faehigkeiten: Skill-Kategorien
        categories: z.array(z.object({
          name: z.string(),
          skills: z.array(z.string()),
        })).optional(),
        // erfolge (title/date/text) und hobbies (name/text)
        items: z.array(z.object({
          title: z.string().optional(),
          name: z.string().optional(),
          date: z.string().optional(),
          text: z.string(),
        })).optional(),
        // projekte
        tags: z.array(z.string()).optional(),
        date: z.union([z.string(), z.date()]).optional(),
        image: z.string().optional(),
        repo: z.string().optional(),
        demo: z.string().optional(),
        featured: z.boolean().optional(),
        status: z.string().optional(),
      }),
    }),
  },
})
