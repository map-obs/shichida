import Link from "next/link"
import { ArrowLeft, Home } from "lucide-react"

export default function NotFound() {
  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden p-6 text-white [background:linear-gradient(150deg,#2b211b,#7a3a1c_55%,#f9a619_130%)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:radial-gradient(circle,#fff_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom_right,transparent,#000)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-brand-orange/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -bottom-20 size-80 rounded-full bg-brand-coral/20 blur-3xl"
      />

      <div className="relative z-[1] w-full max-w-xl rounded-3xl border border-white/15 bg-white/10 p-8 text-center shadow-[0_20px_60px_rgba(36,26,18,0.28)] backdrop-blur-md sm:p-12">
        <span className="inline-flex items-center rounded-full border border-white/25 bg-white/[0.08] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#ffe6bc]">
          Oops, page not found
        </span>

        <p className="mt-6 bg-gradient-to-b from-white to-white/40 bg-clip-text text-8xl font-bold leading-none tracking-[-0.04em] text-transparent sm:text-9xl">
          404
        </p>

        <h1 className="mt-4 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
          This page wandered off
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-[15px] leading-7 text-white/75">
          The page you’re looking for doesn’t exist or may have been moved. Let’s get you back on track.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-white px-5 text-sm font-semibold text-[#2b211b] shadow-[0_4px_14px_rgba(36,26,18,0.18)] transition-transform hover:-translate-y-0.5"
          >
            <Home className="size-4" />
            Go home
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-white/30 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <ArrowLeft className="size-4" />
            Back to dashboard
          </Link>
        </div>
      </div>
    </main>
  )
}
