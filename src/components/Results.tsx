import { lazy, Suspense, useMemo, useState } from 'react'
import { QUESTION_BY_ID, USED_CATEGORIES } from '../data/questions'
import type { Category } from '../data/types'
import {
  clearAll,
  clearExams,
  clearPractice,
  deleteExam,
  EXAM_MODE_LABEL,
  useExams,
  usePracticeLog,
  useStats,
  type ExamResult,
} from '../lib/storage'
import { formatDate, formatDuration, pct } from '../lib/util'
import { ConfirmDialog, type ConfirmRequest } from './ConfirmDialog'
import { Segmented } from './Controls'
import { ExamReview } from './ExamReview'
import { Icon } from './Icon'

// a grafikonkönyvtár (recharts) külön töltődik be, így gyorsabb az első megnyitás
const ExamTimeline = lazy(() => import('./Charts').then((m) => ({ default: m.ExamTimeline })))
const PracticeTimeline = lazy(() => import('./Charts').then((m) => ({ default: m.PracticeTimeline })))
const chartFallback = <div className="chart-loading" aria-hidden />

type CatSource = 'exam' | 'practice'

interface CatRow {
  category: Category
  correct: number
  total: number
}

export function Results({ onPractice }: { onPractice: (c: Category) => void }) {
  const exams = useExams()
  const stats = useStats()
  const log = usePracticeLog()
  const [catSource, setCatSource] = useState<CatSource>('exam')
  const [open, setOpen] = useState<ExamResult | null>(null)
  const [confirm, setConfirm] = useState<ConfirmRequest | null>(null)

  const sorted = useMemo(() => [...exams].sort((a, b) => a.date.localeCompare(b.date)), [exams])


  const catRows: CatRow[] = useMemo(() => {
    const m = new Map<Category, CatRow>(USED_CATEGORIES.map((c) => [c, { category: c, correct: 0, total: 0 }]))
    if (catSource === 'exam') {
      for (const e of exams)
        for (const it of e.items) {
          const row = m.get(it.category as Category)
          if (!row) continue
          row.total++
          if (it.correct) row.correct++
        }
    } else {
      for (const [qid, s] of Object.entries(stats)) {
        const q = QUESTION_BY_ID.get(qid)
        const row = q && m.get(q.category)
        if (!row) continue
        row.total += s.pSeen
        row.correct += s.pCorrect
      }
    }
    return [...m.values()].sort((a, b) => {
      if (a.total === 0 && b.total === 0) return 0
      if (a.total === 0) return 1
      if (b.total === 0) return -1
      return a.correct / a.total - b.correct / b.total
    })
  }, [exams, stats, catSource])

  if (open) {
    return (
      <section className="panel">
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen(null)}>
          <Icon name="arrowLeft" /> Vissza az eredményekhez
        </button>
        <ExamReview result={open} />
      </section>
    )
  }

  const scores = sorted.map((e) => pct(e.correct, e.total))
  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0
  const practiceAnswers = Object.values(stats).reduce((a, s) => a + s.pSeen, 0)

  return (
    <section className="panel">
      <header className="page-head">
        <p className="eyebrow">Eredmények</p>
        <h1>Így fejlődsz</h1>
      </header>

      <dl className="stat-strip">
        <div>
          <dt>Vizsga</dt>
          <dd className="num">{exams.length}</dd>
        </div>
        <div>
          <dt>Átlag</dt>
          <dd className="num">{scores.length ? `${avg}%` : '–'}</dd>
        </div>
        <div>
          <dt>Legjobb</dt>
          <dd className="num">{scores.length ? `${Math.max(...scores)}%` : '–'}</dd>
        </div>
        <div>
          <dt>Gyakorlás</dt>
          <dd className="num">{practiceAnswers}</dd>
        </div>
      </dl>

      <div className="card">
        <div className="card-head">
          <h2>Próbavizsgák az időben</h2>
        </div>
        <Suspense fallback={chartFallback}>
          <ExamTimeline exams={sorted} />
        </Suspense>
      </div>

      <div className="card">
        <div className="card-head">
          <h2>Gyakorlás az időben</h2>
        </div>
        <Suspense fallback={chartFallback}>
          <PracticeTimeline log={log} />
        </Suspense>
      </div>

      <div className="card">
        <div className="card-head">
          <h2>Hol kell még erősödnöd?</h2>
        </div>
        <Segmented
          small
          label="Adatforrás"
          value={catSource}
          onChange={setCatSource}
          choices={[
            { value: 'exam', label: 'Próbavizsgák alapján' },
            { value: 'practice', label: 'Gyakorlás alapján' },
          ]}
        />
        <p className="hint">A leggyengébb téma van legfelül.</p>
        <ul className="catbars">
          {catRows.map((r) => {
            const p = pct(r.correct, r.total)
            const level = r.total === 0 ? 'none' : p < 60 ? 'weak' : p >= 80 ? 'strong' : 'mid'
            return (
              <li key={r.category}>
                <div className="catbar-head">
                  <span>{r.category}</span>
                  <span className="catbar-val num">{r.total === 0 ? 'nincs adat' : `${r.correct}/${r.total} · ${p}%`}</span>
                </div>
                <div className="catbar-track">
                  <div className="catbar-fill" style={{ width: `${r.total === 0 ? 0 : p}%` }} />
                </div>
                <div className="catbar-foot">
                  {level === 'weak' && (
                    <span className="status status-bad">
                      <Icon name="alert" size={14} /> Fejlesztendő
                    </span>
                  )}
                  {level === 'strong' && (
                    <span className="status status-ok">
                      <Icon name="check" size={14} /> Erős
                    </span>
                  )}
                  <button type="button" className="link-btn" onClick={() => onPractice(r.category)}>
                    Gyakorold <Icon name="arrowRight" size={14} />
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      {sorted.length > 0 && (
        <div className="card">
          <div className="card-head">
            <h2>Korábbi próbavizsgák</h2>
          </div>
          <ul className="history">
            {[...sorted].reverse().map((e) => (
              <li key={e.id} className="history-item">
                <button type="button" className="history-row" onClick={() => setOpen(e)}>
                  <span className="h-score num">{pct(e.correct, e.total)}%</span>
                  <span className="h-main">
                    <span>
                      {e.correct}/{e.total} · {EXAM_MODE_LABEL[e.mode]}
                    </span>
                    <span className="h-sub num">
                      {formatDate(e.date)} · {formatDuration(e.durationSec)}
                    </span>
                  </span>
                  <Icon name="chevronRight" />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`${formatDate(e.date)} próbavizsga törlése`}
                  onClick={() =>
                    setConfirm({
                      title: 'Törlöd ezt a próbavizsgát?',
                      body: (
                        <p>
                          {formatDate(e.date)} · {pct(e.correct, e.total)}% ({e.correct}/{e.total}) ·{' '}
                          {EXAM_MODE_LABEL[e.mode]}
                        </p>
                      ),
                      confirmLabel: 'Vizsga törlése',
                      onConfirm: () => deleteExam(e.id),
                    })
                  }
                >
                  <Icon name="trash" size={16} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="card">
        <div className="card-head">
          <h2>Adatok törlése</h2>
        </div>
        <div className="danger-list">
          <button
            type="button"
            className="danger-row"
            disabled={exams.length === 0}
            onClick={() =>
              setConfirm({
                title: 'Törlöd az összes próbavizsgát?',
                body: <p>{exams.length} próbavizsga eredménye és a hozzájuk tartozó grafikonpontok törlődnek. A gyakorlási adatok megmaradnak.</p>,
                confirmLabel: 'Vizsgák törlése',
                onConfirm: clearExams,
              })
            }
          >
            <span>
              <strong>Próbavizsgák</strong>
              <span className="num">{exams.length} db</span>
            </span>
            <Icon name="trash" size={16} />
          </button>
          <button
            type="button"
            className="danger-row"
            disabled={practiceAnswers === 0 && log.length === 0}
            onClick={() =>
              setConfirm({
                title: 'Törlöd a gyakorlási adatokat?',
                body: (
                  <p>
                    {log.length} gyakorló válasz, a kategóriánkénti gyakorlási statisztika és a „legutóbb elrontott”
                    jelölések törlődnek. A próbavizsgák megmaradnak.
                  </p>
                ),
                confirmLabel: 'Gyakorlás törlése',
                onConfirm: clearPractice,
              })
            }
          >
            <span>
              <strong>Gyakorlási adatok</strong>
              <span className="num">{log.length} válasz</span>
            </span>
            <Icon name="trash" size={16} />
          </button>
          <button
            type="button"
            className="danger-row danger-row-strong"
            disabled={exams.length === 0 && practiceAnswers === 0 && log.length === 0}
            onClick={() =>
              setConfirm({
                title: 'Mindent törölsz?',
                body: <p>Minden próbavizsga és minden gyakorlási adat törlődik, az app tiszta lappal indul.</p>,
                confirmLabel: 'Minden törlése',
                onConfirm: clearAll,
              })
            }
          >
            <span>
              <strong>Minden adat</strong>
              <span>Tiszta lap</span>
            </span>
            <Icon name="trash" size={16} />
          </button>
        </div>
      </div>

      <ConfirmDialog request={confirm} onClose={() => setConfirm(null)} />
    </section>
  )
}
