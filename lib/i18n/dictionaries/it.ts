import type { Dictionary } from "./types"

export const it: Dictionary = {
  meta: {
    title: "AdbinPay — Pagamenti e carte virtuali per aziende",
    description:
      "AdbinPay è la piattaforma B2B per carte virtuali, ricariche e pagamenti operativi per team e agenzie.",
  },
  nav: {
    home: "Home",
    catalog: "Catalogo",
    virtualCards: "Carte Virtuali",
    guides: "Guide",
    about: "Chi siamo",
    rules: "Regole",
    language: "Lingua",
    openMenu: "Apri menu",
    closeMenu: "Chiudi menu",
    contact: "Contattaci",
  },
  home: {
    eyebrow: "Piattaforma B2B",
    title: "Infrastruttura di pagamento per team che operano online.",
    subtitle:
      "Carte virtuali, ricariche e gestione delle spese in un unico pannello. Stiamo preparando la piattaforma: le sezioni operative saranno disponibili a breve.",
    primaryCta: "Vai al catalogo",
    secondaryCta: "Parla con il supporto",
    feeLabel: "Commissione di ricarica standard",
    feeNote: "Applicata a ogni ricarica, senza costi nascosti.",
    gatewayLabel: "Gateway di pagamento con carta",
    gatewayOff: "Non ancora attivo",
    gatewayOn: "Attivo",
    blocksTitle: "Cosa trovi su AdbinPay",
    blocks: [
      {
        title: "Catalogo",
        text: "Elenco dei prodotti e dei servizi disponibili, con prezzi e condizioni.",
        href: "catalog",
      },
      {
        title: "Carte Virtuali",
        text: "Emissione e gestione delle carte virtuali per le spese operative del tuo team.",
        href: "virtual-cards",
      },
      {
        title: "Guide",
        text: "Procedure passo passo per ricariche, verifiche e utilizzo delle carte.",
        href: "guides",
      },
    ],
  },
  placeholder: {
    badge: "In preparazione",
    text: "Questa sezione verrà pubblicata nei prossimi aggiornamenti. Per informazioni immediate contatta il supporto.",
    back: "Torna alla home",
  },
  sections: {
    catalog: { title: "Catalogo", description: "Prodotti, servizi e prezzi." },
    "virtual-cards": {
      title: "Carte Virtuali",
      description: "Emissione, BIN disponibili e limiti delle carte virtuali.",
    },
    guides: { title: "Guide", description: "Documentazione operativa e procedure." },
    about: { title: "Chi siamo", description: "Il team e la missione di AdbinPay." },
    rules: { title: "Regole", description: "Regole d'uso della piattaforma e dei servizi." },
    fees: { title: "Commissioni", description: "Struttura delle commissioni e delle ricariche." },
    faq: { title: "FAQ", description: "Risposte alle domande più frequenti." },
    terms: { title: "Termini di servizio", description: "Condizioni contrattuali del servizio." },
    privacy: { title: "Privacy Policy", description: "Come trattiamo i tuoi dati personali." },
    refunds: { title: "Politica di rimborso", description: "Condizioni per rimborsi e storni." },
  },
  footer: {
    tagline: "Pagamenti e carte virtuali per aziende e agenzie.",
    support: "Supporto",
    operational: "Operativo",
    legal: "Legale",
    rights: "Tutti i diritti riservati.",
  },
  widget: {
    open: "Apri contatti",
    close: "Chiudi contatti",
    title: "Serve aiuto?",
    whatsapp: "Scrivici su WhatsApp",
    telegram: "Scrivici su Telegram",
  },
}
