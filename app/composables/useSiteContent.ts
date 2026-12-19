export interface TimelineEntry {
  period: string
  title: string
  text: string
}

export interface SkillCategory {
  name: string
  skills: string[]
}

export interface AchievementItem {
  title: string
  date: string
  text: string
}

export interface HobbyItem {
  name: string
  text: string
}

export interface Project {
  slug: string
  stem: string
  title: string
  description: string
  date?: string
  tags?: string[]
  image?: string
  repo?: string
  demo?: string
  featured?: boolean
  status?: string
}

// Lädt eine einzelne Inhaltsseite passend zur aktiven Locale.
// Dateikonvention: content/<stem>.<locale>.md (z.B. ueber-mich.de.md)
export function useContentPage(stem: string) {
  const { locale } = useI18n()

  return useAsyncData(
    `content-${stem}`,
    async () => {
      const docs = await queryCollection('site').all()
      return docs.find(doc => doc.stem === `${stem}.${locale.value}`) || null
    },
    { watch: [locale] },
  )
}

// Lädt alle Projekte der aktiven Locale, neueste zuerst.
export function useContentProjects() {
  const { locale } = useI18n()

  return useAsyncData(
    'content-projects',
    async () => {
      const docs = await queryCollection('site').all()
      return docs
        .filter(doc => doc.stem.startsWith('projekte/') && doc.stem.endsWith(`.${locale.value}`))
        .map(doc => ({
          ...doc,
          slug: doc.stem.split('/').pop()!.replace(`.${locale.value}`, ''),
        }))
        .sort((a, b) => String(b.date).localeCompare(String(a.date))) as Project[]
    },
    { watch: [locale] },
  )
}

// Lädt ein einzelnes Projekt anhand seines Slugs.
export function useContentProject(slug: string) {
  const { locale } = useI18n()

  return useAsyncData(
    `content-project-${slug}`,
    async () => {
      const docs = await queryCollection('site').all()
      return docs.find(doc => doc.stem === `projekte/${slug}.${locale.value}`) || null
    },
    { watch: [locale] },
  )
}
