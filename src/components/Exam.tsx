import { useEffect, useMemo, useRef, useState } from 'react'
import { ALL_QUESTIONS, QUESTION_BY_ID } from '../data/questions'
import type { Question } from '../data/types'
import { EXAM_MODE_LABEL, saveExam, type ExamMode, type ExamResult } from '../lib/storage'
import { formatDuration, shuffle, shuffledIndexes } from '../lib/util'
import { ExamReview } from './ExamReview'
import { ChoiceList, SectionLabel, Segmented } from './Controls'
import { Icon } from './Icon'
import { QuestionView } from './QuestionView'

const OLD = ALL_QUESTIONS.filter((q) => q.source === 'old')
const NEW = ALL_QUESTIONS.filter((q) => q.source === 'new')

function poolSize(mode: ExamMode) {
  return mode === 'old' ? OLD.length : mode === 'new' ? NEW.length : OLD.length + NEW.length
}

/** Vegyes módban kb. fele-fele arányban húzunk régi és új kérdést (ha van elég). */
function pickQuestions(mode: ExamMode, count: number): Question[] {
  if (mode === 'old') return shuffle(OLD).slice(0, count)
  if (mode === 'new') return shuffle(NEW).slice(0, count)
  const halfOld = Math.min(OLD.length, Math.ceil(count / 2))
  const fromNew = Math.min(NEW.length, count - halfOld)
  const fromOld = Math.min(OLD.length, count - fromNew)
  return shuffle([...shuffle(OLD).slice(0, fromOld), ...shuffle(NEW).slice(0, fromNew)])
}

interface Running {
  mode: ExamMode
  qids: string[]
  orders: number[][]
  answers: (number | null)[]
  idx: number
  startedAt: number
}

const COUNT_OPTIONS = [10, 20, 30]

