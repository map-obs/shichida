import { useEffect, useMemo, useState } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { usePathname } from "next/navigation"
import { AppHeader } from "@/layout/AppHeader"
import {
  flagsOfLetters,
  levelLabel,
  levelOf,
} from "@/feature/admin/permission-catalog"
import { PageBody } from "@/components/PageBody"
import { SectionCard } from "@/components/SectionCard"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useGuideMe } from "../hooks/useGuideMe"
import { cn } from "@/lib/utils"
import { GuideText } from "../components/GuideText"
import { DEV_MODULES } from "../content-development"
import { FAQ } from "../content-general"
import {
  CHAPTERS,
  TOPIC_TITLE,
  guideFor,
  sectionForPage,
  type PlacedSection,
} from "../guide-structure"
import { plain } from "../utils"
import { PERMISSION_SET_LABEL } from "@/feature/admin/labels"
import {
  MODULES,
  ROLE_OF_JOB_TITLE,
  ROLES,
  SCOPE_LABEL,
  type Bi,
  type GuideSection,
} from "../content"
import {
  useGuideLang,
  useUserGuideAccess,
  type GuideLang,
} from "../hooks/useUserGuide"

const L = {
  title: ["User guide", "အသုံးပြုသူလမ်းညွှန်"],
  subtitle: [
    "How to use the system in your role — with your own module access",
    "သင့်ရာထူးအလိုက် စနစ်အသုံးပြုနည်း — သင်၏ module အသုံးပြုခွင့်များနှင့်တကွ",
  ],
  overview: ["Overview", "အကျဉ်းချုပ်"],
  yourRole: ["Your role", "သင့်လုပ်ပိုင်ခွင့်"],
  otherRoles: ["Other roles", "အခြားရာထူးများ"],
  day: ["Your day", "နေ့စဉ်လုပ်ငန်း"],
  guides: ["Step-by-step guides", "အဆင့်ဆင့် လမ်းညွှန်"],
  modules: ["Modules and access", "Module များ နှင့် အသုံးပြုခွင့်"],
  modulesMine: [
    "What you can use — live from Roles & permissions",
    "သင်အသုံးပြုနိုင်သည်များ — Roles & permissions မှ လက်ရှိအတိုင်း",
  ],
  module: ["Module", "Module"],
  where: ["Where", "နေရာ"],
  access: ["Access", "အသုံးပြုခွင့်"],
  set: ["Permission set", "ခွင့်ပြုချက်အစု"],
  sees: ["Sees", "မြင်ရသည်"],
  isNew: ["New", "အသစ်"],
  everyone: [
    "Dashboard, Notifications, Rules, User guide",
    "Dashboard, Notifications, Rules, User guide",
  ],
  everyoneDesc: ["Everyone has these.", "လူတိုင်း ဝင်ရောက်ကြည့်ရှုနိုင်သည်"],
  loading: ["Loading access...", "ဝင်ရောက်ခွင့် ရယူနေသည်..."],
  noAccess: [
    "No modules beyond the ones everyone has.",
    "အများသုံး module များသာ အသုံးပြုခွင့်ရှိသည်",
  ],
  matrix: [
    "Who can do what — all roles",
    "လုပ်ပိုင်ခွင့်များ — အားလုံး လုပ်ဆောင်နိုင်ခွင့် ",
  ],
  matrixHint: [
    "Live permission matrix. Letters: View, Create, Edit, Approve.",
    "လက်ရှိ လုပ်ပိုင်ခွင့် ဇယား၊ စာများ  View, Create, Edit, Approve လုပ်ဆောင်နိုင်ပါသည်",
  ],
  signIn: [
    "Signing in and finding your way",
    "အကောင့်ဝင်ရောက်ခြင်းနှင့် လမ်းညွှန်ချက်များ",
  ],
  how: ["How access works", "အသုံးပြုခွင့် လုပ်ဆောင်ပုံ"],
  account: ["Your account", "သင့်အကောင့်"],
  search: ["Search the guide", "လမ်းညွှန်တွင်ရှာရန်"],
  contents: ["Contents", "မာတိကာ"],
  faq: [
    "FAQ and troubleshooting",
    "မေးလေ့ရှိသောမေးခွန်းများ နှင့် ပြဿနာဖြေရှင်းခြင်း",
  ],
  noMatch: [
    "Nothing in this guide matches. Try a shorter word.",
    "ဤလမ်းညွှန်တွင် ကိုက်ညီသည် မရှိပါ။ စကားလုံးတိုတို ဖြင့် စမ်းကြည့်ပါ။",
  ],
  parentApp: ["Parent app (mobile)", "မိဘ app (မိုဘိုင်း)"],
} satisfies Record<string, Bi>

