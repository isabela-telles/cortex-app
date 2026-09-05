# Decisions

This file records the calls made while turning the scaffolding into Cortex, the
internal career-transition learning app for the team. Read together with the
plan below, it's the answer to "why does this screen look like this."

## STEP 3, the moments and the screens they produce

Moment 1. Who: a full-time teacher, not tech-savvy. When: a 15-minute break
between classes. Needs to do: check if there's anything to do today. In how
many taps: 0 (it's the screen that opens).

Moment 2. Who: an average, busy user. When: at work, in a hurry. Needs to do:
advance fast and earn credits toward a mentoring discount. In how many taps: 1-2
from Home.

Moment 3. Who: a results-oriented user. When: end of day, tired. Needs to do:
learn one more topic and see the progress made, so the day feels worth it. In
how many taps: 1-2 from Home.

Moment 4. Who: an unemployed user. When: whenever. Needs to do: acquire
knowledge fast and explore a new field. In how many taps: 1-2 from Home.

Most frequent moment: Moment 1, "is there anything to do today." That's why
the app opens on an action-queue Home, not a raw list and not a chart
dashboard.

Screens and the moment/request each serves:
- Home (`/app`): moment 1, and the user's own imagined flow ("main page,
  scroll to choose").
- Career Quiz (`/app/career-quiz`): "a comprehensive career quiz, which
  evaluates users' strengths and weaknesses... offers a wide range of possible
  career paths."
- Learn (`/app/learn`, `/app/learn/[id]`): "provides essential knowledge in
  the field," "learning a new topic every day," and the review-material list
  (videos, photos, flashcards, real-life tasks) for topics struggled with.
- Quizzes (`/app/quizzes`, `/app/quizzes/[id]`): "quizzes to test their
  learning in different levels, from easy to advanced," "taking a quiz once a
  week is encouraged."
- Game (`/app/game`): "a game mode, which can be played solo or with friends,
  and it rewards users with credits."
- Progress (`/app/progress`): moment 3, "keeps track of their progress while
  presenting it to them," and the self-evaluation after quizzes.
- Blog (`/app/blog`, `/app/blog/[id]`): "a built-in blog... articles on
  different career paths, interviews... and former users' feedback."
- Mentoring (`/app/mentoring`): "a paid mentoring program in which recruiters
  and career mentors help users navigate the job market."
- Settings (`/app/settings`): Part One infrastructure piece, kept whole,
  vocabulary adjusted.
- UX Challenge (`/app/challenge`): Piece 3, mandatory.

No screen for "job listings": Part A never asked for a job board, only for
knowledge and a blog. Not inventing one.

## Reconciling "progress markers and statistics" with "no statistics"

Part A's scale note says daily use is "motivated through progress markers and
statistics," but the same document's do-not-want list says "no complicated
language, or statistics." Read together, the second line narrows the first:
progress stays as simple MARKERS (a streak count, a "3 of 8 topics learned"
line, a credits total) and never becomes a chart, a percentage table, or an
analytics dashboard. Progress (`/app/progress`) uses plain stat tiles, no
graphs.

## Opening dashboard gate (rule 4): failed, on purpose

Part A never writes the word "dashboard," "indicator," "chart," or "numeric
summary" as something wanted. "The user finds all resources on the main
page" is the most-frequent-moment screen the failed gate already mandates,
not a dashboard request. So `/app` is an action queue (today's topic, this
week's quiz, a way into the game, a one-line streak marker), never a metrics
grid.

## Stage-based board gate (rule 5): failed

No moment names three or more stages that people move a shared item through.
The scaffolding's kanban (orders moving through new/in progress/waiting/done)
has nothing to turn into here, so it leaves along with the `pedidos` screen
it served. No kanban, no drag-and-drop, anywhere in the product.

## Records (STEP 4)

- **CareerPath** - a track a user can aim for (name, summary, what you'd
  learn). Output options of the career quiz and the classification every
  topic and quiz hangs off of.
- **Topic** - one day's worth of learning (title, career path, level, short
  lesson content, which review formats exist for it: video, photo, flashcard,
  real-life scenario). Read-only content, authored by the product, not by the
  teacher using it.
- **Quiz** - multiple-choice check for a topic, with a level (easy, medium,
  advanced) and its questions. Read-only content.
- **QuizAttempt** - created when a user finishes a quiz or a game round: which
  quiz, mode (practice, weekly, game), score, self-rating (easy, okay, tough),
  credits earned, optional opponent name for a game challenge.
- **CareerQuizResult** - created when a user finishes the career assessment:
  strengths, weaknesses, recommended paths, which path they chose. Retaking
  creates a new result; the latest one is what the app shows.
- **TopicProgress** - created when a user marks a topic as learned: which
  topic, when. Drives "today's topic" (skip what's already done) and the
  progress count.
- **Article** - a blog post (title, category, excerpt, body, author). Read-only
  content.
- **Mentor** - a mentoring-program profile (name, role, bio, focus paths).
  Read-only content.

Credits and streak are not their own records: credits is the sum of
`creditsEarned` across quiz attempts, and streak is the count of consecutive
days with at least one quiz attempt or topic marked learned. Both are
computed, never stored twice.

No CRUD screens for CareerPath, Topic, Quiz, Article, or Mentor: nothing in
Part A asks a teacher to author content inside the app, so those stay
read-only, seeded collections. Only the two collections a user actually
produces (QuizAttempt, CareerQuizResult) and the one they mark
(TopicProgress) get a create path.

## Shapes (STEP 5)

- Home: ACTION QUEUE, large cards with one action each. Matches "do this one
  thing now, in the middle of another activity" exactly, which is Moment 1.
- Learn, Quizzes, Blog: SHORT LIST, no search or filter. Volume is small (a
  handful of topics per path, a handful of quizzes per level) and nothing in
  Part A requests search.
- Career Quiz: a short multi-step form, one question per screen (large tap
  targets, easy to do one-handed on a break), then a results screen.
- Quiz-taking: same one-question-per-screen shape, reused by Game mode.
- Progress: stat tiles (`dl`/`dt`/`dd`), no chart. Considered a hand-drawn SVG
  chart (STEP 9's usual answer for a requested dashboard) and discarded it:
  there was no dashboard request to satisfy, and a chart would fight the
  explicit "no statistics" line.
- Mentoring: card gallery of mentor profiles, recognized by name/role before
  detail, plus a simple interest form. No real payment collection: Part A
  says the program is paid, but never asked for checkout, and building one
  would be inventing infrastructure nobody requested. The "paid" fact shows as
  copy (credits reduce the price), and the CTA is a request-a-session form,
  not a purchase flow.

## The site (Piece 1)

Root audience: "the team," i.e., whoever joins internally, per Part A. No
price, no plan, no testimonial, no partner team, no customer count: all
excluded by the internal-use nature rule. Folds kept: header, hero, benefits
(three, one per headline feature), how-it-works (three steps from the user's
own imagined flow), footer. `precos.tsx`/`planos.tsx` and `time.tsx` are held
back (file stays, key stays neutral, nothing imports them) since this app has
no plan and no partner team to show.

## Sign-in (Piece 2)

Address: `/login`. Same four elements, same order, same anatomy: Google
button, username field, password field, sign-in button. Text speaks to the
team ("Sign in to keep learning"), not to a customer.

## Storage prefix

`ebu:` becomes `cortex:` everywhere it appears (data, session, tour flags).

## Radius (STEP 9)

Applied the supplied `design-system.json` (Visual ID, dark). `radius: 999px`
means every small control (button, field, badge) is a pill; `radiusSurface:
20px` keeps cards, drawers, and modals from turning into a half-moon;
`radiusFine: 8px` is for the small pieces nested inside a card (flashcard
face corners, thumbnail-style blocks).

## Locale fix in `src/lib/format.ts` (formato.ts) and `<html lang>`

`format.ts` isn't on the untouchable list (that's `cn.ts`, `design-system.ts`,
`contrast.ts`, `dialog.tsx`, `field.tsx`, and the `@theme inline` block), but
as downloaded it hardcodes `Intl` formatters to `pt-BR` and currency to
`BRL`. Part Four's writing rule is explicit: "Conversational American
English," everywhere. Left as `pt-BR`, every date on Progress and Blog would
render with Portuguese weekday and month names inside an English UI, and
`<html lang="pt-BR">` would mislabel English content to assistive tech. Both
were switched to `en-US` (and the unused currency helpers to `USD`), touching
only the locale strings, not the file's logic or pattern.

## Bug fix: language switching didn't update the page, and never touched Learn/Blog content

Two separate root causes, both under "switch language":

**No live update.** `usePreferenciasDeAcessibilidade` (`src/lib/acessibilidade.ts`)
held `prefs` in a plain component-local `useState`, loaded once from
localStorage on mount. Every caller — directly, or through `useSite()` in
`src/content/site.ts` — got its own independent copy, so `atualizar({ idioma })`
from the language picker only updated the one component that called it; every
other mounted screen kept showing the old language until something remounted
the whole tree. Fixed by refactoring the hook to the exact external-store shape
`useDados`/`useSessao` already use in `src/lib/store.ts` (module-level snapshot,
a listener `Set`, `useSyncExternalStore`) — the same fix that file's own
comment describes ("screens never disagree with each other"), applied to
accessibility preferences instead of app data. The public `{ prefs, atualizar }`
shape didn't change, so no call site needed touching. Language changes are now
instant everywhere the panel isn't the only mounted consumer, and a full page
reload is no longer part of the flow.

**Learn topics and Blog articles never translated, refresh or not.** Unlike
every other piece of visible text (selected from `src/content/site.en/pt/es.ts`
by `useSite()`), `Topic` and `Article` records were flat, single-language
strings, authored once in English in `src/lib/seed.ts`, and `store.ts` returned
`SEED.topics`/`SEED.articles` as-is with no idioma branching at all. Fixed by
splitting the *authored* shape from the *delivered* shape: `TopicSeed` and
`ArticleSeed` (`src/lib/types.ts`) carry the same records but with every
text-bearing field (title, summary, content, videoNote, photoNote, scenario,
flashcard front/back for topics; title, excerpt, body for articles) as a
`Texto` (`Record<Idioma, string>`) instead of a plain string — while ids,
`careerPathId`, `level`, `reviewFormats`, media URLs, `category`, `author`,
`publishedAt`, and `imageUrl` stay written once, since they don't change with
language. `seed.ts` exports `SEED_TOPICS`/`SEED_ARTICLES` (the authored,
trilingual records) plus `localizarTopic`/`localizarArticle(seed, idioma)`
resolvers that flatten one record to the `Topic`/`Article` shape every screen
already expects; `SEED.topics`/`SEED.articles` themselves are just those
resolvers run at `"en"`, so nothing that already depended on `SEED` broke.
`useDados()` is the only place that picks a language: it looks up each item in
`dados.topics`/`dados.articles` by id against `SEED_TOPICS`/`SEED_ARTICLES` and
re-localizes it against the live `prefs.idioma` inside a `useMemo`, before
handing `dados` to the 14 screens and lib functions (`notificacoes.ts`,
`progress.ts`, `busca.ts`, `dados-exemplo.tsx`, and the rest) that already
receive `dados` from that one hook — none of them changed. This keeps the
single-data-gateway rule intact: no screen picks its own language, and
`useDados()` still returns "the same data and the same functions" its own doc
comment promises. All 8 topics and all 4 articles were translated into
Portuguese and Spanish, matching the register already set in `site.pt.ts` and
`site.es.ts`.

Follow-up candidate, not done here because it wasn't what was reported:
`CareerPath`, `Quiz`, `Mentor`, and `EventItem` content in the same seed file
have the identical single-language limitation. The `TopicSeed`/`ArticleSeed`
pattern above would extend to them the same way. (Update: `CareerPath` was
fixed this way — see "Bug fix: Career Quiz results screen still English on
pt/es" below. `Quiz`, `Mentor`, and `EventItem` are still open.)

## Bug fix: Career Quiz results screen still English on pt/es

A teammate testing the pt build sent screenshots: the career-quiz results
screen's chrome was correctly in Portuguese (labels come from
`sistema.careerQuiz` in `site.pt.ts`, as expected), but the actual result
content still rendered in English. Two separate causes, both instances of
the exact bug the section above fixed for Topic/Article, just not caught at
the time:

**`CareerPath` content.** This is the `CareerPath`/`Quiz`/`Mentor`/`EventItem`
follow-up flagged (twice — see above, and "What was left out") when the
Topic/Article fix landed. Fixed the same way: split `SEED.careerPaths`'s
authored shape into `CareerPathSeed` (`src/lib/types.ts`; `name`, `summary`,
`whatYoullLearn` as `Texto`, `id` unchanged), added `SEED_CAREER_PATHS` and a
`localizarCareerPath(seed, idioma)` resolver in `seed.ts` (`SEED.careerPaths`
is just that resolver run at `"en"`, same as topics/articles), and added
`localizarCareerPaths()` in `store.ts`, called inside `useDados()`'s existing
`useMemo` alongside `localizarTopics`/`localizarArticles`. All 4 career paths
were translated into Portuguese and Spanish, matching `site.pt.ts`/
`site.es.ts`'s register. `Quiz`, `Mentor`, and `EventItem` still have the
identical gap — not touched here, wasn't what was reported.

**Career quiz strength/weakness text.** A second, previously-undocumented
instance of the same bug, in a different file: `STRENGTH_TEXT`/
`WEAKNESS_TEXT` in `src/lib/career-quiz.ts` were flat English strings with no
idioma branching at all — this isn't seed-backed content, it's copy computed
at quiz-completion time, so it had never gone through the Topic/Article fix
at all. Changed both to `Record<Trait, Texto>` and added an `idioma: Idioma`
parameter to `resultFromAnswers()`; `career-quiz-flow.tsx` now reads
`prefs.idioma` (via `usePreferenciasDeAcessibilidade`, the same hook
`useSite()` uses) and passes it in when a result is computed.

One caveat worth knowing: `CareerQuizResult.strengths`/`.weaknesses` are
persisted as literal strings at completion time (`submitCareerQuizResult`),
not re-resolved per render the way `topics`/`articles` (and now
`careerPaths`) are. A result generated in Portuguese stays Portuguese even if
someone later switches the app's language — only retaking the quiz picks up
the new language. That matches how this feature already behaved before this
fix and wasn't changed here.

## Bug fix: progress ring text read cramped against the ring

`AnelProgresso` (`src/app/app/page.tsx`) is a CSS ring (a `conic-gradient` div)
with a smaller solid circle centered inside holding the percentage text; ring
thickness is just half the gap between `tamanho` (outer) and `tamanhoInterno`
(inner) — there's no separate stroke-width to tune. At both call sites the gap
was too small for the two-line "100% / done" stack to breathe: mobile was
10px of ring for a 22px+13px stack in a 64px circle, desktop 11px of ring for
the same stack in a 70px circle. Thinned the ring to a consistent 7px at both
sizes by growing `tamanhoInterno` (mobile 64→70, desktop 70→78) and shrank the
text to 18px/11px with a small `gap-0.5` between the two lines. Checked both a
3-digit value (100%) and a 1–2 digit value at both call sites; text now clears
the ring with margin at every case.

## Library evolution lane

Nothing in Part A calls for a capability the scaffolding lacks (no map, no
3D scene, no chart, no rich text editor). No new dependency installed.

## What was left out, and why

- No job-listing board: Part A asks for knowledge and a blog, not a job
  search product.
- No real-time multiplayer for Game mode: "solo or with friends" is served as
  an async challenge (pick a teammate's name, they see the result), not a
  live session. Real-time infrastructure was never requested.
- No payment processing for Mentoring: "paid" is copy; the app collects
  interest, not money.
- No AI-generated content: nothing in Part A asks for an AI feature by name,
  so the "AI button born working" rule in Part Three never triggers.
- No trilingual `Quiz`/`Mentor`/`EventItem` content: same single-language
  limitation `TopicSeed`/`ArticleSeed` fixed for topics and articles (and,
  since, for `CareerPath` — see "Bug fix: Career Quiz results screen still
  English on pt/es"), flagged as a follow-up, not fixed yet.
