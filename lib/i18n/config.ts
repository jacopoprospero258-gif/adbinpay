export const locales = ["it", "en"] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = "it"

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

export const sections = [
  "catalog",
  "virtual-cards",
  "guides",
  "about",
  "rules",
  "fees",
  "faq",
  "terms",
  "privacy",
  "refunds",
] as const
export type Section = (typeof sections)[number]

export function isSection(value: string): value is Section {
  return (sections as readonly string[]).includes(value)
}

export function localizedPath(lang: Locale, path = "") {
  const clean = path.replace(/^\/+/, "")
  return clean ? `/${lang}/${clean}` : `/${lang}`
}
