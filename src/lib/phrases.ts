/** Rövid, laza (néha trágár) visszajelzések – a felhasználó kérésére. */

const CORRECT = ['Király.', 'Fasza.', 'Ok, egynek elmegy.', 'Ez az.', 'Zsír.', 'Talált.', 'Pöpec.', 'Megvan.', 'Szép.']

const WRONG = ['Elbasztad.', 'Bukó.', 'Balfasz.', 'Na ne.', 'Mellé.', 'Basszus.', 'Nem nyert.', 'Ez nem az.', 'Hát nem.']

let lastCorrect = -1
let lastWrong = -1

function pickIndex(len: number, avoid: number) {
  let i = Math.floor(Math.random() * (len - 1))
  if (avoid >= 0 && i >= avoid) i++
  return i
}

/** Véletlen visszajelzés (nem ismétli az előzőt); sorozatnál jelzi a darabszámot. */
export function feedbackPhrase(correct: boolean, streak: number): string {
  if (correct) {
    if (streak >= 3 && (streak === 3 || streak % 5 === 0)) return `${streak} egymás után. Gép.`
    lastCorrect = pickIndex(CORRECT.length, lastCorrect)
    return CORRECT[lastCorrect]
  }
  lastWrong = pickIndex(WRONG.length, lastWrong)
  return WRONG[lastWrong]
}

/** Próbavizsga-eredmény minősítése */
export function examVerdict(scorePct: number): { title: string; sub: string } {
  if (scorePct >= 90) return { title: 'Király.', sub: 'Ez ZH-kész.' }
  if (scorePct >= 75) return { title: 'Fasza.', sub: 'Pár témát még csiszolj.' }
  if (scorePct >= 60) return { title: 'Ok, egynek elmegy.', sub: 'Nézd át a hibákat.' }
  if (scorePct >= 40) return { title: 'Billeg.', sub: 'A hibásakat pörgesd újra.' }
  if (scorePct >= 20) return { title: 'Elbasztad.', sub: 'Irány a gyakorlás.' }
  return { title: 'Bukó.', sub: 'Gyakorlás, aztán újra.' }
}
