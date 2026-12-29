import type { Dictionary } from "./types"

export const en: Dictionary = {
  meta: {
    title: "AdbinPay — Payments and virtual cards for businesses",
    description:
      "AdbinPay is the B2B platform for virtual cards, top-ups and operational payments for teams and agencies.",
  },
  nav: {
    home: "Home",
    catalog: "Catalog",
    virtualCards: "Virtual Cards",
    guides: "Guides",
    about: "About us",
    rules: "Rules",
    language: "Language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    contact: "Contact us",
  },
  home: {
    eyebrow: "B2B platform",
    title: "Payment infrastructure for teams that operate online.",
    subtitle:
      "Virtual cards, top-ups and spend management in a single dashboard. We are preparing the platform: operational sections will be available soon.",
    primaryCta: "Go to catalog",
    secondaryCta: "Talk to support",
    feeLabel: "Standard top-up fee",
    feeNote: "Applied to every top-up, with no hidden costs.",
    gatewayLabel: "Card payment gateway",
    gatewayOff: "Not active yet",
    gatewayOn: "Active",
    blocksTitle: "What you will find on AdbinPay",
    blocks: [
      {
        title: "Catalog",
        text: "List of available products and services, with prices and conditions.",
        href: "catalog",
      },
      {
        title: "Virtual Cards",
        text: "Issue and manage virtual cards for your team's operational spend.",
        href: "virtual-cards",
      },
      {
        title: "Guides",
        text: "Step-by-step procedures for top-ups, verification and card usage.",
        href: "guides",
      },
    ],
  },
  placeholder: {
    badge: "Coming soon",
    text: "This section will be published in upcoming updates. For immediate information, contact support.",
    back: "Back to home",
  },
  sections: {
    catalog: { title: "Catalog", description: "Products, services and pricing." },
    "virtual-cards": {
      title: "Virtual Cards",
      description: "Issuing, available BINs and virtual card limits.",
    },
    guides: { title: "Guides", description: "Operational documentation and procedures." },
    about: { title: "About us", description: "The AdbinPay team and mission." },
    rules: { title: "Rules", description: "Usage rules for the platform and services." },
    fees: { title: "Fees", description: "Fee and top-up structure." },
    faq: { title: "FAQ", description: "Answers to frequently asked questions." },
    terms: { title: "Terms of Service", description: "Contractual terms of the service." },
    privacy: { title: "Privacy Policy", description: "How we handle your personal data." },
    refunds: { title: "Refund Policy", description: "Conditions for refunds and chargebacks." },
  },
  footer: {
    tagline: "Payments and virtual cards for businesses and agencies.",
    support: "Support",
    operational: "Operations",
    legal: "Legal",
    rights: "All rights reserved.",
  },
  widget: {
    open: "Open contacts",
    close: "Close contacts",
    title: "Need help?",
    whatsapp: "Message us on WhatsApp",
    telegram: "Message us on Telegram",
  },
}
