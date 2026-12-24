"use client"

import Link from "next/link"
import { toast } from "sonner"
import { useSearchParams } from "@/lib/use-search-params"
import { AppHeader } from "@/layout/AppHeader"
import {
  ACHIEVEMENT_ROWS,
  BRANCH_ROWS,
  CHART_COLORS,
  ENROLMENT_TREND,
  METRICS,
  PERIOD_OPTIONS,
  RENEWAL_TREND,
  parsePeriod,
  periodLabel,
  trendLabels,
} from "../data"
import { BarChart, LineChart } from "../components/charts"
import { Bar, Btn, BtnLink, DashCard, TABLE_CLS, TD_CLS, TH_CLS, Tile } from "../components/kit"

export default function Dashboard() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { period, date } = parsePeriod(
    searchParams.get("period"),
    searchParams.get("date")
  )
  const m = METRICS[period]
  const label = periodLabel(period, date)
  const dateISO = date.toISOString().slice(0, 10)
  const monthLabels = trendLabels(date)

  const applyPeriod = (nextPeriod: string, nextDate: string) => {
    setSearchParams((prev) => {
      prev.set("period", nextPeriod)
      prev.set("date", nextDate)
      return prev
    })
  }

  return (
    <>
      <AppHeader
        title="Head office overview"
        sub={`${label} · All branches · figures update as teachers and CS record their work`}
        actions={
          <>
            <div className="flex items-center gap-1.5">
              <select
                aria-label="Period"
                value={period}
                onChange={(e) => applyPeriod(e.target.value, dateISO)}
                className="h-8 rounded-md border border-input bg-background px-2 text-sm"
              >
                {PERIOD_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <input
                aria-label="Date in the period"
                type="date"
                value={dateISO}
                onChange={(e) => e.target.value && applyPeriod(period, e.target.value)}
                className="h-8 rounded-md border border-input bg-background px-2 text-sm"
              />
            </div>
            <Btn onClick={() => toast.info("Export is not wired up yet")} sm>
              Export
            </Btn>
          </>
        }
      />

      <div
        key={`${period}:${dateISO}`}
        className="hidden"
      >
        <div className="m-0">
          <label className="mb-1.5 block text-[12.5px] font-semibold">
            Period
          </label>
          <select
            name="period"
            defaultValue={period}
            className="w-full rounded-lg border border-input bg-white px-3 py-2 text-sm"
          >
            {PERIOD_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div className="m-0">
          <label className="mb-1.5 block text-[12.5px] font-semibold">
            Date in the period
          </label>
          <input
            name="date"
            type="date"
            defaultValue={dateISO}
            className="w-full rounded-lg border border-input bg-white px-3 py-2 text-sm"
          />
        </div>
        <Btn type="submit">Apply</Btn>
        <span className="text-[12.5px] text-muted-foreground">
          New inquiries, renewal rate, attendance and revenue follow the
          period; the rest are as of today.
        </span>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-6 py-6">
      <div className="mb-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        <Tile
          label="Active students"
          value={m.activeStudents}
          foot={`${m.totalStudents} on register`}
          kind="calm"
          href="/students"
        />
        <Tile
          label={`New inquiries · ${label}`}
          value={m.newInquiries}
          foot={`${m.inquiriesConverted} converted`}
          kind="calm"
          href="/inquiries"
        />
        <Tile
          label="Renewal rate"
          value={m.renewalRate === null ? "—" : `${m.renewalRate}%`}
          foot={`${m.renewalsExtend} of ${m.renewalsNet} extended · ${label}`}
          kind={m.renewalRate !== null && m.renewalRate >= 80 ? "calm" : "urgent"}
          href="/renewal"
        />
        <Tile
          label="Class utilisation"
          value={m.classUtil === null ? "—" : `${m.classUtil}%`}
          foot={`${m.classCount} classes · ${m.classCapacity} seats each`}
          kind={m.classUtil !== null && m.classUtil >= 70 ? "calm" : "urgent"}
          href="/classes"
        />
      </div>

      <div className="mb-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        <Tile
          label="Attendance rate"
          value={m.attendanceRate === null ? "—" : `${m.attendanceRate}%`}
          foot={
            m.attendanceRecords
              ? `${m.attendanceRecords} class records · ${label}`
              : `No classes recorded · ${label}`
          }
          href="/attendance"
        />
        <Tile
          label="DA completion"
          value={m.daComplete === null ? "—" : `${m.daComplete}%`}
          foot="Students past session 9 with a result"
          href="/da"
        />
        <Tile
          label="Progress reports"
          value={m.progressReports}
          foot={`${m.progressReportsShared} shared with parents`}
          href="/reports"
        />
        <Tile
          label={`Revenue · ${label}`}
          value={`MMK ${m.revenue.toLocaleString()}`}
          foot={`${m.verifiedPayments} verified payment${m.verifiedPayments === 1 ? "" : "s"}`}
          href="/fees"
        />
      </div>

      <div className="mb-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        <Tile
          label="Reserved seats"
          value={m.reservedSeats}
          foot="Seats reserved, not yet started"
          href="/waitlist"
        />
        <Tile
          label="Waiting for a class"
          value={m.waitingForClass}
          foot="No class near this child's age yet"
          href="/waitlist"
        />
      </div>

      <DashCard
        title="2026 Target & achievement"
        hint="Achieved % = Active ÷ Target · Gap = Target − Active − Waiting list (paid, reserved seats not started) · Retention = this month's renewals extended ÷ net"
        flush
        action={
          <Btn onClick={() => toast.info("Export is not wired up yet")} sm>
            Export
          </Btn>
        }
      >
        <div className="overflow-x-auto">
          <table className={TABLE_CLS}>
            <thead>
              <tr>
                <th className={TH_CLS}>Branch</th>
                <th className={TH_CLS}>Target</th>
                <th className={TH_CLS}>Current active</th>
                <th className={TH_CLS} title="Paid and reserved, not started yet">
                  Waiting list (reserved)
                </th>
                <th className={TH_CLS}>Achieved %</th>
                <th className={TH_CLS}>Gap</th>
                <th className={TH_CLS}>Retention %</th>
              </tr>
            </thead>
            <tbody>
              {ACHIEVEMENT_ROWS.map((r) => (
                <tr key={r.label} className={r.label === "Total" ? "font-semibold" : undefined}>
                  <td className={TD_CLS}>
                    {r.label === "Total" ? (
                      r.label
                    ) : (
                      <Link href="/students" className="font-semibold">
                        {r.label}
                      </Link>
                    )}
                  </td>
                  <td className={TD_CLS}>{r.target || "—"}</td>
                  <td className={TD_CLS}>{r.active}</td>
                  <td className={TD_CLS}>{r.waiting}</td>
                  <td className={TD_CLS}>
                    {r.achieved == null ? "—" : `${r.achieved}%`}
                  </td>
                  <td className={TD_CLS}>{r.target ? r.gap : "—"}</td>
                  <td className={TD_CLS}>
                    {r.retention === "—" ? (
                      <span className="text-muted-foreground">no renewals due</span>
                    ) : (
                      r.retention
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashCard>

      <div className="my-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-2">
        <DashCard
          title="Enrollment against target"
          hint="Last six months · credited by class start"
          action={<BtnLink href="/sales">Sales</BtnLink>}
        >
          <BarChart
            labels={monthLabels}
            series={[
              { name: "Target", color: CHART_COLORS.slate, data: ENROLMENT_TREND.target },
              { name: "Actual", color: CHART_COLORS.coral, data: ENROLMENT_TREND.actual },
            ]}
          />
        </DashCard>
        <DashCard
          title="Renewal rate trend"
          hint="Extend ÷ net, by the month packages end"
          action={<BtnLink href="/renewal">Renewal</BtnLink>}
        >
          <LineChart
            labels={monthLabels}
            series={[
              { name: "Renewal rate %", color: CHART_COLORS.orange, data: RENEWAL_TREND },
            ]}
            yMin={0}
            yMax={100}
            unit="%"
          />
        </DashCard>
      </div>

      <DashCard
        title="Branch performance"
        flush
        action={<BtnLink href="/reports-hub">Open reports</BtnLink>}
      >
        <div className="overflow-x-auto">
          <table className={TABLE_CLS}>
            <thead>
              <tr>
                <th className={TH_CLS}>Branch</th>
                <th className={TH_CLS}>Students</th>
                <th className={TH_CLS}>Active enrollments</th>
                <th className={TH_CLS}>Classes</th>
                <th className={TH_CLS}>Utilisation</th>
                <th className={TH_CLS}>Attendance</th>
                <th className={TH_CLS}>Sales</th>
              </tr>
            </thead>
            <tbody>
              {BRANCH_ROWS.map((r) => (
                <tr key={r.branch}>
                  <td className={`${TD_CLS} font-semibold`}>{r.branch}</td>
                  <td className={TD_CLS}>{r.students}</td>
                  <td className={TD_CLS}>{r.activeEnr}</td>
                  <td className={TD_CLS}>{r.classes}</td>
                  <td className={TD_CLS}>
                    {r.util === null ? (
                      "—"
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="w-[60px]">
                          <Bar
                            pct={r.util}
                            tone={r.util >= 70 ? "green" : r.util >= 50 ? "coral" : "amber"}
                          />
                        </div>
                        {r.util}%
                      </div>
                    )}
                  </td>
                  <td className={TD_CLS}>{r.att === null ? "—" : `${r.att}%`}</td>
                  <td className={TD_CLS}>
                    <div className="flex items-center gap-2">
                      <div className="w-[60px]">
                        <Bar
                          pct={Math.min((r.salesActual / r.salesTarget) * 100, 100)}
                          tone={r.salesActual / r.salesTarget >= 0.8 ? "green" : "amber"}
                        />
                      </div>
                      {r.salesActual}/{r.salesTarget}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashCard>
      </div>
    </>
  )
}
