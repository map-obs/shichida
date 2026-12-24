import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-2 text-muted-foreground">
      <p className="text-3xl font-medium">404 Not Found</p>
      <Link href="/" className="text-sm text-blue-500 underline">
        Go Home
      </Link>
    </div>
  )
}
