import { useState, type ReactNode } from 'react'
import { QUESTION_BY_ID } from '../data/questions'
import { EXAM_MODE_LABEL, type ExamResult } from '../lib/storage'
import { examVerdict } from '../lib/phrases'
import { formatDate, formatDuration, pct } from '../lib/util'
import { SectionLabel, Toggle } from './Controls'
import { Icon } from './Icon'
import { Explanation, QuestionView } from './QuestionView'

export function ExamReview({ result, actions }: { result: ExamResult; actions?: ReactNode }) {
  const [onlyWrong, setOnlyWrong] = useState(false)
  const score = pct(result.correct, result.total)
  const verdict = examVerdict(score)

  const byCat = new Map<string, { c: number; t: number }>()
  for (const it of result.items) {
    const e = byCat.get(it.category) ?? { c: 0, t: 0 }
    e.t++
    if (it.correct) e.c++
    byCat.set(it.category, e)
  }
  const cats = [...byCat.entries()].sort((a, b) => a[1].c / a[1].t - b[1].c / b[1].t)

  const items = result.items
    .map((it, i) => ({ it, i }))
    .filter(({ it }) => !onlyWrong || !it.correct)

  return (
    <div className="review">
      <div className="score-hero">
        <p className="verdict">{verdict.title}</p>
        <p className="verdict-sub">{verdict.sub}</p>
        <div className="score-big">
          {score}
          <span>%</span>
        </div>
        <dl className="score-facts">
          <div>
            <dt>Helyes</dt>
            <dd className="num">
              {result.correct}/{result.total}
            </dd>
          </div>
          <div>
            <dt>Idő</dt>
            <dd className="num">{formatDuration(result.durationSec)}</dd>
          </div>
          <div>
            <dt>Mód</dt>
            <dd>{EXAM_MODE_LABEL[result.mode]}</dd>
          </div>
        </dl>
        <p className="score-date num">{formatDate(result.date)}</p>
      </div>

      {actions && <div className="review-actions">{actions}</div>}

      <SectionLabel>Kategóriák szerint</SectionLabel>
      <ul className="catbars">
        {cats.map(([cat, { c, t }]) => (
          <li key={cat}>
            <div className="catbar-head">
              <span>{cat}</span>
              <span className="catbar-val num">
                {c}/{t} · {pct(c, t)}%
              </span>
            </div>
            <div className="catbar-track">
              <div className="catbar-fill" style={{ width: `${pct(c, t)}%` }} />
            </div>
          </li>
        ))}
      </ul>

      <div className="review-head">
        <SectionLabel>Kérdések</SectionLabel>
        <Toggle checked={onlyWrong} onChange={setOnlyWrong}>
          Csak a hibák
        </Toggle>
      </div>
      {items.length === 0 && <p className="hint">Nincs hibás válasz – szép munka!</p>}
      {items.map(({ it, i }) => {
        const q = QUESTION_BY_ID.get(it.qid)
        if (!q) return null
        return (
          <article key={it.qid} className={`review-item ${it.correct ? 'ri-ok' : 'ri-bad'}`}>
            <p className="ri-status">
              <Icon name={it.correct ? 'check' : it.chosen === null ? 'minus' : 'x'} size={16} />
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              {it.correct ? 'Helyes' : it.chosen === null ? 'Kihagyva' : 'Hibás'}
            </p>
            <QuestionView question={q} order={it.order} selected={it.chosen} revealed />
            <Explanation question={q} order={it.order} />
          </article>
        )
      })}
    </div>
  )
}
