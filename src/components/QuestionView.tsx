import type { Question } from '../data/types'
import { LETTERS } from '../lib/util'
import { Icon } from './Icon'

interface Props {
  question: Question
  /** megjelenítési sorrend (eredeti indexek) */
  order: number[]
  /** kiválasztott opció eredeti indexe */
  selected: number | null
  /** ha true: színezzük a helyes / rossz választ */
  revealed: boolean
  onSelect?: (originalIndex: number) => void
}

export function QuestionView({ question, order, selected, revealed, onSelect }: Props) {
  return (
    <div className="question">
      <p className="q-meta">
        <span className={question.source === 'old' ? 'src-old' : 'src-new'}>
          {question.source === 'old' ? 'Régi ZH' : 'Új kérdés'}
        </span>
        <span className="q-meta-sep" aria-hidden />
        <span>{question.category}</span>
      </p>
      <h2 className="q-text">{question.question}</h2>
      <ul className="options" role="list">
        {order.map((orig, pos) => {
          const isSel = selected === orig
          const isCorrect = orig === question.correct
          let cls = 'option'
          if (revealed) {
            if (isCorrect) cls += ' option-correct'
            else if (isSel) cls += ' option-wrong'
            else cls += ' option-dim'
          } else if (isSel) cls += ' option-selected'
          return (
            <li key={orig}>
              <button
                type="button"
                className={cls}
                onClick={() => onSelect?.(orig)}
                disabled={revealed || !onSelect}
                aria-pressed={isSel}
              >
                <span className="opt-letter" aria-hidden>
                  {revealed && isCorrect ? (
                    <Icon name="check" size={16} />
                  ) : revealed && isSel ? (
                    <Icon name="x" size={16} />
                  ) : (
                    LETTERS[pos]
                  )}
                </span>
                <span className="opt-text">{question.options[orig]}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function Explanation({ question, order }: { question: Question; order: number[] }) {
  const letter = LETTERS[order.indexOf(question.correct)]
  return (
    <div className="explanation">
      <p className="expl-answer">
        <span className="expl-key">Helyes válasz · {letter}</span>
        {question.options[question.correct]}
      </p>
      <p className="expl-body">{question.explanation}</p>
      {question.note && (
        <p className="note">
          <Icon name="alert" size={16} />
          <span>{question.note}</span>
        </p>
      )}
    </div>
  )
}
