import type { Section } from "../config"

type SectionCopy = { title: string; description: string }

export type Dictionary = {
  meta: { title: string; description: string }
  nav: {
    home: string
    catalog: string
    virtualCards: string
    guides: string
    about: string
    rules: string
    language: string
    openMenu: string
    closeMenu: string
    contact: string
  }
  home: {
    eyebrow: string
    title: string
    subtitle: string
    primaryCta: string
    secondaryCta: string
    feeLabel: string
    feeNote: string
    gatewayLabel: string
    gatewayOff: string
    gatewayOn: string
    blocksTitle: string
    blocks: { title: string; text: string; href: Section }[]
  }
  placeholder: { badge: string; text: string; back: string }
  sections: Record<Section, SectionCopy>
  footer: {
    tagline: string
    support: string
    operational: string
    legal: string
    rights: string
  }
  widget: {
    open: string
    close: string
    title: string
    whatsapp: string
    telegram: string
  }
}