const ACCOUNT_SHOT: Record<string, string> = {
  instructor: "instructor-account.jpg",
  hi: "instructor-account.jpg",
  parent: "parent-account.jpg",
}

const ALL_MODULES = { ...MODULES, ...DEV_MODULES }
const ORDER = Object.keys(ALL_MODULES)
/** `/guide` â€” the in-app user guide for the reader's own role, in English or Myanmar, in the
 *  same chapter order for everyone (see guide-structure.ts). */
export default function UserGuidePage() {
  const me = useGuideMe()
  const isParent = me.role === "PARENT"
  const [lang, setLang] = useGuideLang()
  const [query, setQuery] = useState("")
  const access = useUserGuideAccess(!isParent)
  const role = ROLES.find((r) => r.id === ROLE_OF_JOB_TITLE[me.role])
  const placed = useMemo(() => guideFor(role), [role])
  const q = query.trim().toLowerCase()
  const shown = useMemo(
    () =>
      q
        ? placed.filter((p) => sectionText(p.section, lang).includes(q))
        : placed,
    [placed, q, lang]
  )
  const faq = useMemo(
    () =>
      q
        ? FAQ.filter((f) =>
            `${plain(f.q, lang)} ${plain(f.a, lang)}`.toLowerCase().includes(q)
          )
        : FAQ,
    [q, lang]
  )

  // "How to" links land on /guide#m-<page>: open the section that explains that page (or, when
  // the role has none, the page's row in "What you can see"), once the page has drawn.
  const pathname = usePathname()
  const [hash, setHash] = useState("")
  useEffect(() => {
    const read = () => setHash(window.location.hash)
    read()
    window.addEventListener("hashchange", read)
    return () => window.removeEventListener("hashchange", read)
  }, [pathname])
  useEffect(() => {
    if (!hash || access.isLoading) return
    const key = hash.startsWith("#m-") ? hash.slice(3) : null
    const target = key
      ? (sectionForPage(placed, key)?.id ?? `mod-${key}`)
      : hash.slice(1)
    const el = document.getElementById(target)
    if (!el) return
    el.scrollIntoView({ block: "start" })
    el.setAttribute("data-focused", "true")
    const t = window.setTimeout(() => el.removeAttribute("data-focused"), 2500)
    return () => window.clearTimeout(t)
  }, [hash, access.isLoading, placed])

  const accountShot = ACCOUNT_SHOT[role?.id ?? ""] ?? "exec-account.jpg"
  let topicNo = 0
  return (
    <>
      <AppHeader
        title={plain(L.title, lang)}
        subtitle={plain(L.subtitle, lang)}
        actions={<LangSwitch lang={lang} onChange={setLang} />}
      />
      <PageBody>
        <div
          lang={lang}
          className={cn(
            "mx-auto grid w-full max-w-6xl gap-6 lg:grid-cols-[15rem_1fr]",
            lang === "my" && "leading-relaxed"
          )}
        >
          <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
            <div className="relative mb-3">
              <Search className="pointer-events-none absolute top-2.5 left-2.5 size-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={plain(L.search, lang)}
                aria-label={plain(L.search, lang)}
                className="pl-8"
              />
            </div>
            <Toc placed={shown} faq={faq.length > 0} lang={lang} />
          </aside>

          <div className="min-w-0 space-y-4">
            {role && (
              <SectionCard>
                <div className="space-y-1">
                  <h2 className="text-xl font-bold">
                    <GuideText text={role.name} lang={lang} />
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    <GuideText text={role.short} lang={lang} />
                  </p>
                </div>
              </SectionCard>
            )}
            {q && !shown.length && !faq.length && (
              <p className="rounded-lg border bg-card p-4 text-sm text-muted-foreground">
                <GuideText text={L.noMatch} lang={lang} />
              </p>
            )}
            {CHAPTERS.map((ch, ci) => {
              const inChapter = shown.filter((p) => ch.topics.includes(p.topic))
              if (!inChapter.length && !(ch.id === "daily" && role && !q))
                return null
              return (
                <section key={ch.id} id={`c-${ch.id}`} className="space-y-4">
                  <h2 className="scroll-mt-24 pt-2 text-lg font-bold">
                    {ci + 1}. <GuideText text={ch.title} lang={lang} />
                  </h2>
                  {ch.id === "steps"
                    ? ch.topics.map((topic) => {
                        const list = inChapter.filter((p) => p.topic === topic)
                        if (!list.length) return null
                        topicNo++
                        return (
                          <div
                            key={topic}
                            id={`t-${topic}`}
                            className="scroll-mt-24 space-y-4"
                          >
                            <h3 className="text-base font-semibold text-muted-foreground">
                              {ci + 1}.{topicNo}{" "}
                              <GuideText
                                text={TOPIC_TITLE[topic]}
                                lang={lang}
                              />
                            </h3>
                            {list.map((p) => (
                              <Section
                                key={p.id}
                                id={p.id}
                                s={p.section}
                                lang={lang}
                                parentApp={isParent}
                              />
                            ))}
                          </div>
                        )
                      })
                    : inChapter.map((p) => (
                        <div key={p.id} className="space-y-4">
                          <Section
                            id={p.id}
                            s={
                              p.section.title[0] === "Your account"
                                ? {
                                    ...p.section,
                                    images: [
                                      {
                                        file: accountShot,
                                        caption: [
                                          "My account",
                                          "ကျွန်ုပ်၏ အကောင့်",
                                        ],
                                      },
                                    ],
                                  }
                                : p.section
                            }
                            lang={lang}
                            parentApp={isParent}
                          />
                          {p.section.title[0] ===
                            "Your role and what you can see" && (
                            <ModulesCard
                              lang={lang}
                              perms={
                                isParent
                                  ? PARENT_ACCESS
                                  : (access.data?.myAccess ?? null)
                              }
                              loading={access.isLoading}
                              permissionSet={
                                isParent
                                  ? null
                                  : (access.data?.myPermissionSet ??
                                    me.permissionSet ?? null)
                              }
                              dataScope={me.dataScope ?? ""}
                            />
                          )}
                          {p.section.title[0] ===
                            "Today's tasks and the red numbers" &&
                            role &&
                            !q && (
                              <SectionCard
                                id="g-your-day"
                                title={<GuideText text={L.day} lang={lang} />}
                              >
                                <Steps items={role.day} lang={lang} />
                              </SectionCard>
                            )}
                        </div>
                      ))}
                </section>
              )
            })}
            {faq.length > 0 && (
              <section id="c-faq" className="space-y-4">
                <h2 className="scroll-mt-24 pt-2 text-lg font-bold">
                  {CHAPTERS.length + 1}. <GuideText text={L.faq} lang={lang} />
                </h2>
                <SectionCard flush>
                  <div className="divide-y">
                    {faq.map((f, i) => (
                      <details key={i} className="group px-4 py-3" open={!!q}>
                        <summary className="cursor-pointer text-sm font-semibold">
                          <GuideText text={f.q} lang={lang} />
                        </summary>
                        <p className="mt-2 text-sm text-muted-foreground">
                          <GuideText text={f.a} lang={lang} />
                        </p>
                      </details>
                    ))}
                  </div>
                </SectionCard>
              </section>
            )}
          </div>
        </div>
      </PageBody>
    </>
  )
}

