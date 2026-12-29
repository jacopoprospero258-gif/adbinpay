import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { siteConfig } from "@/lib/config"
import { localizedPath, type Locale } from "@/lib/i18n/config"
import type { Dictionary } from "@/lib/i18n/dictionaries/types"

type HeroProps = { lang: Locale; copy: Dictionary["home"] }

export function Hero({ lang, copy }: HeroProps) {
  const fee = new Intl.NumberFormat(lang === "it" ? "it-IT" : "en-US", {
    minimumFractionDigits: 1,
  }).format(siteConfig.defaultTopupFeePercent)

  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:px-6 md:py-28 lg:grid-cols-5 lg:items-end">
        <div className="flex flex-col gap-6 lg:col-span-3">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">{copy.eyebrow}</p>
          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            {copy.title}
          </h1>
          <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">{copy.subtitle}</p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={localizedPath(lang, "catalog")}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              {copy.primaryCta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href={siteConfig.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-md border border-border bg-card px-5 py-2.5 text-sm text-foreground transition-colors hover:bg-secondary"
            >
              {copy.secondaryCta}
            </a>
          </div>
        </div>

        <dl className="flex flex-col divide-y divide-border rounded-xl border border-border bg-card lg:col-span-2">
          <div className="flex flex-col gap-2 p-6">
            <dt className="text-sm text-muted-foreground">{copy.feeLabel}</dt>
            <dd className="text-5xl font-semibold tabular-nums tracking-tight text-foreground">
              {fee}
              <span className="text-primary">%</span>
            </dd>
            <dd className="text-sm leading-relaxed text-muted-foreground">{copy.feeNote}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 p-6">
            <dt className="text-sm text-muted-foreground">{copy.gatewayLabel}</dt>
            <dd className="inline-flex items-center gap-2 font-mono text-xs text-foreground">
              <span
                className={siteConfig.enableCardGateway ? "size-2 rounded-full bg-primary" : "size-2 rounded-full bg-muted-foreground"}
                aria-hidden="true"
              />
              {siteConfig.enableCardGateway ? copy.gatewayOn : copy.gatewayOff}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
