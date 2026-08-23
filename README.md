# Cortex

Cortex is the team's internal tool for exploring a new career field, fifteen
minutes at a time: a career quiz to point you somewhere, one short topic a
day, weekly quizzes, a game mode, a blog, and a paid mentoring program.

It's a full, working web app: a public site, a sign-in screen, a career-quiz
flow, a learn-and-review area, quizzes, a game mode, a simple progress view,
a blog, mentoring, and settings. Everything is responsive, accessible, and
the whole visual language lives in one file.

---

## How to run it

You need [Node.js](https://nodejs.org) installed (version 20 or newer).
Download the installer, click through, done.

Open a terminal, go into the project folder, and run:

```bash
npm install
npm run dev
```

Then open <http://localhost:3000> in your browser.

`npm install` downloads the pieces the app uses. It takes a minute and only
needs to run once. `npm run dev` starts the app; while it's running, the
terminal stays busy, and `Ctrl + C` stops it.

To build the production version (the same one that goes live) and confirm
nothing's broken:

```bash
npm run build
```

---

## What's already here

| Screen | Address | What's on it |
|---|---|---|
| Site | `/` | Hero, product preview, what it does, how it works, footer |
| How to use | `/how-to-use` | What's ready, what's left to connect, and where |
| Sign in | `/login` | Google sign-in (waiting for a key) and a password-free entry |
| Home | `/app` | Today's topic, this week's quiz, game mode, and a streak marker |
| Career Quiz | `/app/career-quiz` | A short quiz that recommends fields and lets you choose one |
| Learn | `/app/learn` | Topics, one at a time, with video/photo/flashcard/scenario review |
| Quizzes | `/app/quizzes` | Easy, medium, and advanced levels, with a self-check after |
| Game | `/app/game` | Solo rounds or a named challenge against a teammate |
| Progress | `/app/progress` | A streak, topics learned, quizzes taken, and credits |
| Blog | `/app/blog` | Career-path articles, an interview, a user story |
| Mentoring | `/app/mentoring` | Mentor profiles and a request-a-session form |
| Settings | `/app/settings` | Design system picker, sample data, and profile |
| UX Challenge | `/app/challenge` | A refinement guide and a link to the workshop |

The first time you sign in, a five-stop tour introduces the app. It runs
once, closes on Esc, and has a "watch it again" button in Settings. Its text
lives in `src/content/tour.ts`.

Also already in place:

- **A swappable design system.** Colors, type, and radius all come from one file
- **Custom components.** Button, field, card, modal, drawer, badge, empty state.
  No third-party UI library, so everything is yours to change
- **Accessibility.** Keyboard navigation, visible focus, a label on every field
- **Responsive.** Works for real at 375px wide
- **Sample data.** Career paths, topics, quizzes, articles, and mentors, ready
  to explore from the first load

---

## What's off by default (and how to turn it on)

Freshly downloaded, the app doesn't use a database, a session server, or real
authentication. The data lives in your own browser: open it on another
computer and you start from scratch; clear the site's data and everything's
gone.

That's **on purpose**, for three reasons:

1. **Runs anywhere, instantly.** No API key, no account with any service, no
   config file. Two commands and it's live.
2. **Nothing breaks.** No server to go down, no quota to run out. Clear
   everything and restore the samples as many times as you like.
3. **The focus is the experience**, not the infrastructure.

**But the code for the two most-requested pieces is already written.** Google
sign-in and a Neon database aren't a programming exercise here: they're built
and switched off, waiting for a key.

| To turn on | What to do | What changes |
|---|---|---|
| **Google sign-in** | Three lines in `.env.local` (the modal on `/login` walks through getting each one) | The button starts authenticating for real, and the session becomes a signed cookie on the server |
| **Neon database** | One line in `.env.local` with the connection string | The app creates its table on its own and starts writing to Postgres. No screen changes |

Without the keys, everything keeps working the way it does now. With them, it
works better. Either way, you don't write code.

The full roadmap, including email, WhatsApp, and automations, is in
[`PROXIMOS-PASSOS.md`](./PROXIMOS-PASSOS.md).

---

## How to change the visual, without AI

1. Run the app
2. Go to **Settings → Design system**
3. Click a card and the whole app repaints instantly
4. Like one? Click **Copy JSON**
5. Paste it into `design-system.json` at the project root, replacing the content

Done: the site, the app, and Storybook all pick up the new look.

> The swap made on the screen is only a preview, and only applies in your
> browser. What applies to the whole project is `design-system.json`.

---

## How to open Storybook

Storybook is a showcase of the components. Every button, field, and card
appears isolated, in every state (normal, disabled, error, loading). It's
where you look at one piece closely without navigating to its screen.

```bash
npm run storybook
```

Then open <http://localhost:6006>. It uses the same `design-system.json` as
the app, so changing the visual changes the showcase too.

---

## How to publish it online (Vercel)

Vercel hosts it for free and is made by the same company behind Next.js, so
there's no configuration.

1. Create an account at <https://vercel.com> (signing in with GitHub is the
   quickest path)
