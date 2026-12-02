import { useState } from 'react'
import { Exam } from './components/Exam'
import { Home } from './components/Home'
import { Icon, type IconName } from './components/Icon'
import { Practice, type PracticePreset } from './components/Practice'
import { Results } from './components/Results'
import type { Category } from './data/types'

export type Tab = 'home' | 'practice' | 'exam' | 'results'

const TABS: { id: Tab; label: string; icon: IconName }[] = [
  { id: 'home', label: 'Kezdőlap', icon: 'home' },
  { id: 'practice', label: 'Gyakorlás', icon: 'practice' },
  { id: 'exam', label: 'Vizsga', icon: 'exam' },
  { id: 'results', label: 'Eredmények', icon: 'results' },
]

export default function App() {
  const [tab, setTab] = useState<Tab>('home')
  const [preset, setPreset] = useState<PracticePreset | null>(null)

  const go = (t: Tab) => {
    setTab(t)
    window.scrollTo({ top: 0 })
  }

  const practiceCategory = (category: Category) => {
    setPreset({ category, nonce: Date.now() })
    go('practice')
  }

  return (
    <div className="app">
      <header className="topbar">
        <button type="button" className="brand" onClick={() => go('home')}>
          <span className="brand-mark" aria-hidden>
            <svg viewBox="0 0 24 24" width="22" height="22">
              <rect x="1" y="1" width="22" height="22" rx="5" fill="var(--accent)" />
              <path d="M6 16l4-4.5 3 2.5 5-6" fill="none" stroke="var(--accent-ink)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="brand-name">Hitelkockázat</span>
          <span className="brand-sub">ZH-gyakorló</span>
        </button>
        <nav className="tabs-top" aria-label="Fő navigáció">
          {TABS.map((t) => (
            <button
              type="button"
              key={t.id}
              className={tab === t.id ? 'active' : ''}
              aria-current={tab === t.id ? 'page' : undefined}
              onClick={() => go(t.id)}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      {/* A paneleket nem szereljük le fülváltáskor, így egy félbehagyott vizsga/gyakorlás megmarad. */}
      <main className="content">
        <div hidden={tab !== 'home'}>
          <Home go={go} />
        </div>
        <div hidden={tab !== 'practice'}>
          <Practice preset={preset} />
        </div>
        <div hidden={tab !== 'exam'}>
          <Exam onShowResults={() => go('results')} />
        </div>
        <div hidden={tab !== 'results'}>
          <Results onPractice={practiceCategory} />
        </div>
      </main>

      <nav className="tabs-bottom" aria-label="Fő navigáció">
        {TABS.map((t) => (
          <button
            type="button"
            key={t.id}
            className={tab === t.id ? 'active' : ''}
            aria-current={tab === t.id ? 'page' : undefined}
            onClick={() => go(t.id)}
          >
            <Icon name={t.icon} size={22} />
            <span>{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
