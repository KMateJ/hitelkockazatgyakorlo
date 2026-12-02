import { useMemo, useState } from 'react'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { EXAM_MODE_LABEL, type ExamResult, type PracticeLog } from '../lib/storage'
import { pct } from '../lib/util'
import { Segmented } from './Controls'
import { Icon } from './Icon'

const DAY = 24 * 60 * 60 * 1000
const AXIS_TICK = { fill: 'var(--text-3)', fontSize: 11, fontFamily: 'var(--font-mono)' }

function fmtTick(t: number, span: number) {
  const d = new Date(t)
  if (span < 1.5 * DAY) return d.toLocaleTimeString('hu-HU', { hour: '2-digit', minute: '2-digit' })
  return d.toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' })
}

function fmtFull(t: number) {
  return new Date(t).toLocaleString('hu-HU', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}

/** idő-domain kis ráhagyással, hogy a pontok ne lógjanak a szélen */
function timeDomain(ts: number[]): [number, number] {
  const min = Math.min(...ts)
  const max = Math.max(...ts)
  const span = max - min
  const pad = span === 0 ? DAY / 2 : span * 0.05
  return [min - pad, max + pad]
}

function Delta({ value, unit = '%p' }: { value: number; unit?: string }) {
  const up = value >= 0
  return (
    <span className={`delta num ${up ? 'trend-up' : 'trend-down'}`}>
      <Icon name={up ? 'trendUp' : 'trendDown'} size={15} />
      {up ? '+' : '−'}
      {Math.abs(value)}
      {unit}
    </span>
  )
}

function SeriesKey({ items }: { items: { label: string; dashed?: boolean; color: string }[] }) {
  return (
    <ul className="series-key">
      {items.map((it) => (
        <li key={it.label}>
          <svg width="22" height="8" aria-hidden>
            <line
              x1="1"
              y1="4"
              x2="21"
              y2="4"
              stroke={it.color}
              strokeWidth="2"
              strokeDasharray={it.dashed ? '4 3' : undefined}
              strokeLinecap="round"
            />
          </svg>
          {it.label}
        </li>
      ))}
    </ul>
  )
}

// ------------------------------------------------------------------
// Próbavizsgák idősora
// ------------------------------------------------------------------

interface ExamPoint {
  t: number
  score: number
  ma: number
  n: number
  mode: string
  detail: string
}

function ExamTip({ active, payload }: { active?: boolean; payload?: { payload: ExamPoint }[] }) {
  if (!active || !payload?.length) return null
  const p = payload[0].payload
  return (
    <div className="chart-tip">
      <strong className="num">
        {p.n}. vizsga · {p.score}%
      </strong>
      <span className="num">Mozgóátlag: {p.ma}%</span>
      <span>
        {p.detail} · {p.mode}
      </span>
      <span className="num">{fmtFull(p.t)}</span>
    </div>
  )
}

export function ExamTimeline({ exams }: { exams: ExamResult[] }) {
  if (exams.length === 0) {
    return <p className="hint">Még nincs próbavizsgád. Írj egyet a Vizsga fülön, és itt látod majd a fejlődésed.</p>
  }

  const points: ExamPoint[] = exams.map((e, i) => {
    const window = exams.slice(Math.max(0, i - 2), i + 1)
    const ma = Math.round(window.reduce((a, x) => a + pct(x.correct, x.total), 0) / window.length)
    return {
      t: new Date(e.date).getTime(),
      score: pct(e.correct, e.total),
      ma,
      n: i + 1,
      mode: EXAM_MODE_LABEL[e.mode],
      detail: `${e.correct}/${e.total} helyes`,
    }
  })

  const first = points[0]
  const last = points[points.length - 1]
  const domain = timeDomain(points.map((p) => p.t))
  const span = domain[1] - domain[0]
  const days = Math.max(1, Math.round((last.t - first.t) / DAY))

  return (
    <>
      <dl className="metric-row">
        <div>
          <dt>Kezdet / most</dt>
          <dd className="num from-to">
            {first.score}% <Icon name="arrowRight" size={12} /> {last.score}%
          </dd>
        </div>
        <div>
          <dt>Változás</dt>
          <dd>{points.length > 1 ? <Delta value={last.score - first.score} /> : <span className="num">–</span>}</dd>
        </div>
        <div>
          <dt>Időtáv</dt>
          <dd className="num">{points.length > 1 ? `${days} nap` : '–'}</dd>
        </div>
      </dl>

      <SeriesKey
        items={[
          { label: 'Eredmény', color: 'var(--series-1)' },
          { label: '3-as mozgóátlag', color: 'var(--text-2)', dashed: true },
        ]}
      />
      <div className="chart" role="img" aria-label="Próbavizsga eredmények százalékban az idő függvényében">
        <ResponsiveContainer width="100%" height={230}>
          <LineChart data={points} margin={{ top: 8, right: 12, bottom: 0, left: -18 }}>
            <CartesianGrid stroke="var(--grid)" vertical={false} />
            <XAxis
              dataKey="t"
              type="number"
              scale="time"
              domain={domain}
              tickFormatter={(t: number) => fmtTick(t, span)}
              tickLine={false}
              axisLine={{ stroke: 'var(--grid)' }}
              tick={AXIS_TICK}
              minTickGap={28}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              tickFormatter={(v) => `${v}%`}
              tickLine={false}
              axisLine={false}
              tick={AXIS_TICK}
            />
            <Tooltip content={<ExamTip />} cursor={{ stroke: 'var(--text-3)', strokeDasharray: '3 3' }} />
            <Line
              type="monotone"
              dataKey="ma"
              stroke="var(--text-2)"
              strokeWidth={1.5}
              strokeDasharray="4 3"
              dot={false}
              activeDot={false}
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="score"
              stroke="var(--series-1)"
              strokeWidth={2}
              dot={{ r: 4, fill: 'var(--series-1)', stroke: 'var(--surface)', strokeWidth: 2 }}
              activeDot={{ r: 6, stroke: 'var(--surface)', strokeWidth: 2 }}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  )
}

// ------------------------------------------------------------------
// Gyakorlás pontossága időben, választható felbontással
// ------------------------------------------------------------------

/** csoportosítás percben */
type Bucket = 20 | 60 | 1440

const BUCKET_LABEL: Record<Bucket, string> = { 20: '20 perc', 60: '1 óra', 1440: '1 nap' }

interface BucketPoint {
  t: number
  start: number
  end: number
  acc: number
  cum: number
  a: number
  c: number
}

function bucketStart(t: number, bucket: Bucket): number {
  if (bucket === 1440) {
    const d = new Date(t)
    return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
  }
  const size = bucket * 60_000
  return Math.floor(t / size) * size
}

function hm(t: number) {
  return new Date(t).toLocaleTimeString('hu-HU', { hour: '2-digit', minute: '2-digit' })
}

function BucketTip({ active, payload, bucket }: { active?: boolean; payload?: { payload: BucketPoint }[]; bucket: Bucket }) {
  if (!active || !payload?.length) return null
  const p = payload[0].payload
  const day = new Date(p.start).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric', weekday: 'short' })
  return (
    <div className="chart-tip">
      <strong className="num">{p.acc}% ebben a sávban</strong>
      <span className="num">
        {p.c}/{p.a} helyes
      </span>
      <span className="num">Összesített eddig: {p.cum}%</span>
      <span className="num">{bucket === 1440 ? day : `${day} ${hm(p.start)}–${hm(p.end)}`}</span>
    </div>
  )
}

export function PracticeTimeline({ log }: { log: PracticeLog }) {
  const [bucket, setBucket] = useState<Bucket>(20)

  const points = useMemo<BucketPoint[]>(() => {
    const groups = new Map<number, { a: number; c: number }>()
    for (const [t, ok] of log) {
      const k = bucketStart(t, bucket)
      const g = groups.get(k) ?? { a: 0, c: 0 }
      g.a++
      g.c += ok
      groups.set(k, g)
    }
    let ca = 0
    let cc = 0
    return [...groups.entries()]
      .sort(([x], [y]) => x - y)
      .map(([start, g]) => {
        ca += g.a
        cc += g.c
        const end = bucket === 1440 ? start + DAY : start + bucket * 60_000
        return { start, end, t: start + (end - start) / 2, a: g.a, c: g.c, acc: pct(g.c, g.a), cum: pct(cc, ca) }
      })
  }, [log, bucket])

  const control = (
    <Segmented
      small
      label="Felbontás"
      value={bucket}
      onChange={setBucket}
      choices={([20, 60, 1440] as const).map((b) => ({ value: b, label: BUCKET_LABEL[b] }))}
    />
  )

  if (points.length === 0) {
    return <p className="hint">Még nem gyakoroltál. A pontosságod alakulása itt fog megjelenni.</p>
  }

  const first = points[0]
  const last = points[points.length - 1]
  const domain = timeDomain(points.map((p) => p.t))
  const total = log.length
  const dotR = points.length > 30 ? 2.5 : 4

  return (
    <>
      <dl className="metric-row">
        <div>
          <dt>Első / utolsó sáv</dt>
          <dd className="num from-to">
            {first.acc}% <Icon name="arrowRight" size={12} /> {last.acc}%
          </dd>
        </div>
        <div>
          <dt>Változás</dt>
          <dd>{points.length > 1 ? <Delta value={last.acc - first.acc} /> : <span className="num">–</span>}</dd>
        </div>
        <div>
          <dt>Összesen</dt>
          <dd className="num">
            {last.cum}% · {total}
          </dd>
        </div>
      </dl>
      {control}
      <SeriesKey
        items={[
          { label: `Pontosság ${BUCKET_LABEL[bucket]}-enként`, color: 'var(--series-1)' },
          { label: 'Összesített', color: 'var(--text-2)', dashed: true },
        ]}
      />
      <div className="chart" role="img" aria-label="Gyakorlás pontossága az idő függvényében">
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={points} margin={{ top: 8, right: 12, bottom: 0, left: -18 }}>
            <CartesianGrid stroke="var(--grid)" vertical={false} />
            <XAxis
              dataKey="t"
              type="number"
              scale="time"
              domain={domain}
              tickFormatter={(t: number) => fmtTick(t, bucket === 1440 ? Math.max(domain[1] - domain[0], 2 * DAY) : domain[1] - domain[0])}
              tickLine={false}
              axisLine={{ stroke: 'var(--grid)' }}
              tick={AXIS_TICK}
              minTickGap={28}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              tickFormatter={(v) => `${v}%`}
              tickLine={false}
              axisLine={false}
              tick={AXIS_TICK}
            />
            <Tooltip content={<BucketTip bucket={bucket} />} cursor={{ stroke: 'var(--text-3)', strokeDasharray: '3 3' }} />
            <Line
              type="monotone"
              dataKey="cum"
              stroke="var(--text-2)"
              strokeWidth={1.5}
              strokeDasharray="4 3"
              dot={false}
              activeDot={false}
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="acc"
              stroke="var(--series-1)"
              strokeWidth={2}
              dot={{ r: dotR, fill: 'var(--series-1)', stroke: 'var(--surface)', strokeWidth: 2 }}
              activeDot={{ r: 6, stroke: 'var(--surface)', strokeWidth: 2 }}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  )
}
