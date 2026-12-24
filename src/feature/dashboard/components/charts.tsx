// Port of the v2 dashboard's hand-rolled SVG charts (components/ui/charts.tsx),
// restyled onto this app's CSS variables.

type Series = { name: string; color: string; data: (number | null)[] }

export function LineChart({
  labels,
  series,
  h = 210,
  yMin,
  yMax,
  unit = "",
}: {
  labels: string[]
  series: Series[]
  h?: number
  yMin?: number
  yMax?: number
  unit?: string
}) {
  const w = 560,
    pl = 40,
    pr = 14,
    pt = 14,
    pb = 28
  const all = series.flatMap((s) => s.data.filter((v): v is number => v != null))
  const lo = yMin ?? Math.min(...all) * 0.9
  const hi = yMax ?? Math.max(...all) * 1.06
  const X = (i: number) =>
    pl + (w - pl - pr) * (labels.length > 1 ? i / (labels.length - 1) : 0.5)
  const Y = (v: number) => pt + (h - pt - pb) * (1 - (v - lo) / (hi - lo || 1))
  const ticks = 4

  return (
    <div>
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="h-auto w-full min-w-[420px]"
          role="img"
        >
          {Array.from({ length: ticks + 1 }, (_, i) => {
            const v = lo + ((hi - lo) * i) / ticks
            const y = Y(v)
            return (
              <g key={i}>
                <line
                  x1={pl}
                  x2={w - pr}
                  y1={y}
                  y2={y}
                  stroke="var(--border)"
                />
                <text
                  x={pl - 7}
                  y={y + 4}
                  textAnchor="end"
                  fontSize={10}
                  fill="var(--muted-foreground)"
                  opacity={0.75}
                >
                  {v.toFixed(hi <= 10 ? 1 : 0)}
                </text>
              </g>
            )
          })}
          {series.map((s, si) => {
            const pts = s.data
              .map((v, i) => (v == null ? null : `${X(i)},${Y(v)}`))
              .filter(Boolean)
              .join(" ")
            return (
              <g key={si}>
                <polyline
                  points={pts}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={2.4}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {s.data.map((v, i) =>
                  v == null ? null : (
                    <circle
                      key={i}
                      cx={X(i)}
                      cy={Y(v)}
                      r={4}
                      fill="#fff"
                      stroke={s.color}
                      strokeWidth={2.2}
                    >
                      <title>{`${labels[i]}: ${v}${unit}`}</title>
                    </circle>
                  )
                )}
              </g>
            )
          })}
          {labels.map((l, i) => (
            <text
              key={i}
              x={X(i)}
              y={h - 8}
              textAnchor="middle"
              fontSize={10.5}
              fill="var(--muted-foreground)"
            >
              {l}
            </text>
          ))}
        </svg>
      </div>
      <ChartLegend series={series} />
    </div>
  )
}

export function BarChart({
  labels,
  series,
  h = 210,
  unit = "",
}: {
  labels: string[]
  series: Series[]
  h?: number
  unit?: string
}) {
  const w = 560,
    pl = 40,
    pr = 14,
    pt = 14,
    pb = 30
  const all = series.flatMap((s) => s.data.filter((v): v is number => v != null))
  const hi = Math.max(...all) * 1.12 || 1
  const bandW = (w - pl - pr) / labels.length
  const gap = 10
  const bw = (bandW - gap) / series.length
  const Y = (v: number) => pt + (h - pt - pb) * (1 - v / hi)

  return (
    <div>
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="h-auto w-full min-w-[420px]"
          role="img"
        >
          {Array.from({ length: 5 }, (_, i) => {
            const v = (hi * i) / 4
            const y = Y(v)
            return (
              <g key={i}>
                <line
                  x1={pl}
                  x2={w - pr}
                  y1={y}
                  y2={y}
                  stroke="var(--border)"
                />
                <text
                  x={pl - 7}
                  y={y + 4}
                  textAnchor="end"
                  fontSize={10}
                  fill="var(--muted-foreground)"
                  opacity={0.75}
                >
                  {Math.round(v)}
                </text>
              </g>
            )
          })}
          {labels.map((l, i) =>
            series.map((s, j) => {
              const v = s.data[i] ?? 0
              const x = pl + bandW * i + gap / 2 + bw * j
              const y = Y(v)
              return (
                <rect
                  key={`${i}-${j}`}
                  x={x}
                  y={y}
                  width={Math.max(bw - 2, 1)}
                  height={Math.max(h - pb - y, 1)}
                  rx={3}
                  fill={s.color}
                >
                  <title>{`${s.name} · ${l}: ${v}${unit}`}</title>
                </rect>
              )
            })
          )}
          {labels.map((l, i) => (
            <text
              key={i}
              x={pl + bandW * i + bandW / 2}
              y={h - 9}
              textAnchor="middle"
              fontSize={10.5}
              fill="var(--muted-foreground)"
            >
              {l}
            </text>
          ))}
        </svg>
      </div>
      <ChartLegend series={series} />
    </div>
  )
}

function ChartLegend({ series }: { series: Series[] }) {
  return (
    <div className="mt-1.5 flex flex-wrap items-center gap-3.5 text-xs text-muted-foreground">
      {series.map((s, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <i
            className="block h-2.5 w-2.5 rounded-[3px]"
            style={{ background: s.color }}
          />
          {s.name}
        </span>
      ))}
    </div>
  )
}
