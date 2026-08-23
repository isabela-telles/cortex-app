<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Cortex

This is a working product, not class material: a career-transition learning
app for the team, built from the UX scaffolding this repository started as.
Treat the code here as the product, not as a teaching example to imitate.

A few things worth knowing before changing anything:

- The data model lives in `src/lib/types.ts` and `src/lib/model.ts`. There
  are eight collections (career paths, topics, quizzes, quiz attempts, career
  quiz results, topic progress, articles, mentors), and five of them
  (everything except quiz attempts, career quiz results, and topic progress)
  are read-only content the product ships with, not something a user creates
  from inside the app.
- All data lives in `src/lib/store.ts`, which is the only file allowed to
  read or write it. It already has both a browser-only mode and a Postgres
  mode (`src/lib/banco.ts`); switching is a `.env.local` line, not a code
  change.
- All copy lives in `src/content/site.ts`. No visible text belongs inside a
  component.
- No kanban board and no numeric dashboard: neither was requested, and
  Part A explicitly asks to keep statistics simple.
- `src/components/marketing/planos.tsx` and `time.tsx` stay in the project
  unimported: this app is for internal use, so it has no pricing plan and no
  founder showcase to display. See `DECISIONS.md` for the reasoning behind
  this and every other non-obvious call made while building the product.
