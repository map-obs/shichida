import type { ReactNode } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

/** A small link-button. */
export function LinkButton({
  href,
  children,
  primary,
}: {
  href: string
  children: ReactNode
  primary?: boolean
}) {
  return (
    <Button asChild size="sm" variant={primary ? "default" : "outline"}>
      <Link href={href}>{children}</Link>
    </Button>
  )
}
