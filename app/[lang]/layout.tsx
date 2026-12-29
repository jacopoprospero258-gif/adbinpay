import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { notFound } from "next/navigation"
import "../globals.css"
import { siteConfig } from "@/lib/config"
import { isLocale, locales } from "@/lib/i18n/config"
import { getDictionary } from "@/lib/i18n/get-dictionary"
import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"
import { ContactWidget } from "@/components/site/contact-widget"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })

export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const dict = getDictionary(lang)
  return {
    metadataBase: new URL(siteConfig.domain),
    title: { default: dict.meta.title, template: "%s — AdbinPay" },
    description: dict.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { it: "/it", en: "/en", "x-default": "/it" },
    },
    openGraph: {
      siteName: "AdbinPay",
      title: dict.meta.title,
      description: dict.meta.description,
      url: `/${lang}`,
      locale: lang === "it" ? "it_IT" : "en_US",
      type: "website",
    },
    icons: { icon: "/icon.svg" },
  }
}

export const viewport: Viewport = {
  themeColor: "#0A0D12",
  colorScheme: "dark",
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)

  return (
    <html lang={lang} className={`bg-background ${geist.variable} ${geistMono.variable}`}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <Navbar lang={lang} nav={dict.nav} />
        <main className="flex-1 pt-16">{children}</main>
        <Footer lang={lang} dict={dict} />
        <ContactWidget copy={dict.widget} />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
