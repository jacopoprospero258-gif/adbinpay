import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { isLocale, isSection, locales, sections } from "@/lib/i18n/config"
import { getDictionary } from "@/lib/i18n/get-dictionary"
import { PlaceholderSection } from "@/components/site/placeholder-section"

export const dynamicParams = false

export function generateStaticParams() {
  return locales.flatMap((lang) => sections.map((section) => ({ lang, section })))
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[section]">): Promise<Metadata> {
  const { lang, section } = await params
  if (!isLocale(lang) || !isSection(section)) return {}
  const copy = getDictionary(lang).sections[section]
  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: `/${lang}/${section}`,
      languages: { it: `/it/${section}`, en: `/en/${section}` },
    },
  }
}

export default async function SectionPage({ params }: PageProps<"/[lang]/[section]">) {
  const { lang, section } = await params
  if (!isLocale(lang) || !isSection(section)) notFound()
  const dict = getDictionary(lang)

  return <PlaceholderSection lang={lang} section={dict.sections[section]} copy={dict.placeholder} />
}
