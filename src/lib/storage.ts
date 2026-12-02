import { useSyncExternalStore } from 'react'

/** A localStorage kulcsok előtaggal, mert a github.io domain közös több projekt között. */
const KEY_EXAMS = 'hitelkock-zh:exams:v1'
const KEY_STATS = 'hitelkock-zh:stats:v1'
const KEY_LOG = 'hitelkock-zh:practicelog:v1'
/** régi, napi bontású napló – már nem használjuk, csak töröljük */
const KEY_DAILY_LEGACY = 'hitelkock-zh:daily:v1'

export type ExamMode = 'old' | 'mixed' | 'new'

export const EXAM_MODE_LABEL: Record<ExamMode, string> = {
  old: 'Régi ZH',
  mixed: 'Régi + új',
  new: 'Új kérdések',
}

export interface ExamItem {
  qid: string
  category: string
  /** a választott opció eredeti indexe, vagy null ha kihagyta */
  chosen: number | null
  correct: boolean
  /** a megjelenített opció-sorrend (eredeti indexek) */
  order: number[]
}

export interface ExamResult {
  id: string
  date: string
  mode: ExamMode
  total: number
  correct: number
  durationSec: number
  items: ExamItem[]
}

/** kérdésenkénti statisztika */
export interface QStat {
  /** gyakorlásban hányszor válaszolt */
  pSeen: number
  /** gyakorlásban hányszor jól */
  pCorrect: number
  /** a legutóbbi válasz (gyakorlás vagy vizsga) helyes volt-e */
  last: boolean
}

export type StatMap = Record<string, QStat>

/** gyakorlási válaszok időrendben: [időbélyeg ms, 1 = helyes / 0 = hibás] */
export type PracticeLog = [number, 0 | 1][]

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* tele a tárhely vagy privát mód – csendben kihagyjuk */
  }
}

// --- egyszerű reaktív tároló, hogy minden fül azonnal frissüljön ---

/** sérült / régi formátumú adat esetén üres értékre esünk vissza */
function readArray<T>(key: string): T[] {
  const v = read<unknown>(key, [])
  return Array.isArray(v) ? (v as T[]) : []
}
function readObject<T extends object>(key: string): T {
  const v = read<unknown>(key, {})
  return v && typeof v === 'object' && !Array.isArray(v) ? (v as T) : ({} as T)
}

let exams: ExamResult[] = readArray<ExamResult>(KEY_EXAMS)
let stats: StatMap = readObject<StatMap>(KEY_STATS)
let log: PracticeLog = readArray<PracticeLog[number]>(KEY_LOG)
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((l) => l())
}

function subscribe(l: () => void) {
  listeners.add(l)
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY_EXAMS) exams = readArray<ExamResult>(KEY_EXAMS)
    if (e.key === KEY_STATS) stats = readObject<StatMap>(KEY_STATS)
    if (e.key === KEY_LOG) log = readArray<PracticeLog[number]>(KEY_LOG)
    l()
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(l)
    window.removeEventListener('storage', onStorage)
  }
}

export function useExams(): ExamResult[] {
  return useSyncExternalStore(subscribe, () => exams)
}

export function useStats(): StatMap {
  return useSyncExternalStore(subscribe, () => stats)
}

export function usePracticeLog(): PracticeLog {
  return useSyncExternalStore(subscribe, () => log)
}

export function saveExam(result: ExamResult) {
  exams = [...exams, result]
  const s = { ...stats }
  for (const it of result.items) {
    const prev = s[it.qid] ?? { pSeen: 0, pCorrect: 0, last: false }
    s[it.qid] = { ...prev, last: it.correct }
  }
  stats = s
  write(KEY_EXAMS, exams)
  write(KEY_STATS, stats)
  emit()
}

export function recordPractice(qid: string, correct: boolean) {
  const prev = stats[qid] ?? { pSeen: 0, pCorrect: 0, last: false }
  stats = {
    ...stats,
    [qid]: { pSeen: prev.pSeen + 1, pCorrect: prev.pCorrect + (correct ? 1 : 0), last: correct },
  }
  log = [...log, [Date.now(), correct ? 1 : 0]]
  write(KEY_STATS, stats)
  write(KEY_LOG, log)
  emit()
}

// --- törlés ---

export function deleteExam(id: string) {
  exams = exams.filter((e) => e.id !== id)
  write(KEY_EXAMS, exams)
  emit()
}

export function clearExams() {
  exams = []
  localStorage.removeItem(KEY_EXAMS)
  emit()
}

/** gyakorlási statisztika és napló törlése (a „legutóbb elrontott” jelölések is törlődnek) */
export function clearPractice() {
  stats = {}
  log = []
  localStorage.removeItem(KEY_STATS)
  localStorage.removeItem(KEY_LOG)
  localStorage.removeItem(KEY_DAILY_LEGACY)
  emit()
}

export function clearAll() {
  clearExams()
  clearPractice()
}

try {
  localStorage.removeItem(KEY_DAILY_LEGACY)
} catch {
  /* nincs localStorage */
}
