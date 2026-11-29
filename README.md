# Cortex

A learning app for people changing careers. One short topic a day, fifteen minutes at a time.

**Live:** https://cortex-app-ivory.vercel.app

## What this is

Cortex began as a one-week build during the UX Unicórnio "From Figma to App" workshop in August 2026. The workshop supplied a brief, a Portuguese-language prompt, and a generic component library as a starting point.

What is here now is well past that starting point. This README describes what I actually built; the workshop credit is at the bottom.

I am a product designer, not a developer. Every design and product decision here is mine. The code was written by directing Claude Design, Claude Code and the terminal against my Figma work, and I checked each build back against the design.

## What I added

**Features.** A game mode with solo and head-to-head rounds, a blog, a paid mentoring program, and online events. None of these were in the brief.

**A credit system.** Career changers are the wrong audience for a subscription: they use something like this intensely for a few weeks, then stop. So instead of a monthly fee, Cortex runs on credits. You buy them when you need them, spend them on mentoring sessions and quiz retries, and earn them back by taking quizzes. The revenue model and the learning loop are the same mechanism, which is the part I am pleased with. It is designed and built into the app; no payment provider is wired up.

**My own design system.** The workshop handed out a swappable generic library. I replaced it with a system of my own so the product would stand on its own rather than look like everyone else's. That decision is why there is no Storybook here.

**Accessibility.** High contrast mode, reduced motion, and text size controls, on top of keyboard navigation, visible focus and labelled fields.

**Localization.** English, Portuguese and Spanish.

**English throughout.** The workshop ran in Portuguese, including the prompt we were given. I had it translated and then went through the copy myself.

## What is on the screens

| Screen | Address |
| --- | --- |
| Marketing site | `/` |
| Sign in | `/login` |
| Home | `/app` |
| Career quiz | `/app/career-quiz` |
| Learn | `/app/learn` |
| Quizzes | `/app/quizzes` |
| Game | `/app/game` |
| Progress | `/app/progress` |
| Blog | `/app/blog` |
| Mentoring | `/app/mentoring` |
| Settings | `/app/settings` |

Responsive to 375px.

## Running it

Node 20 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000.

Data lives in the browser, so opening the app elsewhere starts fresh.

The live deployment has Google sign-in enabled. A fresh clone runs without it until you supply your own `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `.env.local`, along with a session secret. The Postgres option works the same way. `.env.example` lists every key and explains what it does. No key is committed to this repository.

## Credits

Built on the UX Unicórnio "From Figma to App" workshop, led by Leandro. The original brief, scaffold and Portuguese documentation came from the workshop; everything described above it is mine.

- Icons: Freehand Line, free set by Streamline
- Illustrations: Milano Set by Streamline
- Avatars: Hand Drawn People Collection by Freepik
- Photography and video: Pexels

Design and product: Isabela Telles.
Portfolio: https://isabelatelles.framer.website
