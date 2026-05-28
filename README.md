# ZIU Task Manager

Aplikacja webowa do zarządzania zadaniami (task manager) zbudowana w React + Vite na
podstawie projektu w Figmie. Ciemny motyw, podejście **mobile-first**, pełna obsługa
stanów (ładowanie / sukces / błąd) oraz zmockowane API.

- **Projekt w Figmie:** [ZIU Task Manager](https://www.figma.com/design/WqHK3Z9c9jwXDJV29jbxev/ZIU-Task-Manager?node-id=0-1)
- **Demo na żywo:** _do uzupełnienia po wdrożeniu (np. Vercel / Netlify)_

## Funkcje

- **Dashboard** – powitanie, statystyki (Total / Completed / In Progress / Overdue) oraz
  lista zadań z zakładkami filtra: All / Today / Upcoming / Done.
- **Lista zadań responsywna** – karty na urządzeniach mobilnych, tabela na desktopie.
- **Dodawanie i edycja zadania** – formularz z walidacją (modal na desktopie, pełny ekran
  na telefonie).
- **Szczegóły zadania** – priorytet, kategoria, status, postęp, oznaczanie jako ukończone,
  usuwanie z oknem potwierdzenia.
- **Statystyki** – wskaźnik ukończenia oraz podział wg priorytetu, kategorii i statusu.
- **Wyszukiwarka** zadań po tytule/opisie.
- **Stany interfejsu** – skeletony przy ładowaniu, spinnery, toasty sukcesu/błędu, obsługa
  błędów sieci z możliwością ponowienia (przełącznik „Simulate network errors” na ekranie
  Statistics).
- **Dostępność (WCAG 2 AA)** – semantyczny HTML, etykiety ARIA, nawigacja klawiaturą,
  widoczny fokus, kontrast AA. Audyt **axe-core**: 0 błędów.
- **Animacje** – przejścia między widokami i mikrointerakcje (Framer Motion), z
  poszanowaniem `prefers-reduced-motion`.

## Stos technologiczny

| Obszar | Technologia |
| --- | --- |
| Framework | React 19 + TypeScript |
| Bundler | Vite |
| Biblioteka UI | MUI (Material UI) + Emotion |
| Routing | React Router |
| Stan serwera | TanStack Query (React Query) |
| Stan globalny UI | Zustand |
| Formularze + walidacja | React Hook Form + Zod |
| Mock API | MSW (Mock Service Worker) + localStorage |
| Animacje | Framer Motion |
| Czcionka | Inter (@fontsource) |
| Audyt dostępności | axe-core |

## Uruchomienie

Wymagania: **Node.js 20.19+ lub 22.12+** oraz npm.

```bash
# instalacja zależności
npm install

# serwer deweloperski (http://localhost:5173)
npm run dev

# build produkcyjny
npm run build

# podgląd builda produkcyjnego
npm run preview

# lint
npm run lint
```

Dane zadań są mockowane przez MSW i przechowywane w `localStorage` przeglądarki, więc
aplikacja działa bez backendu. Aby wyczyścić dane i przywrócić przykładowe zadania, usuń
klucz `ziu-task-manager.tasks` z localStorage (lub wyczyść dane witryny) i odśwież stronę.

## Mock API i obsługa błędów

Warstwa sieciowa to REST zmockowany przez MSW (`src/mocks/`):

- `GET /api/tasks`, `GET /api/tasks/:id`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

Każde żądanie ma sztuczne opóźnienie (widoczne skeletony/spinnery). Na ekranie
**Statistics** znajduje się przełącznik **„Simulate network errors”** – po włączeniu mock
zwraca błędy 500, dzięki czemu można zobaczyć komunikaty błędów, toasty i przycisk
ponowienia.

## Struktura projektu

```
src/
  api/         # klient fetch + funkcje CRUD
  components/
    layout/    # TopBar, Sidebar, BottomNav, FAB, AppLayout
    tasks/     # karty, tabela, formularz, odznaki, statystyki
    feedback/  # Toaster, ConfirmDialog, skeleton, spinner, stan błędu
  hooks/       # hooki TanStack Query
  lib/         # walidacja (Zod), helpery dat, funkcje na zadaniach
  mocks/       # MSW: handlery, „baza” w localStorage, seed
  pages/       # Dashboard, AllTasks, TaskDetail, TaskFormPage, Stats
  store/       # globalny stan UI (Zustand)
  theme.ts     # motyw MUI (tokeny z Figmy, dostrojone pod kontrast AA)
```

## Wdrożenie (deploy)

Aplikacja to statyczny build SPA – działa na Vercel, Netlify lub GitHub Pages.

- Build: `npm run build` → katalog `dist/`.
- Wymagany **fallback SPA** (przekierowanie wszystkich ścieżek do `index.html`), aby
  działały trasy React Router. Vercel/Netlify robią to domyślnie dla SPA.
- Plik `public/mockServiceWorker.js` jest kopiowany do `dist/` i obsługuje mock API także
  na produkcji.
- Dla GitHub Pages dodatkowo ustaw `base` w `vite.config.ts` na nazwę repozytorium oraz
  dodaj fallback dla SPA (np. kopię `index.html` jako `404.html`).

## Autor

Projekt zaliczeniowy – Bartłomiej Podlewski.
