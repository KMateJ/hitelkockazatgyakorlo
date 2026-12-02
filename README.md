# Hitelkockázat ZH-gyakorló

React + TypeScript (Vite) webapp a „Hitelezési kockázatok makro és mikro szinten” ZH-ra.

- **Gyakorlás**: folyamatos kérdéspörgetés azonnali visszajelzéssel és magyarázattal, kategória- és forrásszűrővel, „csak az elrontottak” móddal.
- **Próbavizsga**: régi ZH / régi + új vegyesen / csak új kérdésekből, 10–30 vagy az összes kérdéssel; értékelés a beadás után.
- **Eredmények**: próbavizsgák idősora (mozgóátlaggal), gyakorlás pontossága 20 perces / órás / napi sávokban, kategóriánkénti gyenge pontok, adattörlés megerősítéssel. Minden adat a böngésző `localStorage`-ában marad.

Élő oldal: https://kmatej.github.io/hitelkockazatgyakorlo/

## Futtatás lokálisan

```bash
npm install
npm run dev
```

## Kérdések

- `src/data/oldQuestions.ts` – a régi ZH digitalizált kérdései (`note` mező jelzi, ahol a bekarikázott válasz vitatható volt).
- `src/data/new*.ts` – a tananyagból generált új kérdések. **Új fájl automatikusan bekerül**, ha a neve `new`-val kezdődik és `Question[]` tömböt exportál.
- Típusok és kategóriák: `src/data/types.ts`.

## Közzététel ingyen GitHub Pages-en

A repóban van egy kész workflow (`.github/workflows/deploy.yml`), ami minden `main`-re pusholáskor buildel és kitelepít.

1. A repó: https://github.com/KMateJ/hitelkockazatgyakorlo
2. GitHubon egyszer be kell állítani: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Az **Actions** fülön megvárod, míg a „Deploy to GitHub Pages” zöld lesz (~1 perc).
4. Az oldal címe: https://kmatej.github.io/hitelkockazatgyakorlo/

Később minden `git push` automatikusan frissíti az oldalt.

> A tananyag (PDF/PPTX) nincs a repóban, csak a belőle írt kérdések.
