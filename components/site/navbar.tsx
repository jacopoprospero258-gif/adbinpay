"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { localizedPath, locales, type Locale } from "@/lib/i18n/config"
import type { Dictionary } from "@/lib/i18n/dictionaries/types"
import { Logo } from "./logo"

type NavbarProps = {
  lang: Locale
  nav: Dictionary["nav"]
}

export function Navbar({ lang, nav }: NavbarProps) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const links = [
    { href: localizedPath(lang), label: nav.home },
    { href: localizedPath(lang, "catalog"), label: nav.catalog },
    { href: localizedPath(lang, "virtual-cards"), label: nav.virtualCards },
    { href: localizedPath(lang, "guides"), label: nav.guides },
    { href: localizedPath(lang, "about"), label: nav.about },
    { href: localizedPath(lang, "rules"), label: nav.rules },
  ]

  const restOfPath = pathname.split("/").slice(2).join("/")
  const isActive = (href: string) => pathname === href

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 md:px-6" aria-label="Main">
        <Link href={localizedPath(lang)} aria-label="AdbinPay home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground",
                  isActive(link.href) && "text-foreground",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitcher lang={lang} restOfPath={restOfPath} label={nav.language} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? nav.closeMenu : nav.openMenu}
            className="inline-flex size-9 items-center justify-center rounded-md border border-border text-foreground lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-nav" className="border-t border-border bg-background lg:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-4 py-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "block rounded-md px-3 py-3 text-sm text-muted-foreground hover:bg-card hover:text-foreground",
                    isActive(link.href) && "bg-card text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}

function LanguageSwitcher({ lang, restOfPath, label }: { lang: Locale; restOfPath: string; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex items-center rounded-md border border-border bg-card p-0.5">
      {locales.map((locale) => {
        const active = locale === lang
        return (
          <Link
            key={locale}
            href={localizedPath(locale, restOfPath)}
            hrefLang={locale}
            aria-current={active ? "true" : undefined}
            className={cn(
              "rounded px-2.5 py-1 font-mono text-xs font-medium uppercase transition-colors",
              active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {locale}
          </Link>
        )
      })}
    </div>
  )
}
