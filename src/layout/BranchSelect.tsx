"use client"

import { Building2 } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { BRANCHES, setBranchFilter, useBranchFilter } from "@/lib/branch-filter"

/** Branch picker styled to match v2's sidebar branch picker. */
export function BranchSelect() {
  const branch = useBranchFilter()

  return (
    <div className="mt-3">
      <Select value={branch} onValueChange={setBranchFilter}>
        <SelectTrigger
          className="w-full cursor-pointer bg-accent text-xs font-medium"
          aria-label="Branch filter"
        >
          <Building2 className="size-3.5" />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {BRANCHES.map((b) => (
            <SelectItem key={b.id} value={b.id} className="cursor-pointer">
              {b.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
