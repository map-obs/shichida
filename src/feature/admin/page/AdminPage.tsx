"use client"

import { useMemo, useState } from "react"
import { Search } from "lucide-react"
import { AppHeader } from "@/layout/AppHeader"
import { PageBody } from "@/components/PageBody"
import { SectionCard } from "@/components/SectionCard"
import { StatusBadge } from "@/components/StatusBadge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { JOB_TITLE_LABEL } from "../labels"
import { MOCK_BUSINESS_RULES, MOCK_ROYAL_TIERS } from "../mock-data"
import type { Setting, Tier } from "../types"

function settingText(value: unknown): string {
  if (value === null || value === undefined) return "—"
  if (Array.isArray(value)) return value.map((item) => typeof item === "object" && item !== null ? `(${settingText(item)})` : settingText(item)).join(", ")
  if (typeof value === "object") return Object.entries(value as Record<string, unknown>).map(([key, item]) => `${key}: ${settingText(item)}`).join(" · ")
  if (typeof value === "boolean") return value ? "Yes" : "No"
  return String(value)
}

function RuleName({ setting }: { setting: Setting }) {
  return <><span className="font-medium">{setting.label}</span>{setting.help && <div className="text-xs whitespace-normal text-muted-foreground">{setting.help}</div>}</>
}

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`
const TOPICS: [string, RegExp][] = [
  ["Leave, On hold and package expiry", /^(leave|block|hold|longBlock|makeupAfter|special|validMonths|expiryNotice|closureEnd)/],
  ["Classes and attendance", /^(attendanceCodes|class|operatingDays|sessionsPerSection|lessonAdvance|programEnd|schoolChange)/],
  ["Trials and new families", /^(trial|reserveHold)/],
  ["Fees, payments and renewal", /^(fee|payment|refund|registration|notContinue|renewal|retention|ruleChange)/],
  ["DA tests and progress reports", /^(da|discussion|progress|hiTaught|aiSummary|parentMeeting|certificate)/],
  ["Awards and Royal Club", /^(award|attendancePrize|guardian|royal|tier)/],
  ["Teachers", /^(instructor|observation|teachers)/],
  ["Sales", /^sales/],
]
const topicOf = (key: string) => TOPICS.find(([, pattern]) => pattern.test(key))?.[0] ?? "Other"

function MockSettingEdit({ setting, onSave }: { setting: Setting; onSave: (key: string, value: Setting["value"]) => void }) {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState("")
  const [error, setError] = useState("")
  const value = setting.value
  const isObject = typeof value === "object" && value !== null
  const isBoolean = typeof value === "boolean"
  const isNumber = typeof value === "number"
  const openEditor = () => {
    setDraft(isObject ? JSON.stringify(value, null, 2) : String(value))
    setError("")
    setOpen(true)
  }
  const save = () => {
    try {
      const next = isObject ? JSON.parse(draft) : isBoolean ? draft === "true" : isNumber ? Number(draft) : draft
      if (isNumber && !Number.isFinite(next)) throw new Error("Enter a valid number.")
      onSave(setting.key, next as Setting["value"])
      setOpen(false)
    } catch {
      setError(isObject ? "Enter valid JSON." : "Enter a valid value.")
    }
  }
  return <>
    <Button variant="outline" size="sm" onClick={openEditor}>Edit</Button>
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader><DialogTitle>Edit rule</DialogTitle><DialogDescription>{setting.label}</DialogDescription></DialogHeader>
        <div className="space-y-2">
          <label className="text-sm font-medium">{Array.isArray(value) && setting.key === "specialDecideRoles" ? "Roles" : isObject ? "Value (JSON)" : isNumber ? "Value (number)" : "Value"}</label>
          {isObject ? <Textarea rows={6} className="font-mono" value={draft} onChange={(event) => setDraft(event.target.value)} /> : isBoolean ? <Select value={draft} onValueChange={setDraft}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="true">Yes</SelectItem><SelectItem value="false">No</SelectItem></SelectContent></Select> : <Input type={isNumber ? "number" : "text"} value={draft} onChange={(event) => setDraft(event.target.value)} />}
          {setting.help && <p className="rounded-md bg-muted/50 px-3 py-2 text-xs text-muted-foreground">{setting.help}</p>}
          {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
        <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={save}>Save rule</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  </>
}

function SettingRow({ setting, onSave }: { setting: Setting; onSave: (key: string, value: Setting["value"]) => void }) {
  const value = setting.key === "specialDecideRoles" && Array.isArray(setting.value)
    ? setting.value.map((role) => JOB_TITLE_LABEL[String(role)] ?? String(role)).join(", ")
    : settingText(setting.value)
  return <TableRow><TableCell className="max-w-md"><RuleName setting={setting} /></TableCell><TableCell className="max-w-xs font-medium whitespace-normal">{value}</TableCell><TableCell className="w-0 text-right whitespace-nowrap"><MockSettingEdit setting={setting} onSave={onSave} /></TableCell></TableRow>
}

function MockTierEdit({ tier, onSave }: { tier: Tier; onSave: (next: Tier) => void }) {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState(tier)
  const [benefits, setBenefits] = useState("")
  const openEditor = () => {
    setDraft(tier)
    setBenefits(Array.isArray(tier.benefits) ? tier.benefits.map(String).join("\n") : "")
    setOpen(true)
  }
  const setNumber = (key: "min" | "months" | "minReferrals" | "minSocialPosts" | "discountPct", value: string) => setDraft((current) => ({ ...current, [key]: Number(value) }))
  const fields: { key: "min" | "months" | "minReferrals" | "minSocialPosts" | "discountPct"; label: string }[] = [
    { key: "min", label: "Point threshold" }, { key: "months", label: "Months attended" }, { key: "minReferrals", label: "Referrals needed" }, { key: "minSocialPosts", label: "Social posts needed" }, { key: "discountPct", label: "Next-payment discount %" },
  ]
  return <>
    <Button variant="outline" size="sm" onClick={openEditor}>Edit</Button>
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader><DialogTitle>Edit {tier.name} tier</DialogTitle><DialogDescription>Mock changes are kept in this page until it is refreshed.</DialogDescription></DialogHeader>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {fields.map((field) => <label key={field.key} className="grid gap-1.5 text-sm font-medium">{field.label}<Input type="number" min="0" value={draft[field.key]} onChange={(event) => setNumber(field.key, event.target.value)} /></label>)}
          <label className="grid gap-1.5 text-sm font-medium">Discount wording<Input value={draft.discount} onChange={(event) => setDraft((current) => ({ ...current, discount: event.target.value }))} /></label>
        </div>
        <label className="grid gap-1.5 text-sm font-medium">Benefits (one per line)<Textarea className="min-h-24" value={benefits} onChange={(event) => setBenefits(event.target.value)} /></label>
        <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={() => { onSave({ ...draft, benefits: benefits.split("\n").map((benefit) => benefit.trim()).filter(Boolean) }); setOpen(false) }}>Save tier</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  </>
}

function BusinessRules({ settings, onSave }: { settings: Setting[]; onSave: (key: string, value: Setting["value"]) => void }) {
  const [search, setSearch] = useState("")
  const shown = settings.filter((setting) => {
    const query = search.trim().toLocaleLowerCase()
    return !query || setting.label.toLocaleLowerCase().includes(query) || (setting.help ?? "").toLocaleLowerCase().includes(query)
  })
  const groups = [...TOPICS.map(([title]) => title), "Other"].map((title) => ({ title, rows: shown.filter((setting) => topicOf(setting.key) === title) })).filter((group) => group.rows.length)
  return <>
    <div className="relative w-full max-w-sm"><Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" /><Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a rule, e.g. notice, On hold, fee" className="pl-8" aria-label="Find a business rule" /></div>
    {groups.length === 0 && <p className="text-sm text-muted-foreground">No rule matches.</p>}
    {groups.map((group) => <SectionCard key={group.title} title={group.title} hint={plural(group.rows.length, "rule")} flush><div className="overflow-x-auto"><Table><TableHeader><TableRow><TableHead>Rule</TableHead><TableHead>Current value</TableHead><TableHead className="w-0 text-right" /></TableRow></TableHeader><TableBody>{group.rows.map((setting) => <SettingRow key={setting.key} setting={setting} onSave={onSave} />)}</TableBody></Table></div></SectionCard>)}
  </>
}

export default function AdminPage() {
  const [settings, setSettings] = useState(MOCK_BUSINESS_RULES)
  const [tiers, setTiers] = useState(MOCK_ROYAL_TIERS)
  const saveSetting = (key: string, value: Setting["value"]) => setSettings((current) => current.map((setting) => setting.key === key ? { ...setting, value } : setting))
  return <>
    <AppHeader title="Business rules" subtitle="Every rule head office can change, grouped by topic." />
    <PageBody>
      <BusinessRules settings={settings} onSave={saveSetting} />
      <SectionCard title="Royal Club loyalty tiers" flush><div className="overflow-x-auto"><Table>
        <TableHeader><TableRow><TableHead>Tier</TableHead><TableHead>Requires</TableHead><TableHead>Discount</TableHead><TableHead>Benefits</TableHead><TableHead className="w-0 text-right" /></TableRow></TableHeader>
        <TableBody>{tiers.map((tier) => {
          const benefits = Array.isArray(tier.benefits) ? tier.benefits.map(String) : []
          return <TableRow key={tier.name}><TableCell><StatusBadge text={tier.name} /></TableCell><TableCell className="text-muted-foreground">{tier.min} points · {tier.months} months{tier.minReferrals ? ` · ${tier.minReferrals} referrals` : ""}{tier.minSocialPosts ? ` · ${tier.minSocialPosts} social posts` : ""}</TableCell><TableCell className="font-medium">{tier.discountPct ? `${tier.discountPct}%` : tier.discount}</TableCell><TableCell className="max-w-xs whitespace-normal text-muted-foreground">{benefits.join(", ") || "—"}</TableCell><TableCell className="w-0 text-right whitespace-nowrap"><MockTierEdit tier={tier} onSave={(updated) => setTiers((current) => current.map((item) => item.name === updated.name ? updated : item))} /></TableCell></TableRow>
        })}</TableBody>
      </Table></div></SectionCard>
    </PageBody>
  </>
}