export function Exam({ onShowResults }: { onShowResults: () => void }) {
  const [mode, setMode] = useState<ExamMode>('mixed')
  const [count, setCount] = useState<number>(20)
  const [run, setRun] = useState<Running | null>(null)
  const [finished, setFinished] = useState<ExamResult | null>(null)
  const [confirming, setConfirming] = useState(false)
  const [now, setNow] = useState(Date.now())
  const topRef = useRef<HTMLDivElement>(null)

  const max = poolSize(mode)
  const effectiveCount = count === 0 ? max : Math.min(count, max)

  // óra
  useEffect(() => {
    if (!run) return
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [run])

  // ne lehessen véletlenül bezárni a vizsgát
  useEffect(() => {
    if (!run) return
    const h = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', h)
    return () => window.removeEventListener('beforeunload', h)
  }, [run])

  const unanswered = useMemo(() => (run ? run.answers.filter((a) => a === null).length : 0), [run])

  function start() {
    const qs = pickQuestions(mode, effectiveCount)
    if (qs.length === 0) return
    setFinished(null)
    setConfirming(false)
    setRun({
      mode,
      qids: qs.map((q) => q.id),
      orders: qs.map((q) => shuffledIndexes(q.options.length)),
      answers: qs.map(() => null),
      idx: 0,
      startedAt: Date.now(),
    })
    setNow(Date.now())
  }

  function goTo(i: number) {
    if (!run) return
    setRun({ ...run, idx: i })
    setConfirming(false)
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function answer(orig: number) {
    if (!run) return
    const answers = run.answers.slice()
    answers[run.idx] = answers[run.idx] === orig ? null : orig
    setRun({ ...run, answers })
  }

  function submit() {
    if (!run) return
    const items = run.qids.map((qid, i) => {
      const q = QUESTION_BY_ID.get(qid)!
      const chosen = run.answers[i]
      return { qid, category: q.category, chosen, correct: chosen === q.correct, order: run.orders[i] }
    })
    const result: ExamResult = {
      id: `${Date.now()}`,
      date: new Date().toISOString(),
      mode: run.mode,
      total: items.length,
      correct: items.filter((i) => i.correct).length,
      durationSec: Math.round((Date.now() - run.startedAt) / 1000),
      items,
    }
    saveExam(result)
    setFinished(result)
    setRun(null)
    setConfirming(false)
    window.scrollTo({ top: 0 })
  }

  // --- eredmény ---
  if (finished) {
    return (
      <section className="panel">
        <header className="page-head">
          <p className="eyebrow">Próbavizsga</p>
          <h1>Eredmény</h1>
        </header>
        <ExamReview
          result={finished}
          actions={
            <>
              <button type="button" className="btn btn-primary" onClick={() => setFinished(null)}>
                Új próbavizsga
              </button>
              <button type="button" className="btn" onClick={onShowResults}>
                Fejlődésem <Icon name="arrowRight" />
              </button>
            </>
          }
        />
      </section>
    )
  }

  // --- beállítás ---
  if (!run) {
    return (
      <section className="panel">
        <header className="page-head">
          <p className="eyebrow">Próbavizsga</p>
          <h1>Mérd fel magad</h1>
          <p className="lead">
            Nincs azonnali visszajelzés: a beadás után látod az eredményt és a magyarázatokat. Minden eredmény mentődik.
          </p>
        </header>

        <SectionLabel>Kérdések forrása</SectionLabel>
        <ChoiceList
          label="Kérdések forrása"
          value={mode}
          onChange={setMode}
          choices={(['old', 'mixed', 'new'] as const).map((m) => ({
            value: m,
            label: m === 'old' ? 'Csak a régi ZH' : m === 'mixed' ? 'Régi és új, keverve' : 'Csak új kérdések',
            meta: `${poolSize(m)} db`,
            disabled: poolSize(m) === 0,
          }))}
        />

        <SectionLabel>Kérdések száma</SectionLabel>
        <Segmented
          label="Kérdések száma"
          value={count}
          onChange={setCount}
          choices={[...COUNT_OPTIONS, 0].map((n) => ({ value: n, label: n === 0 ? 'Összes' : String(n) }))}
        />
        {count !== 0 && count > max && <p className="hint">Ebben a módban csak {max} kérdés van, ennyit kapsz.</p>}

        <div className="sticky-actions">
          <button type="button" className="btn btn-primary btn-block" onClick={start} disabled={max === 0}>
            Vizsga indítása <span className="num">· {effectiveCount} kérdés</span>
            <Icon name="arrowRight" />
          </button>
        </div>
      </section>
    )
  }

  // --- futó vizsga ---
  const q = QUESTION_BY_ID.get(run.qids[run.idx])!
  const elapsed = Math.round((now - run.startedAt) / 1000)
  const isLast = run.idx === run.qids.length - 1

  return (
    <section className="panel" ref={topRef}>
      <div className="run-header">
        <span className="run-mode">{EXAM_MODE_LABEL[run.mode]}</span>
        <div className="run-stats num">
          <span>
            {run.idx + 1} / {run.qids.length}
          </span>
          <span className="run-score run-clock">
            <Icon name="clock" size={14} /> {formatDuration(elapsed)}
          </span>
        </div>
      </div>
      <div className="progress" aria-hidden>
        <div style={{ width: `${((run.qids.length - unanswered) / run.qids.length) * 100}%` }} />
      </div>

      <QuestionView
        question={q}
        order={run.orders[run.idx]}
        selected={run.answers[run.idx]}
        revealed={false}
        onSelect={answer}
      />

      <div className="exam-nav">
        <button type="button" className="btn" onClick={() => goTo(run.idx - 1)} disabled={run.idx === 0}>
          <Icon name="arrowLeft" /> Előző
        </button>
        {isLast ? (
          <button type="button" className="btn btn-primary" onClick={() => setConfirming(true)}>
            Beadás <Icon name="check" />
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={() => goTo(run.idx + 1)}>
            Következő <Icon name="arrowRight" />
          </button>
        )}
      </div>

      <SectionLabel>Ugrás kérdésre</SectionLabel>
      <div className="qgrid">
        {run.qids.map((id, i) => (
          <button
            type="button"
            key={id}
            className={`qdot num ${run.answers[i] !== null ? 'qdot-done' : ''} ${i === run.idx ? 'qdot-cur' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`${i + 1}. kérdés${run.answers[i] !== null ? ', megválaszolva' : ''}`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {confirming ? (
        <div className="confirm" role="alertdialog">
          <p>
            {unanswered > 0
              ? `Még ${unanswered} kérdés megválaszolatlan. Biztosan beadod?`
              : 'Minden kérdésre válaszoltál. Beadod?'}
          </p>
          <div className="confirm-actions">
            <button type="button" className="btn" onClick={() => setConfirming(false)}>
              Mégse
            </button>
            <button type="button" className="btn btn-primary" onClick={submit}>
              Igen, beadom
            </button>
          </div>
        </div>
      ) : (
        <button type="button" className="btn btn-outline btn-block submit-btn" onClick={() => setConfirming(true)}>
          Vizsga beadása <span className="num">· {run.qids.length - unanswered}/{run.qids.length} kész</span>
        </button>
      )}
    </section>
  )
}
