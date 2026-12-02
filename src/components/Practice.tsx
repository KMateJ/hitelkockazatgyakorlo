import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ALL_QUESTIONS, QUESTION_BY_ID, USED_CATEGORIES } from '../data/questions'
import type { Category, Question } from '../data/types'
import { recordPractice, useStats, type StatMap } from '../lib/storage'
import { feedbackPhrase } from '../lib/phrases'
import { LETTERS, pct, shuffle, shuffledIndexes } from '../lib/util'
import { ChoiceList, SectionLabel, Segmented, Toggle } from './Controls'
import { Icon } from './Icon'
import { Explanation, QuestionView } from './QuestionView'

type SourceFilter = 'all' | 'old' | 'new'

export interface PracticePreset {
  category: Category
  nonce: number
}

interface Filters {
  category: Category | 'all'
  source: SourceFilter
  onlyWrong: boolean
}

function filterQuestions(f: Filters, stats: StatMap): Question[] {
  return ALL_QUESTIONS.filter(
    (q) =>
      (f.category === 'all' || q.category === f.category) &&
      (f.source === 'all' || q.source === f.source) &&
      (!f.onlyWrong || (stats[q.id] && !stats[q.id].last)),
  )
}

interface Session {
  deck: string[]
  pos: number
  order: number[]
  selected: number | null
  answered: number
  correct: number
  streak: number
  phrase: string
  round: number
}

function newDeck(questions: Question[], avoidFirst?: string): string[] {
  const ids = shuffle(questions.map((q) => q.id))
  if (ids.length > 1 && ids[0] === avoidFirst) [ids[0], ids[1]] = [ids[1], ids[0]]
  return ids
}

