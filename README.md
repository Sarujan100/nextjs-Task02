# Next.js Todo Training Project

A beginner-friendly sample todo app built with:

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- ESLint

This project is made for intern trainees to learn a clean folder structure and modern Next.js basics.

## Folder Structure

```bash
nextjs-todo-training/
├── app/
│   ├── api/
│   │   └── tips/
│   │       └── route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── FilterTabs.tsx
│   ├── Header.tsx
│   ├── TodoApp.tsx
│   ├── TodoForm.tsx
│   ├── TodoItem.tsx
│   ├── TodoStats.tsx
│   └── TrainingNotes.tsx
├── lib/
│   ├── constants.ts
│   └── utils.ts
├── public/
├── types/
│   └── todo.ts
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── next-env.d.ts
├── package.json
├── postcss.config.mjs
├── README.md
└── tsconfig.json
```

## What Interns Can Learn

- App Router page structure
- Reusable component pattern
- TypeScript type sharing
- Local state with `useState`
- Side effects with `useEffect`
- `useMemo` for filtered data
- Local storage persistence
- Simple Next.js API route handler
- Tailwind utility-based styling

## Getting Started

Install packages:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

## Sample API Route

This sample includes a route handler:

```bash
GET /api/tips
```

## Practice Tasks for Interns

1. Add edit todo functionality.
2. Add due date support.
3. Create separate pages for active/completed tasks.
4. Fetch todos from an API instead of localStorage.
5. Add dark mode.
6. Connect a database later.

## Notes

This project uses the modern App Router approach in Next.js and Tailwind setup aligned with current official docs.
