# Next steps

The app you have is complete on purpose: it works on its own, with no
server, no database, and no API key. That's what lets it run in two
commands.

This file is the map of what comes **after**, for when you want it to stop
being a demo and become a real, connected product.

**The first two are already built.** Google sign-in and the Neon database
aren't a programming exercise: the code is written, tested, and switched
off, waiting only for the keys. You fill in `.env.local`, restart the
server, and the feature turns on. From the third item on, this goes back to
being a map: what it is, why it's worth doing, and where the official docs
are.

---

## Order matters

Do these in the order below. Each one depends on the previous one standing:

- [ ] 1. **Google sign-in**: know *who* is using the app · *already built, needs the key*
- [ ] 2. **Database (Neon)**: have somewhere to *keep* the data · *already built, needs the connection*
- [ ] 3. **The OpenAI API**: real AI answers instead of simulated ones
- [ ] 4. **Email (Resend)**: reach whoever's using it
- [ ] 5. **WhatsApp**: reach them where they actually read
- [ ] 6. **n8n**: make all of that happen on its own
- [ ] 7. **Figma MCP**: shorten the bridge between design and code
- [ ] 8. **Deploy to Vercel**: put it online

> Vercel is last because of dependency order, not priority. If you just want
> a link to show in your portfolio, **skip straight to item 8**. The app
> publishes today, exactly as it is.

---

## 1. Google sign-in

> **Already built.** Only the key is missing.

**What to do.** Open the app, go to `/login`, and click "Continue with
Google." The modal that opens is the full step-by-step in the Google Cloud
Console, with each value ready to copy. At the end it hands you three lines
to paste into `.env.local`. Paste them, restart the server, and the same
button starts signing people in for real: they choose their Google account,
come back authenticated, and their name shows up at the top of the app.

**Why it's first.** Without knowing who the person is, there's no such thing
as "their progress," only "some progress." Sign-in is what separates a demo
from a multi-user product.

This is also where you, as a designer, touch the most underrated part of the
experience: what happens when the person cancels partway through, when the
link expires, when they sign in with the wrong account. All three already
have a message written in this app (look for `avisos` in
`src/content/site.ts`); what's left is deciding whether they're the right
messages.

**Where the code lives.**

- `src/lib/google.ts`: the OAuth round trip, written by hand, no library
- `src/lib/sessao-servidor.ts`: the signed cookie that remembers who's in
- `src/app/api/auth/`: the three routes (go to Google, come back, sign out)

