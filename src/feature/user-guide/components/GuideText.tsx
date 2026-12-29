import { Fragment } from "react"
import type { Bi } from "../content"
import type { GuideLang } from "../hooks/useUserGuide"

/** One side of a bilingual text, with **bold** and [[On-screen label]] formatted. */
export function GuideText({ text, lang }: { text: Bi; lang: GuideLang }) {
  const s = lang === "my" ? text[1] : text[0]
  return (
    <>
      {s.split(/(\*\*.+?\*\*|\[\[.+?\]\])/g).map((part, i) =>
        part.startsWith("**") ? (
          <strong key={i}>{part.slice(2, -2)}</strong>
        ) : part.startsWith("[[") ? (
          <span
            key={i}
            className="rounded bg-accent px-1 font-semibold whitespace-nowrap text-accent-foreground"
          >
            {part.slice(2, -2)}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  )
}
