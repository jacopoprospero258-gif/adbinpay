import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { localizedPath, type Locale } from "@/lib/i18n/config"
import type { Dictionary } from "@/lib/i18n/dictionaries/types"

type SectionGridProps = { lang: Locale; copy: Dictionary["home"] }

export function SectionGrid({ lang, copy }: SectionGridProps) {
  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-20 md:px-6">
      <h2 className="text-balance text-2xl font-semibold tracking-tight">{copy.blocksTitle}</h2>
      <ul className="grid gap-4 md:grid-cols-3">
        {copy.blocks.map((block) => (
          <li key={block.href}>
            <Link
              href={localizedPath(lang, block.href)}
              className="group flex h-full flex-col gap-3 rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-foreground">{block.title}</h3>
                <ArrowUpRight
                  className="size-4 text-muted-foreground transition-colors group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{block.text}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
