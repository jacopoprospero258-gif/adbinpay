import type { Locale } from "./config"
import { en } from "./dictionaries/en"
import { it } from "./dictionaries/it"
import type { Dictionary } from "./dictionaries/types"

const dictionaries: Record<Locale, Dictionary> = { it, en }

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang]
}
