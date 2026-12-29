import { notFound } from "next/navigation"
import { isLocale } from "@/lib/i18n/config"
import { getDictionary } from "@/lib/i18n/get-dictionary"
import { Hero } from "@/components/home/hero"
import { SectionGrid } from "@/components/home/section-grid"

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)

  return (
    <>
      <Hero lang={lang} copy={dict.home} />
      <SectionGrid lang={lang} copy={dict.home} />
    </>
  )
}
