"use client"

import { AppHeader } from "@/layout/AppHeader"
import { PageBody } from "@/components/PageBody"
import { SectionCard } from "@/components/SectionCard"

export function GuidePage() {
  return (
    <>
      <AppHeader
        title="How to"
        subtitle="Step-by-step guides for every page in Shichida SMS."
      />
      <PageBody>
        <SectionCard title="Welcome">
          <p className="text-sm text-muted-foreground">
            Welcome! The how-to guide will be implemented soon — it will walk
            you through each page, its filters and its actions.
          </p>
        </SectionCard>
      </PageBody>
    </>
  )
}
