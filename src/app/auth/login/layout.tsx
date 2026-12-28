"use client"

import { useEffect, useSyncExternalStore } from "react"
import { usePathname, useRouter } from "next/navigation"

const subscribe = () => () => {}
const getSnapshot = () => Boolean(localStorage.getItem("accessToken"))
const getServerSnapshot = () => false

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const hasToken = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  )

  useEffect(() => {
    if (hasToken) router.replace("/")
  }, [hasToken, router])

  if (hasToken) return null

  return (
    <main className="grid min-h-svh items-stretch overflow-hidden p-0 text-sm [grid-template-columns:minmax(0,2fr)_minmax(420px,1fr)] [background:linear-gradient(150deg,#2b211b,#7a3a1c_55%,#f9a619_130%)] max-[960px]:[grid-template-columns:minmax(0,1fr)_minmax(380px,0.9fr)] max-[720px]:block max-[720px]:overflow-auto">
      <section
        aria-label="Shichida School Management System"
        className="relative isolate min-h-svh text-white max-[720px]:hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-[0.16] [background-image:radial-gradient(circle,#fff_1px,transparent_1px)] bg-size-[28px_28px] [mask-image:linear-gradient(to_bottom_right,transparent,#000)]"
        />
        <div className="mx-auto flex min-h-full w-[min(680px,calc(100%-64px))] flex-col justify-between gap-14 py-14 pb-12 max-[960px]:w-[min(540px,calc(100%-48px))]">
          <div className="flex items-center gap-2.5 text-white">
            <span className="grid h-14 w-14 place-items-center rounded-[14px] bg-white px-2 py-1.5 shadow-[0_8px_24px_rgba(36,26,18,0.2)]">
              <img src="/shichida-logo.png" alt="Shichida" className="h-11 w-auto object-contain" />
            </span>
            <span className="flex flex-col leading-[1.05]">
              <strong className="text-[18px] tracking-[0.01em]">Shichida Myanmar</strong>
              <small className="mt-1.5 text-[11px] font-medium uppercase tracking-wider text-white/70 [font-family:var(--font-inter),sans-serif]">
                School Management System
              </small>
            </span>
          </div>

          <div className="max-w-150">
            <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              Learn · Grow · Connect
            </span>
            <h1 className="mt-5.5 mb-4.5 max-w-lg text-4xl font-bold leading-tight tracking-tight lg:text-5xl">
              Manage every child&apos;s learning journey in one place.
            </h1>
            <p className="m-0 max-w-[52ch] text-[15px] leading-[1.75] text-white/78">
              Keep branches, classes, attendance, assessments, progress reports and family
              communication connected through one shared workspace.
            </p>
          </div>

          <div
            aria-label="Platform highlights"
            className="flex flex-wrap gap-2.5 text-xs font-semibold text-white/78"
          >
            {["12-session progress", "Family communication", "Multi-branch visibility"].map((text) => (
              <span key={text} className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/8 px-3 py-1.5">
                <span className="text-brand-orange">✓</span>
                {text}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-1 flex min-h-svh items-center overflow-y-auto rounded-l-[44px] bg-white shadow-[-18px_0_50px_rgba(36,26,18,0.12)] animate-in duration-700 ease-out fade-in slide-in-from-right-100 max-[960px]:rounded-l-[32px] max-[720px]:min-h-svh max-[720px]:rounded-none max-[720px]:shadow-none">
        <div className="m-auto w-[min(430px,calc(100%-64px))] py-13 text-sm max-[720px]:w-[min(440px,calc(100%-40px))] max-[720px]:py-8.5">
          <div className="mb-12 hidden items-center gap-2.5 font-bold text-foreground [font-family:var(--font-fredoka),sans-serif] max-[720px]:flex">
            <img src="/shichida-logo.png" alt="Shichida" className="h-11 w-8.5 object-contain" />
            <span>Shichida Myanmar</span>
          </div>
          {pathname !== "/auth/login/forget-password" && (
            <>
              <h2 className="m-0 font-bold tracking-tight [font:700_32px/1.15_var(--font-fredoka),sans-serif]">
                Welcome back!
              </h2>
              <p className="mt-2.5 mb-8 leading-[1.6] text-muted-foreground">
                Sign in to access your dashboard and manage your workspace.
              </p>
            </>
          )}
          {children}
        </div>
      </section>
    </main>
  )
}
