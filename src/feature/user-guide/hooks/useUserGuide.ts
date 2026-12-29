import { useQuery } from "@tanstack/react-query"
import { useState } from "react"
import { getUserGuideAccess } from "../services/user-guide.service"

export const useUserGuideAccess = (enabled: boolean) =>
  useQuery({
    queryKey: ["user-guide", "access"],
    queryFn: getUserGuideAccess,
    enabled,
    staleTime: 5 * 60_000,
  })

export type GuideLang = "en" | "my"
const KEY = "guide-lang"

/** The reader's language choice, remembered in this browser. */
export function useGuideLang(): [GuideLang, (l: GuideLang) => void] {
  const [lang, setLang] = useState<GuideLang>(() => {
    try {
      return localStorage.getItem(KEY) === "my" ? "my" : "en"
    } catch {
      return "en"
    }
  })
  const set = (l: GuideLang) => {
    setLang(l)
    try {
      localStorage.setItem(KEY, l)
    } catch {
      // Storage blocked (private window) - the choice lasts for this visit only.
    }
  }
  return [lang, set]
}
