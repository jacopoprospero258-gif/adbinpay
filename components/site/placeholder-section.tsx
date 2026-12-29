import Link from "next/link"
import { ArrowLeft, Mail } from "lucide-react"
import { siteConfig } from "@/lib/config"
import { localizedPath, type Locale } from "@/lib/i18n/config"
import type { Dictionary } from "@/lib/i18n/dictionaries/types"

type PlaceholderSectionProps = {
  lang: Locale
  section: { title: string; description: string }
  copy: Dictionary["placeholder"]
}

export function PlaceholderSection({ lang, section, copy }: PlaceholderSectionProps) {
  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:px-6 md:py-24">
      <header className="flex flex-col gap-4">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
          {copy.badge}
        </span>
        <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">{section.title}</h1>
        <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">{section.description}</p>
      </header>

      <div className="flex min-h-64 flex-col items-start justify-between gap-8 rounded-xl border border-dashed border-border bg-card p-6 md:p-10">
        <p className="max-w-xl leading-relaxed text-muted-foreground">{copy.text}</p>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={localizedPath(lang)}
            className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm text-foreground transition-colors hover:bg-secondary"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {copy.back}
          </Link>
          <a
            href={`mailto:${siteConfig.supportEmail}`}
            className="inline-flex items-center gap-2 rounded-md px-4 py-2 font-mono text-sm text-primary hover:underline"
          >
            <Mail className="size-4" aria-hidden="true" />
            {siteConfig.supportEmail}
          </a>
        </div>
      </div>
    </section>
  )
}
