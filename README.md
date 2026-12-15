# Toodler

A Kanban-style mobile application built with React Native, Expo and TypeScript. Users can organize tasks across boards and lists, track completion, filter tasks and move lists between boards. Application state is managed using Zustand.

Group members: Yeabsira Tesfaye, Kormákur Örn Magnússon, Sara Elísabet Jónsdóttir

## How to run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go. If your phone can't reach your computer (e.g. school Wi-Fi), use `npx expo start --tunnel`.

## Data

There is no database or web service. `src/data/data.json` is loaded into a Zustand store when the app starts,
and everything after that happens in memory. Deleted things stay deleted while the app is running,
and come back when the app is fully restarted.

## Folder structure

```
src/
├── app/          routes (Expo Router), each file just renders a view
├── views/        one screen per route (Boards, Board, List, Task)
├── components/   components, one folder per component
│   ├── boards/
│   ├── lists/
│   ├── tasks/
│   └── common/   reusable stuff (ActionButton, BaseModal, ConfirmModal, PickerModal, EmptyMessage)
├── stores/       Zustand store with all data and the functions that change it
├── types/        one TypeScript type per model (Board, List, Task)
├── styles/       shared colors
└── data/         data.json, the starting data
```

## Coding rules we followed

- File and folder names are kebab-case (`board-list-item.tsx`), components are PascalCase (`BoardListItem`).
- Each component has its own folder with `<name>.tsx`, and `<name>.styles.ts` when it has styles.
- Components and views use named exports (`export function ...`). Styles files use a default export,
  and route files use a default export because Expo Router needs that.
- Route files in `src/app` are kept small, they only render a view from `src/views`.
- Each model has its own type in `src/types`, and we don't use `any`.
- All data lives in one Zustand store (`src/stores/use-toodler-store.ts`). The store creates new ids,
  and deleting a board/list also deletes everything inside it.
- We update state without mutating it (spread, `map`, `filter`).
- Things that showed up in more than one place were moved into `components/common`
  (buttons, modals, the empty message).
- Imports use the `@/` alias (a couple of imports between sibling folders are still relative).
- Formatting with Prettier (`.prettierrc`), and the code should pass `npx expo lint`.
- Most work was done on feature branches and merged through pull requests reviewed by another group member.

## Extras

- Each list shows how many tasks it has and how many are finished
- Tasks in a list can be filtered by finished / unfinished
- A list (with its tasks) can be moved to another board

## Component graphs

### Boards view

![Boards view component graph](docs/component-diagrams/boards-view.png)

### Board view

![Board view component graph](docs/component-diagrams/board-view.png)

### List view

![List view component graph](docs/component-diagrams/list-view.png)

### Task view

![Task view component graph](docs/component-diagrams/task-view.png)
