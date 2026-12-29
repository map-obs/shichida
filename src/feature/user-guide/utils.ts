import type { Bi } from "./content"
import type { GuideLang } from "./hooks/useUserGuide"

/** Plain text of one side of a bilingual text (for alt text, titles). */
export const plain = (text: Bi, lang: GuideLang) =>
  (lang === "my" ? text[1] : text[0]).replace(/\*\*|\[\[|\]\]/g, "")
