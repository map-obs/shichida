"use client"

import { useSyncExternalStore } from "react"

// Placeholder branch list — replace with the branches API when available.
export const BRANCHES = [
  { id: "ALL", label: "All branches" },
  { id: "yangon", label: "Yangon" },
  { id: "mandalay", label: "Mandalay" },
  { id: "naypyidaw", label: "Nay Pyi Taw" },
  { id: "mawlamyine", label: "Mawlamyine" },
]

const STORAGE_KEY = "branch_filter"
const EVENT = "branch-filter-change"

export function getBranchFilter(): string {
  if (typeof window === "undefined") return "ALL"
  return localStorage.getItem(STORAGE_KEY) ?? "ALL"
}

export function setBranchFilter(id: string) {
  localStorage.setItem(STORAGE_KEY, id)
  window.dispatchEvent(new CustomEvent(EVENT, { detail: id }))
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange)
  window.addEventListener("storage", onChange)
  return () => {
    window.removeEventListener(EVENT, onChange)
    window.removeEventListener("storage", onChange)
  }
}

/** Selected branch id, synced across components via a window event + storage. */
export function useBranchFilter(): string {
  return useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(STORAGE_KEY) ?? "ALL",
    () => "ALL"
  )
}
