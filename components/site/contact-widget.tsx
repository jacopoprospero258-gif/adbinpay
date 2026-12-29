"use client"

import { useState } from "react"
import { MessageCircle, Send, X } from "lucide-react"
import { siteConfig } from "@/lib/config"
import type { Dictionary } from "@/lib/i18n/dictionaries/types"

export function ContactWidget({ copy }: { copy: Dictionary["widget"] }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          id="contact-widget-panel"
          className="w-64 rounded-xl border border-border bg-card p-3 shadow-2xl shadow-background animate-in fade-in slide-in-from-bottom-2"
        >
          <p className="px-2 pb-2 pt-1 text-sm font-medium text-foreground">{copy.title}</p>
          <ul className="flex flex-col gap-1">
            <li>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <span className="flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <MessageCircle className="size-4" aria-hidden="true" />
                </span>
                {copy.whatsapp}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <span className="flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Send className="size-4" aria-hidden="true" />
                </span>
                {copy.telegram}
              </a>
            </li>
          </ul>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="contact-widget-panel"
        aria-label={open ? copy.close : copy.open}
        className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {open ? <X className="size-5" /> : <MessageCircle className="size-6" />}
      </button>
    </div>
  )
}
