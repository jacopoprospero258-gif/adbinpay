import Link from "next/link"
import { siteConfig } from "@/lib/config"
import { localizedPath, type Locale, type Section } from "@/lib/i18n/config"
import type { Dictionary } from "@/lib/i18n/dictionaries/types"
import { Logo } from "./logo"

type FooterProps = { lang: Locale; dict: Dictionary }

const operationalLinks: Section[] = ["catalog", "virtual-cards", "fees", "guides", "faq"]
const legalLinks: Section[] = ["rules", "terms", "privacy", "refunds"]

export function Footer({ lang, dict }: FooterProps) {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-4 md:px-6">
        <div className="flex flex-col gap-4 md:col-span-1">
          <Logo />
          <p className="text-sm leading-relaxed text-muted-foreground">{dict.footer.tagline}</p>
        </div>

        <FooterColumn title={dict.footer.operational}>
          {operationalLinks.map((s) => (
            <FooterLink key={s} href={localizedPath(lang, s)}>
              {dict.sections[s].title}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title={dict.footer.legal}>
          {legalLinks.map((s) => (
            <FooterLink key={s} href={localizedPath(lang, s)}>
              {dict.sections[s].title}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title={dict.footer.support}>
          <li>
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="font-mono text-sm text-foreground transition-colors hover:text-primary"
            >
              {siteConfig.supportEmail}
            </a>
          </li>
          <li>
            <a href={siteConfig.telegramUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground">
              Telegram
            </a>
          </li>
          <li>
            <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground">
              WhatsApp
            </a>
          </li>
        </FooterColumn>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between md:px-6">
          <p>
            © 2026 AdbinPay. {dict.footer.rights}
          </p>
          <p className="font-mono">adbinpay.com</p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{title}</h2>
      <ul className="flex flex-col gap-2.5">{children}</ul>
    </div>
  )
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-foreground/80 transition-colors hover:text-foreground">
        {children}
      </Link>
    </li>
  )
}