**Variables:** `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `AUTH_SECRET`
(see `.env.example`)

**Google credentials:** <https://console.cloud.google.com/apis/credentials>

---

## 2. Database (Neon)

> **Already built.** Only the connection is missing.

**What it is.** Without `DATABASE_URL`, data lives in the browser's
`localStorage`: switch computers and you start from zero; clear the site's
data and everything's gone. With it, the same app starts saving to a
Postgres database in the cloud, permanently.

Neon is a cloud Postgres with a generous free tier that connects to Vercel
in two clicks.

**Why it's worth it.** It's what makes the product exist outside your own
machine, and what lets more than one person use the same system, which is
the start of anything collaborative.

**What to do.** Create a project at <https://console.neon.tech> (the free
tier is enough), copy the connection string from the panel, and paste it
into `.env.local`:

```
DATABASE_URL=postgresql://user:password@host/database?sslmode=require
```

Restart the server. The first time the app talks to the database it creates
its table on its own, and from then on Postgres holds everything. No screen
changes, no line of code changes. To confirm it's on, mark a topic learned
and open the app in another browser: it's there.

If the connection is wrong or the database is down, the app **doesn't
break**: it falls back to the browser and logs the error to the terminal.
That's on purpose, so a bad configuration never takes down anyone's screen.

**Where the code lives.**

- `src/lib/banco.ts`: the conversation with Postgres
- `src/app/api/dados/route.ts`: the gateway the browser talks to
- `banco/schema.sql`: the table's design, and the next design for when you
  want to go beyond a single table

**One thing still missing, and it's the real exercise:** the `/api/dados`
route doesn't ask *who's* calling. On your machine it makes no difference;
published, anyone with the address can read and write. Tying every record to
the signed session from item 1 is the natural next step, and it's where
sign-in and the database become one thing.

**Docs:** <https://neon.com/docs/introduction>

**Variable:** `DATABASE_URL`

---

## 3. The OpenAI API

**What it is.** Today, anything that looks like AI in this app (there isn't
any yet, since nothing in the brief asked for it) would be simulated content
written by hand. This key is for when you want a real model behind a
feature: summarizing a topic differently, answering a question about a
career path, generating a fresh set of quiz questions.

**Why it's worth it.** It's the difference between "AI-flavored" and
actually intelligent. And it's a chance to practice the one house rule that
matters here: the key lives in `.env.local`, the call goes out from a server
route in `src/app/api`, and it never reaches the browser.

**Where it goes.** `OPENAI_API_KEY` in `.env.example`, unfilled by design.

**Docs:** <https://platform.openai.com/docs>

**Variable:** `OPENAI_API_KEY`

---

## 4. Email (Resend)

**What it is.** Sending real email from the app: a welcome note, a nudge
when a streak is about to break, a mentoring-request confirmation.

Resend is the simplest service for this today. The part designers tend to
like: emails are written as React components, so you can actually design
them instead of fighting a 1998-era HTML table.

**Why it's worth it.** Email is the one screen of your product a person sees
without opening the product. A good transactional email brings people back;
a bad one becomes mental spam. It's an exercise in UX writing and hierarchy
in a very tight space.

**Docs.** <https://resend.com/docs/introduction>

**Variable:** `RESEND_API_KEY`

---

## 5. WhatsApp

**What it is.** For a lot of teams, it's where communication actually
happens. A streak about to break, a weekly quiz reminder, a mentoring
confirmation, all of it tends to land better on WhatsApp than in an inbox.

The official option is the WhatsApp Cloud API from Meta. Setup is a bit
bureaucratic (it requires business verification), so it's easier to start
with Twilio's sandbox, which works in minutes.

**Why it's worth it.** It's the channel with the highest read rate that
exists, and for that exact reason the easiest to ruin. Deciding *what*
deserves a message and *when* it's allowed to be sent is a product decision,
not an engineering one. And it makes a good portfolio story.

**Where it is.**

- Official (Meta): <https://developers.facebook.com/docs/whatsapp/cloud-api>
- Fastest way to try it: <https://www.twilio.com/docs/whatsapp>

**Variable:** `WHATSAPP_TOKEN`

---

## 6. n8n (automations)

**What it is.** An app where you build automations by dragging boxes around:
*when someone's streak is about to break, notify them on WhatsApp.* No code.

It's already set up in this repository: the [`n8n/`](./n8n/) folder has a
ready `docker-compose.yml` and a README explaining everything in plain
language.

**Why it's worth it.** It's what ties items 4 and 5 together into one thing.
And it has the best effort-to-result ratio on this list: in an afternoon you
can have a real automation running, one you can record and show.

It's also a comfortable way to think in systems. n8n's flows look a lot like
the flows you already sketch in Figma.

**Where it is.** <https://docs.n8n.io>, and this project's
[`n8n/README.md`](./n8n/README.md).

**Variable:** `N8N_WEBHOOK_URL`

---

## 7. Figma MCP

**What it is.** MCP is a way to give an AI tools. The Figma MCP lets Claude
Code (or Cursor) **read your actual Figma file** (frames, colors, spacing,
layer names) instead of guessing from a screenshot.

In practice: you select a frame in Figma, ask "implement this screen" in
Claude Code, and it builds the component using your own file's measurements
and tokens.

**Why it's worth it.** This is the most transformative item on this list for
a designer. It flips the usual order: instead of learning to code to see
your design stand up, the design becomes code while you stay in Figma.

It works especially well with this project, because the design system here
is already a set of tokens, the same vocabulary Figma exports.

**Where it is.** <https://developers.figma.com/docs/figma-mcp-server/>

---

## 8. Deploy to Vercel

**What it is.** Putting the app at a public address anyone can open.

**Why it's worth it.** One link is worth more than ten screenshots. A
recruiter opens the link on their phone and uses your product; nobody opens
a 40-page PDF.

And as already said above: **this works today.** You don't need any of the
previous seven items to publish. The whole app runs in each visitor's
browser, with their own copy of the sample data.

**Where it is.** <https://vercel.com/docs/frameworks/nextjs>, and the short
version is in [`README.md`](./README.md#how-to-publish-it-online-vercel).

---

## Before any of these steps

One rule that applies to all eight items:

**An API key is a password.** It goes in `.env.local`, which never goes to
GitHub. [`.env.example`](./.env.example) exists exactly so you know which
keys you need, without anyone having to send you theirs.

If a key leaks, delete it in that service's dashboard and generate a new
one. There's no un-leaking it.
