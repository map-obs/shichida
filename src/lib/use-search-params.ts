"use client"

import {
  usePathname,
  useRouter,
  useSearchParams as useNextSearchParams,
} from "next/navigation"
import { useCallback } from "react"

type SetSearchParams = (
  next:
    | URLSearchParams
    | ((prev: URLSearchParams) => URLSearchParams),
  navigateOpts?: { replace?: boolean }
) => void

/**
 * Drop-in replacement for react-router's `useSearchParams`.
 * Returns [params, setParams] where setParams accepts a URLSearchParams
 * or an updater function, matching the old API.
 */
export function useSearchParams() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useNextSearchParams()

  const setSearchParams = useCallback<SetSearchParams>(
    (next, navigateOpts) => {
      const params =
        typeof next === "function"
          ? next(new URLSearchParams(searchParams.toString()))
          : next
      const qs = params.toString()
      const url = qs ? `${pathname}?${qs}` : pathname
      const navigate = navigateOpts?.replace ? router.replace : router.push
      navigate.call(router, url, { scroll: false })
    },
    [router, pathname, searchParams]
  )

  return [searchParams, setSearchParams] as const
}