export function Practice({ preset }: { preset: PracticePreset | null }) {
  const stats = useStats()
  const [filters, setFilters] = useState<Filters>({ category: 'all', source: 'all', onlyWrong: false })
  const [session, setSession] = useState<Session | null>(null)
  const topRef = useRef<HTMLDivElement>(null)
  const feedbackRef = useRef<HTMLDivElement>(null)

  const available = useMemo(() => filterQuestions(filters, stats), [filters, stats])

  const start = useCallback((f: Filters) => {
    const qs = filterQuestions(f, stats)
    if (qs.length === 0) return
    const deck = newDeck(qs)
    setSession({
      deck,
      pos: 0,
      order: shuffledIndexes(QUESTION_BY_ID.get(deck[0])!.options.length),
      selected: null,
      answered: 0,
      streak: 0,
      phrase: '',
      correct: 0,
      round: 1,
    })
  }, [stats])

  // „Gyakorold” gomb az Eredmények fülről
  useEffect(() => {
    if (!preset) return
    const f: Filters = { category: preset.category, source: 'all', onlyWrong: false }
    setFilters(f)
    start(f)
  }, [preset?.nonce])

  const current = session ? QUESTION_BY_ID.get(session.deck[session.pos]) : undefined
  const isRevealed = session?.selected != null

  // válasz után a visszajelzés görgessen be (telefonon különösen fontos)
  useEffect(() => {
    if (isRevealed) feedbackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [isRevealed])

  const choose = useCallback(
    (orig: number) => {
      if (!session || !current || session.selected !== null) return
      const ok = orig === current.correct
      recordPractice(current.id, ok)
      const streak = ok ? session.streak + 1 : 0
      setSession({
        ...session,
        streak,
        phrase: feedbackPhrase(ok, streak),
        selected: orig,
        answered: session.answered + 1,
        correct: session.correct + (ok ? 1 : 0),
      })
    },
    [session, current],
  )

  const next = useCallback(() => {
    if (!session) return
    let { deck, pos, round } = session
    pos += 1
    if (pos >= deck.length) {
      // új kör: újrakeverjük (a „csak hibások” szűrő itt is érvényes)
      const qs = filterQuestions(filters, stats)
      deck = newDeck(qs.length > 0 ? qs : deck.map((id) => QUESTION_BY_ID.get(id)!), deck[deck.length - 1])
      pos = 0
      round += 1
    }
    setSession({
      ...session,
      deck,
      pos,
      round,
      selected: null,
      order: shuffledIndexes(QUESTION_BY_ID.get(deck[pos])!.options.length),
    })
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [session, filters, stats])

  // billentyűzet: 1-4 / A-D válasz, Enter / szóköz / → következő
  useEffect(() => {
    if (!session || !current) return
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return
      if (session.selected === null) {
        const k = e.key.toUpperCase()
        let p = '1234'.indexOf(k)
        if (p < 0) p = LETTERS.indexOf(k)
        if (p >= 0 && p < session.order.length) choose(session.order[p])
      } else if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault()
        next()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [session, current, choose, next])

  if (!session || !current) {
    const wrongCount = filterQuestions({ ...filters, onlyWrong: true }, stats).length
    return (
      <section className="panel">
        <header className="page-head">
          <p className="eyebrow">Gyakorlás</p>
          <h1>Pörgesd a kérdéseket</h1>
          <p className="lead">Minden válasz után azonnal látod, jó volt-e, és miért.</p>
        </header>

        <SectionLabel>Kategória</SectionLabel>
        <ChoiceList
          label="Kategória"
          value={filters.category}
          onChange={(category) => setFilters({ ...filters, category })}
          choices={[
            { value: 'all' as const, label: 'Összes kategória', meta: ALL_QUESTIONS.length },
            ...USED_CATEGORIES.map((c) => ({
              value: c,
              label: c,
              meta: ALL_QUESTIONS.filter((q) => q.category === c).length,
            })),
          ]}
        />

        <SectionLabel>Kérdések forrása</SectionLabel>
        <Segmented
          label="Kérdések forrása"
          value={filters.source}
          onChange={(source) => setFilters({ ...filters, source })}
          choices={[
            { value: 'all', label: 'Mind' },
            { value: 'old', label: 'Régi ZH' },
            { value: 'new', label: 'Új' },
          ]}
        />

        <div className="toggle-row">
          <Toggle checked={filters.onlyWrong} onChange={(onlyWrong) => setFilters({ ...filters, onlyWrong })}>
            Csak a legutóbb elrontott kérdések <span className="num">({wrongCount})</span>
          </Toggle>
        </div>

        <div className="sticky-actions">
          <button
            type="button"
            className="btn btn-primary btn-block"
            disabled={available.length === 0}
            onClick={() => start(filters)}
          >
            {available.length === 0 ? (
              'Nincs ilyen kérdés'
            ) : (
              <>
                Indítás <span className="num">· {available.length} kérdés</span>
                <Icon name="arrowRight" />
              </>
            )}
          </button>
        </div>
      </section>
    )
  }

  const revealed = session.selected !== null
  const ok = session.selected === current.correct

  return (
    <section className="panel" ref={topRef}>
      <div className="run-header">
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSession(null)}>
          <Icon name="arrowLeft" /> Beállítások
        </button>
        <div className="run-stats num">
          <span>
            {session.round > 1 && `${session.round}. kör · `}
            {session.pos + 1} / {session.deck.length}
          </span>
          <span className="run-score">
            {session.correct}/{session.answered} helyes
            {session.answered > 0 && ` · ${pct(session.correct, session.answered)}%`}
          </span>
        </div>
      </div>
      <div className="progress" aria-hidden>
        <div style={{ width: `${((session.pos + (revealed ? 1 : 0)) / session.deck.length) * 100}%` }} />
      </div>

      <QuestionView
        question={current}
        order={session.order}
        selected={session.selected}
        revealed={revealed}
        onSelect={choose}
      />

      {revealed && (
        <div ref={feedbackRef} className={`feedback ${ok ? 'feedback-ok' : 'feedback-bad'}`} role="status">
          <p className="feedback-title">
            <Icon name={ok ? 'check' : 'x'} size={20} />
            {session.phrase}
          </p>
          <Explanation question={current} order={session.order} />
        </div>
      )}

      {revealed && (
        <div className="sticky-actions">
          <button type="button" className="btn btn-primary btn-block" onClick={next} autoFocus>
            Következő kérdés <Icon name="arrowRight" />
          </button>
        </div>
      )}
    </section>
  )
}