/** All of a section's words in one language, for the search box. */
function sectionText(s: GuideSection, lang: GuideLang): string {
  return [
    plain(s.title, lang),
    ...s.steps.map((x) => plain(x, lang)),
    s.callout ? plain(s.callout, lang) : "",
    ...s.images.map((im) => plain(im.caption, lang)),
  ]
    .join(" ")
    .toLowerCase()
}

/** The left-hand contents: chapters, then each section (sticky on a computer). */
function Toc({
  placed,
  faq,
  lang,
}: {
  placed: PlacedSection[]
  faq: boolean
  lang: GuideLang
}) {
  let topicNo = 0
  return (
    <nav aria-label={plain(L.contents, lang)} className="space-y-3 text-sm">
      <div className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        <GuideText text={L.contents} lang={lang} />
      </div>
      {CHAPTERS.map((ch, ci) => {
        const list = placed.filter((p) => ch.topics.includes(p.topic))
        if (!list.length) return null
        return (
          <div key={ch.id} className="space-y-1">
            <a
              href={`#c-${ch.id}`}
              className="block font-semibold hover:underline"
            >
              {ci + 1}. <GuideText text={ch.title} lang={lang} />
            </a>
            <ul className="space-y-0.5 border-l pl-3">
              {ch.id === "steps"
                ? ch.topics.map((topic) => {
                    const items = list.filter((p) => p.topic === topic)
                    if (!items.length) return null
                    topicNo++
                    return (
                      <li key={topic}>
                        <a
                          href={`#t-${topic}`}
                          className="block py-0.5 font-medium hover:underline"
                        >
                          {ci + 1}.{topicNo}{" "}
                          <GuideText text={TOPIC_TITLE[topic]} lang={lang} />
                        </a>
                        <ul className="space-y-0.5 pl-3">
                          {items.map((p) => (
                            <TocLink key={p.id} p={p} lang={lang} />
                          ))}
                        </ul>
                      </li>
                    )
                  })
                : list.map((p) => <TocLink key={p.id} p={p} lang={lang} />)}
            </ul>
          </div>
        )
      })}
      {faq && (
        <a href="#c-faq" className="block font-semibold hover:underline">
          {CHAPTERS.length + 1}. <GuideText text={L.faq} lang={lang} />
        </a>
      )}
    </nav>
  )
}

