import {defineDocuments, defineLocations} from 'sanity/presentation'
import {baseLanguage, supportedLanguages} from '../utils/localization'

/** URL prefix of a language: none for the base language, `/<id>` for the others. */
const prefix = (id: string) => (id === baseLanguage.id ? '' : `/${id}`)

const otherLanguages = supportedLanguages.filter((language) => language.id !== baseLanguage.id)

// One select key per language so a page resolves a location for every translated slug.
const pageSelect = Object.fromEntries(
  supportedLanguages.flatMap((language) => [
    [`title_${language.id}`, `title.${language.id}`],
    [`slug_${language.id}`, `slug.${language.id}.current`],
  ]),
)

export const locations = {
  home: defineLocations({
    locations: supportedLanguages.map((language) => ({
      title: `Home (${language.id.toUpperCase()})`,
      href: prefix(language.id) || '/',
    })),
  }),
  page: defineLocations({
    select: pageSelect,
    resolve: (doc) => ({
      locations: supportedLanguages.flatMap((language) => {
        const slug = doc?.[`slug_${language.id}`]
        if (!slug) return []
        const title = doc?.[`title_${language.id}`] || doc?.[`title_${baseLanguage.id}`] || slug
        return [{title: `${title} (${language.id.toUpperCase()})`, href: `${prefix(language.id)}/${slug}`}]
      }),
    }),
  }),
}

export const mainDocuments = defineDocuments([
  {
    route: '/',
    filter: `_type == "home"`,
  },
  ...otherLanguages.map((language) => ({
    route: `/${language.id}`,
    filter: `_type == "home"`,
  })),
  {
    route: '/:slug',
    filter: `_type == "page" && slug.${baseLanguage.id}.current == $slug`,
  },
  ...otherLanguages.map((language) => ({
    route: `/${language.id}/:slug`,
    filter: `_type == "page" && slug.${language.id}.current == $slug`,
  })),
])
