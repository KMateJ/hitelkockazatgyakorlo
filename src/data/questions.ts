import { OLD_QUESTIONS } from './oldQuestions'
import { CATEGORIES, type Category, type Question } from './types'

/**
 * Az összes `new*.ts` fájl exportált kérdéstömbjét automatikusan összegyűjti,
 * így új kérdésfájl hozzáadásához nem kell ezt a fájlt módosítani.
 */
const newModules = import.meta.glob<Record<string, unknown>>('./new*.ts', { eager: true })

const NEW_QUESTIONS: Question[] = Object.keys(newModules)
  .sort()
  .flatMap((path) => Object.values(newModules[path]))
  .filter((v): v is Question[] => Array.isArray(v))
  .flat()

export const ALL_QUESTIONS: Question[] = [...OLD_QUESTIONS, ...NEW_QUESTIONS]

export const QUESTION_BY_ID = new Map(ALL_QUESTIONS.map((q) => [q.id, q]))

/** Csak azok a kategóriák, amelyekben van legalább egy kérdés (tematika szerinti sorrendben). */
export const USED_CATEGORIES: Category[] = CATEGORIES.filter((c) =>
  ALL_QUESTIONS.some((q) => q.category === c),
)

if (import.meta.env.DEV) {
  const ids = new Set<string>()
  for (const q of ALL_QUESTIONS) {
    if (ids.has(q.id)) console.warn('Duplikált kérdés-azonosító:', q.id)
    ids.add(q.id)
    if (!CATEGORIES.includes(q.category)) console.warn('Ismeretlen kategória:', q.id, q.category)
    if (q.correct < 0 || q.correct >= q.options.length) console.warn('Hibás correct index:', q.id)
  }
}