2. Push the project to GitHub
3. In Vercel, click **Add New → Project** and choose the repository
4. Don't change any settings. Click **Deploy**
5. In a couple of minutes you get a public address, something like
   `your-project.vercel.app`

Every time the code updates on GitHub, Vercel republishes on its own.

> Without `DATABASE_URL`, every visitor to your link sees the sample data and
> works in their own copy, in their own browser. Nobody sees anyone else's
> data. For a portfolio, that's exactly what you want. Turning the database on
> changes that: it becomes one shared dataset for everyone who opens the link.

---

## Folder structure

```text
.
├── design-system.json        ← THE WHOLE VISUAL. Colors, fonts, radius.
├── PROMPT.md                 ← The prompt that turned this into Cortex.
├── PROXIMOS-PASSOS.md        ← Roadmap for login, database, email, etc.
├── .env.example               ← Template for keys (all blank).
├── banco/schema.sql          ← The table Neon creates on its own.
├── n8n/                      ← Automations. Optional, the app runs without it.
├── public/                   ← Static files served directly (favicon, svg).
└── src/
    ├── content/
    │   └── site.ts            ← ALL THE APP'S COPY. No text lives outside this file.
    │
    ├── app/                   ← The pages. Each folder is an address.
    │   ├── page.tsx            ← The site (/)
    │   ├── layout.tsx          ← The frame around every page
    │   ├── globals.css         ← Where design-system tokens become CSS
    │   ├── how-to-use/         ← /how-to-use
    │   ├── login/               ← /login
    │   ├── api/                ← The server: Google sign-in and the database gateway
    │   └── app/                ← The signed-in area
    │       ├── page.tsx        ← /app, Home
    │       ├── career-quiz/    ← /app/career-quiz
    │       ├── learn/          ← /app/learn
    │       ├── quizzes/        ← /app/quizzes
    │       ├── game/           ← /app/game
    │       ├── progress/       ← /app/progress
    │       ├── blog/           ← /app/blog
    │       ├── mentoring/      ← /app/mentoring
    │       ├── settings/       ← /app/settings
    │       └── challenge/      ← /app/challenge
    │
    ├── components/            ← The pieces that build the screens.
    │   ├── ui/                 ← The primitives: button, field, card, modal, badge
    │   ├── marketing/          ← The site's folds
    │   ├── auth/                ← Sign-in screen and the Google modal
    │   ├── onboarding/          ← The first-visit tour and the exit-intent invite
    │   └── app/                ← The signed-in area's pieces, by screen
    │
    └── lib/                   ← The engine. Only change this once you know what it does.
        ├── types.ts             ← The shape of the data (Topic, Quiz, CareerPath, ...)
        ├── model.ts             ← Screen-shape decisions and shared constants
        ├── store.ts             ← Where data is read from and written to
        ├── banco.ts             ← The conversation with Postgres, once it's on
        ├── google.ts            ← Google sign-in, waiting for its keys
        ├── sessao-servidor.ts   ← The signed cookie for whoever's logged in
        ├── seed.ts              ← The sample data
        ├── progress.ts          ← Streak, credits, and review calculations
        ├── career-quiz.ts       ← Scoring for the career quiz
        ├── design-system.ts     ← Bridge between design-system.json and CSS
        ├── design-systems.json  ← Catalog of 71 ready-made visual identities
        ├── tema.ts               ← Live design-system preview
        ├── formato.ts            ← Date and number formatting
        └── cn.ts                 ← Utility for merging CSS classes
```

### Where to start changing things

- **Want to change a word?** `src/content/site.ts`
- **Want to change a color?** `design-system.json`
- **Want to change how a button behaves?** `src/components/ui/button.tsx`
- **Want to change a screen's layout?** its folder in `src/components/app/`
- **Want a new screen?** a new folder under `src/app/app/` with a `page.tsx`
  inside, plus a new item in `sistema.nav` in `site.ts`

---

## Technologies used

Next.js 16, React 19, TypeScript, and Tailwind CSS 4. Icons from
[lucide](https://lucide.dev). Nothing else: no UI library, no animation
library, no complicated global state.

If none of those names mean anything to you, that's fine. You don't need to
know them to personalize the app.
