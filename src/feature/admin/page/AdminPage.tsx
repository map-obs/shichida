import { useState } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { AppHeader } from "@/layout/AppHeader"
import { PageBody } from "@/components/PageBody"
import { QueryState } from "@/components/QueryState"
import { SectionCard } from "@/components/SectionCard"
import { StatusBadge } from "@/components/StatusBadge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useAdminPage } from "../hooks/useAdmin"
import { SettingEditButton } from "../components/SettingEditModal"
import { TierEditButton } from "../components/TierEditModal"
import type { Setting } from "../types"
import { JOB_TITLE_LABEL } from "../labels"

/** A setting's value as readable text — lists and nested objects included, never "[object Object]". */
function settingText(v: unknown): string {
  if (v === null || v === undefined) return "—"
  if (Array.isArray(v))
    return v
      .map((x) =>
        typeof x === "object" && x !== null
          ? `(${settingText(x)})`
          : settingText(x)
      )
      .join(", ")
  if (typeof v === "object")
    return Object.entries(v as Record<string, unknown>)
      .map(([k, x]) => `${k}: ${settingText(x)}`)
      .join(" · ")
  if (typeof v === "boolean") return v ? "Yes" : "No"
  return String(v)
}

function RuleName({ s }: { s: Setting }) {
  return (
    <>
      <span className="font-medium">{s.label}</span>
      {s.help && (
        <div className="text-xs whitespace-normal text-muted-foreground">
          {s.help}
        </div>
      )}
    </>
  )
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`

/** Topics for the business rules, so a setting is found by what it is about. */
const TOPICS: [title: string, test: RegExp][] = [
  [
    "Leave, On hold and package expiry",
    /^(leave|block|hold|longBlock|makeupAfter|special|validMonths|expiryNotice|closureEnd)/,
  ],
  [
    "Classes and attendance",
    /^(attendanceCodes|class|operatingDays|sessionsPerSection|lessonAdvance|programEnd|schoolChange)/,
  ],
  ["Trials and new families", /^(trial|reserveHold)/],
  [
    "Fees, payments and renewal",
    /^(fee|payment|refund|registration|notContinue|renewal|retention|ruleChange)/,
  ],
  [
    "DA tests and progress reports",
    /^(da|discussion|progress|hiTaught|aiSummary|parentMeeting|certificate)/,
  ],
  ["Awards and Royal Club", /^(award|attendancePrize|guardian|royal|tier)/],
  ["Teachers", /^(instructor|observation|teachers)/],
  ["Sales", /^sales/],
]
const topicOf = (key: string) =>
  TOPICS.find(([, t]) => t.test(key))?.[0] ?? "Other"

function SettingRow({ s }: { s: Setting }) {
  return (
    <TableRow>
      <TableCell className="max-w-md">
        <RuleName s={s} />
      </TableCell>
      <TableCell className="max-w-xs font-medium whitespace-normal">
        {s.key === "specialDecideRoles" && Array.isArray(s.value)
          ? s.value.map((r) => JOB_TITLE_LABEL[String(r)] ?? r).join(", ")
          : settingText(s.value)}
      </TableCell>
      <TableCell>
        <SettingEditButton
          settingKey={s.key}
          label={s.label}
          value={s.value as string | number | boolean | Record<string, unknown>}
          help={s.help}
        />
      </TableCell>
    </TableRow>
  )
}

function BusinessRules({ settings }: { settings: Setting[] }) {
  const [search, setSearch] = useState("")
  const q = search.trim().toLowerCase()
  const shown = settings.filter(
    (s) =>
      !q ||
      s.label.toLowerCase().includes(q) ||
      (s.help ?? "").toLowerCase().includes(q)
  )
  const groups = [...TOPICS.map(([t]) => t), "Other"]
    .map((t) => ({ title: t, rows: shown.filter((s) => topicOf(s.key) === t) }))
    .filter((g) => g.rows.length)
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative w-full max-w-sm">
          <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Find a rule, e.g. notice, On hold, fee"
            className="pl-8"
          />
        </div>
      </div>
      {groups.length === 0 && (
        <p className="text-sm text-muted-foreground">No rule matches.</p>
      )}
      {groups.map((g) => (
        <SectionCard
          key={g.title}
          title={g.title}
          hint={plural(g.rows.length, "rule")}
          flush
        >
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Rule</TableHead>
                  <TableHead>Current value</TableHead>
                  <TableHead />
                </TableRow>
              </TableHeader>
              <TableBody>
                {g.rows.map((s) => (
                  <SettingRow key={s.key} s={s} />
                ))}
              </TableBody>
            </Table>
          </div>
        </SectionCard>
      ))}
    </>
  )
}

export default function AdminPage() {
  const q = useAdminPage()
  return (
    <>
      <AppHeader
        title="Business rules"
        subtitle="Every rule head office can change, grouped by topic."
      />
      <PageBody>
        <QueryState query={q}>
          {({ settings, tiers }) => {
            return (
              <>
                <BusinessRules settings={settings} />
                <SectionCard title="Royal Club loyalty tiers" flush>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Tier</TableHead>
                          <TableHead>Requires</TableHead>
                          <TableHead>Discount</TableHead>
                          <TableHead>Benefits</TableHead>
                          <TableHead />
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {tiers.map((t) => {
                          const benefits = Array.isArray(t.benefits)
                            ? (t.benefits as string[])
                            : []
                          return (
                            <TableRow key={t.name} data-row-id={t.name}>
                              <TableCell>
                                <StatusBadge text={t.name} />
                              </TableCell>
                              <TableCell className="text-muted-foreground">
                                {t.min} points · {t.months} months
                                {t.minReferrals
                                  ? ` · ${t.minReferrals} referrals`
                                  : ""}
                                {t.minSocialPosts
                                  ? ` · ${t.minSocialPosts} social posts`
                                  : ""}
                              </TableCell>
                              <TableCell className="font-medium">
                                {t.discountPct
                                  ? `${t.discountPct}%`
                                  : t.discount}
                              </TableCell>
                              <TableCell className="max-w-xs whitespace-normal text-muted-foreground">
                                {benefits.join(", ") || "—"}
                              </TableCell>
                              <TableCell>
                                <TierEditButton
                                  name={t.name}
                                  min={t.min}
                                  months={t.months}
                                  minReferrals={t.minReferrals}
                                  minSocialPosts={t.minSocialPosts}
                                  discountPct={t.discountPct}
                                  discount={t.discount}
                                  benefits={benefits}
                                />
                              </TableCell>
                            </TableRow>
                          )
                        })}
                      </TableBody>
                    </Table>
                  </div>
                </SectionCard>
              </>
            )
          }}
        </QueryState>
      </PageBody>
    </>
  )
}