function TocLink({ p, lang }: { p: PlacedSection; lang: GuideLang }) {
  return (
    <li>
      <a
        href={`#${p.id}`}
        className="block py-0.5 text-muted-foreground hover:text-foreground hover:underline"
      >
        {plain(p.section.title, lang)}
        {p.section.isNew && (
          <span className="ml-1 text-[10px] font-semibold text-brand-coral uppercase">
            {plain(L.isNew, lang)}
          </span>
        )}
      </a>
    </li>
  )
}

function LangSwitch({
  lang,
  onChange,
}: {
  lang: GuideLang
  onChange: (l: GuideLang) => void
}) {
  return (
    <div
      role="group"
      aria-label="Language / ဘာသာစကား"
      className="inline-flex rounded-full border border-border bg-muted p-0.5"
    >
      {(
        [
          ["en", "English"],
          ["my", "မြန်မာ"],
        ] as const
      ).map(([l, label]) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={lang === l}
          onClick={() => onChange(l)}
          className={cn(
            "min-h-9 rounded-full px-3.5 text-sm font-medium text-muted-foreground",
            lang === l && "bg-primary text-primary-foreground"
          )}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

function Steps({ items, lang }: { items: readonly Bi[]; lang: GuideLang }) {
  return (
    <ol className="space-y-2">
      {items.map((s, i) => (
        <li key={i} className="grid grid-cols-[1.75rem_1fr] gap-2 text-sm">
          <span className="mt-0.5 flex size-6 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">
            {i + 1}
          </span>
          <span className="min-w-0">
            <GuideText text={s} lang={lang} />
          </span>
        </li>
      ))}
    </ol>
  )
}

function Shot({
  file,
  caption,
  lang,
  mobile = false,
}: {
  file: string
  caption: Bi
  lang: GuideLang
  mobile?: boolean
}) {
  return (
    <figure className={cn("min-w-0", mobile && "max-w-xs")}>
      {mobile && (
        <div className="mb-1 text-[11px] font-semibold text-muted-foreground uppercase">
          <GuideText text={L.parentApp} lang={lang} />
        </div>
      )}
      <a
        href={`/guide/${file}`}
        target="_blank"
        rel="noreferrer"
        className="block overflow-hidden rounded-lg border border-border bg-card hover:border-primary"
      >
        <img
          src={`/guide/${file}`}
          alt={plain(caption, lang)}
          loading="lazy"
          data-guide-image
          // Every guide screenshot is 1280Ã—800: reserving the space stops the page jumping as
          // images load, so "How to" links land exactly on their section.
          width={1280}
          height={800}
          className="block h-auto w-full"
        />
      </a>
      <figcaption className="mt-1 text-xs text-muted-foreground">
        <GuideText text={caption} lang={lang} />
      </figcaption>
    </figure>
  )
}

function Section({
  id,
  s,
  lang,
  parentApp,
}: {
  id: string
  s: GuideSection
  lang: GuideLang
  parentApp: boolean
}) {
  // Phone screenshots only for the parent app; staff guides use desktop screenshots.
  const phone = s.phone && parentApp
  return (
    <SectionCard
      id={id}
      className="scroll-mt-24"
      title={
        <span>
          <GuideText text={s.title} lang={lang} />
          {s.isNew && (
            <span className="ml-2 rounded border border-brand-coral px-1.5 text-[11px] font-semibold text-brand-coral uppercase">
              <GuideText text={L.isNew} lang={lang} />
            </span>
          )}
        </span>
      }
    >
      <div
        className={cn(
          "grid gap-4",
          phone ? "lg:grid-cols-2" : "lg:grid-cols-[1fr_1.25fr]"
        )}
      >
        <div className="min-w-0 space-y-3">
          <Steps items={s.steps} lang={lang} />
          {s.callout && (
            <p className="rounded-r-lg border-l-4 border-primary bg-accent/60 px-3 py-2 text-sm">
              <GuideText text={s.callout} lang={lang} />
            </p>
          )}
        </div>
        <div className={cn("min-w-0", s.images.length > 1 ? "space-y-3" : "")}>
          {s.images.map((im) => (
            <Shot
              key={im.file}
              file={im.file}
              caption={im.caption}
              lang={lang}
              mobile={phone}
            />
          ))}
        </div>
      </div>
    </SectionCard>
  )
}

/** The reader's access to one area, in the same words as the Roles page. */
function Flags({ code }: { code: string | undefined }) {
  const { level } = levelOf(flagsOfLetters(code?.toLowerCase()))
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap",
        level === "none"
          ? "border-border text-muted-foreground"
          : "border-brand-green bg-brand-green-soft text-brand-green"
      )}
    >
      {levelLabel(level)}
    </span>
  )
}

function ModuleTable({
  perms,
  lang,
}: {
  perms: Record<string, string>
  lang: GuideLang
}) {
  const keys = ORDER.filter((k) => perms[k])
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              <GuideText text={L.module} lang={lang} />
            </TableHead>
            <TableHead>
              <GuideText text={L.where} lang={lang} />
            </TableHead>
            <TableHead>
              <GuideText text={L.access} lang={lang} />
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {keys.map((k) => {
            const m = ALL_MODULES[k]
            return (
              <TableRow
                key={k}
                id={`mod-${k}`}
                className="scroll-mt-24 target:bg-brand-orange-soft/60"
              >
                <TableCell className="min-w-56 align-top whitespace-normal">
                  <div className="font-medium">
                    <GuideText text={m.name} lang={lang} />
                    {m.isNew && (
                      <span className="ml-1.5 text-[11px] font-semibold text-brand-coral uppercase">
                        <GuideText text={L.isNew} lang={lang} />
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    <GuideText text={m.desc} lang={lang} />
                  </div>
                </TableCell>
                <TableCell className="align-top">
                  <code className="text-xs">{m.path}</code>
                </TableCell>
                <TableCell className="align-top">
                  <Flags code={perms[k]} />
                </TableCell>
              </TableRow>
            )
          })}
          <TableRow>
            <TableCell className="whitespace-normal">
              <div className="font-medium">
                <GuideText text={L.everyone} lang={lang} />
              </div>
              <div className="text-xs text-muted-foreground">
                <GuideText text={L.everyoneDesc} lang={lang} />
              </div>
            </TableCell>
            <TableCell>
              <code className="text-xs">/dashboard</code>
            </TableCell>
            <TableCell>
              <Flags code="V" />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  )
}

/** The fixed parent-portal access (parents don't load the staff matrix). */
const PARENT_ACCESS: Record<string, string> = {
  aiSummary: "V",
  attendance: "V",
  child: "V",
  da: "V",
  leave: "VC",
  renewal: "VE",
  reports: "V",
  rewards: "V",
  royal: "V",
  schedule: "V",
  tickets: "VC",
}

/** The reader's own areas and access level, live from Roles & permissions. */
function ModulesCard({
  lang,
  perms,
  loading,
  permissionSet,
  dataScope,
}: {
  lang: GuideLang
  perms: Record<string, string> | null
  loading: boolean
  permissionSet: string | null
  dataScope: string
}) {
  return (
    <SectionCard
      title={<GuideText text={L.modules} lang={lang} />}
      hint={plain(L.modulesMine, lang)}
      flush
    >
      <div className="flex flex-wrap gap-2 px-4 pt-3 text-xs">
        {permissionSet && (
          <span className="rounded-full border border-border px-2.5 py-0.5">
            <GuideText text={L.set} lang={lang} />:{" "}
            <strong>
              {PERMISSION_SET_LABEL[permissionSet] ??
                permissionSet.replace(/_/g, " ").toLowerCase()}
            </strong>
          </span>
        )}
        <span className="rounded-full border border-border px-2.5 py-0.5">
          <GuideText text={L.sees} lang={lang} />:{" "}
          <strong>
            <GuideText
              text={SCOPE_LABEL[dataScope] ?? [dataScope, dataScope]}
              lang={lang}
            />
          </strong>
        </span>
      </div>
      {perms ? (
        <ModuleTable perms={perms} lang={lang} />
      ) : (
        <p className="p-4 text-sm text-muted-foreground">
          <GuideText text={loading ? L.loading : L.noAccess} lang={lang} />
        </p>
      )}
    </SectionCard>
  )
}
