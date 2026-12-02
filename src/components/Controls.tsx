import type { ReactNode } from 'react'
import { Icon } from './Icon'

export interface Choice<T extends string | number> {
  value: T
  label: ReactNode
  meta?: ReactNode
  disabled?: boolean
}

/** Függőleges, egyválasztós lista (rádiógomb-sorok) – telefonon kényelmesebb, mint a chipek. */
export function ChoiceList<T extends string | number>({
  choices,
  value,
  onChange,
  label,
}: {
  choices: Choice<T>[]
  value: T
  onChange: (v: T) => void
  label: string
}) {
  return (
    <div className="choice-list" role="radiogroup" aria-label={label}>
      {choices.map((c) => {
        const on = c.value === value
        return (
          <button
            type="button"
            key={c.value}
            role="radio"
            aria-checked={on}
            disabled={c.disabled}
            className={`choice ${on ? 'choice-on' : ''}`}
            onClick={() => onChange(c.value)}
          >
            <span className="choice-mark" aria-hidden>
              {on && <Icon name="check" size={14} />}
            </span>
            <span className="choice-label">{c.label}</span>
            {c.meta !== undefined && <span className="choice-meta">{c.meta}</span>}
          </button>
        )
      })}
    </div>
  )
}

export function Segmented<T extends string | number>({
  choices,
  value,
  onChange,
  label,
  small,
}: {
  choices: Choice<T>[]
  value: T
  onChange: (v: T) => void
  label: string
  small?: boolean
}) {
  return (
    <div className={`segmented ${small ? 'segmented-sm' : ''}`} role="radiogroup" aria-label={label}>
      {choices.map((c) => (
        <button
          type="button"
          key={c.value}
          role="radio"
          aria-checked={c.value === value}
          disabled={c.disabled}
          className={c.value === value ? 'seg-on' : ''}
          onClick={() => onChange(c.value)}
        >
          {c.label}
        </button>
      ))}
    </div>
  )
}

export function Toggle({
  checked,
  onChange,
  children,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className={`toggle ${checked ? 'toggle-on' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className="toggle-track" aria-hidden>
        <span className="toggle-thumb" />
      </span>
      <span>{children}</span>
    </button>
  )
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <h3 className="label">{children}</h3>
}
