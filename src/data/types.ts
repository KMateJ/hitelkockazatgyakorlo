export type Source = 'old' | 'new'

/** A kurzus tematikájához (HitKock_2026 2. dia) igazított kategóriák */
export const CATEGORIES = [
  'Bankszabályozás, kockázat és tőke',
  'Hitelezési folyamat és finanszírozási formák',
  'Klasszifikációs és scoring módszerek',
  'Modellvalidáció',
  'Tőkeszámítás, veszteségeloszlás és IFRS 9',
  'Likviditási és kamatkockázat (SVB)',
  'Államadósság alapú válságok',
  'Fizetési mérleg alapú válságok',
  'Buborék alapú válságok',
  'Devizahitelezés és a 2008-as válság',
] as const

export type Category = (typeof CATEGORIES)[number]

export interface Question {
  /** egyedi azonosító, pl. "old-07" vagy "new-12" */
  id: string
  source: Source
  category: Category
  question: string
  /** a válaszlehetőségek az eredeti sorrendben (a, b, c, d) */
  options: string[]
  /** a helyes válasz indexe az options tömbben (0 = a) */
  correct: number
  /** miért ez a helyes válasz (és miért rosszak a többiek) */
  explanation: string
  /** opcionális figyelmeztetés, pl. ha a régi ZH-n bekarikázott válasz vitatható */
  note?: string
}
