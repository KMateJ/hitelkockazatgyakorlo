import type { Tab } from '../App'
import { ALL_QUESTIONS, USED_CATEGORIES } from '../data/questions'
import { useExams } from '../lib/storage'
import { pct } from '../lib/util'
import { Icon, type IconName } from './Icon'

export function Home({ go }: { go: (t: Tab) => void }) {
  const exams = useExams()
  const oldCount = ALL_QUESTIONS.filter((q) => q.source === 'old').length
  const newCount = ALL_QUESTIONS.length - oldCount
  const last = exams.at(-1)

  const actions: { tab: Tab; icon: IconName; title: string; desc: string }[] = [
    {
      tab: 'practice',
      icon: 'practice',
      title: 'Gyakorlás',
      desc: 'Azonnali visszajelzés és magyarázat, akár egy kategórián belül.',
    },
    {
      tab: 'exam',
      icon: 'exam',
      title: 'Próbavizsga',
      desc: 'Régi, új vagy vegyes kérdéssor, értékelés csak a végén.',
    },
    {
      tab: 'results',
      icon: 'results',
      title: 'Eredmények',
      desc: last
        ? `Legutóbbi próbavizsga: ${pct(last.correct, last.total)}%. Összesen ${exams.length} vizsga.`
        : 'Fejlődés grafikonon, és hogy melyik témából kell még erősödnöd.',
    },
  ]

  return (
    <section className="panel">
      <header className="page-head home-head">
        <p className="eyebrow">Hitelezési kockázatok makro és mikro szinten</p>
        <h1 className="display">
          Készülj fel <em>a ZH-ra.</em>
        </h1>
      </header>

      <dl className="stat-strip">
        <div>
          <dt>Kérdés</dt>
          <dd className="num">{ALL_QUESTIONS.length}</dd>
        </div>
        <div>
          <dt>Régi ZH</dt>
          <dd className="num">{oldCount}</dd>
        </div>
        <div>
          <dt>Új</dt>
          <dd className="num">{newCount}</dd>
        </div>
        <div>
          <dt>Téma</dt>
          <dd className="num">{USED_CATEGORIES.length}</dd>
        </div>
      </dl>

      <nav className="action-list" aria-label="Módok">
        {actions.map((a, i) => (
          <button type="button" key={a.tab} className="action-row" onClick={() => go(a.tab)}>
            <span className="action-index num">{String(i + 1).padStart(2, '0')}</span>
            <span className="action-icon">
              <Icon name={a.icon} size={22} />
            </span>
            <span className="action-text">
              <strong>{a.title}</strong>
              <span>{a.desc}</span>
            </span>
            <Icon name="arrowRight" className="action-arrow" />
          </button>
        ))}
      </nav>
    </section>
  )
}
