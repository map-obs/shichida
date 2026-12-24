import Link from "next/link"

export default function GuidePage() {
  return (
    <main className="mx-auto w-full max-w-3xl p-6">
      <div className="rounded-lg border border-border bg-card p-6">
        <h1 className="text-xl font-bold text-foreground">How to</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Use the sidebar to move between dashboard, content, administration,
          and settings pages. Select a branch at the top of the sidebar to
          filter branch-specific data.
        </p>
        <Link
          href="/"
          className="mt-4 inline-flex text-sm font-medium text-primary hover:underline"
        >
          Return to dashboard
        </Link>
      </div>
    </main>
  )
}
