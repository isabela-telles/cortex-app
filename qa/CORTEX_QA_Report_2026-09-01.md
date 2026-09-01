# Cortex — Launch QA Report
**Date:** September 1, 2026
**Scope:** Full QA pass against the Design Brief's Scope, Tone, and Branding sections; design-system-library cross-check; Design Sprint Summary vs. Workshop FigJam comparison.
**Baseline:** This pass re-verifies the 9 findings from the prior QA report (Aug 28, 2026) against the current codebase and live deployment, and adds new findings surfaced by this round.

---

## 1. Verdict

Cortex is close to launch-ready. **8 of the 9 issues from the Aug 28 QA report are confirmed fixed** — verified both by reading the current source and by re-testing live on the deployed app. **All 4 of the design-system gaps found in the first pass are now fixed** (card-radius token, pill button variant, and both Figma library slides — button shape and the Newsreader/typography slide — applied and verified September 1). Both open scope questions from the earlier pass are now resolved: Isabela chose to keep the clean Settings redirect (the Brief's wording has been updated to match), and retired the Newsreader pairing from the library in favor of one Grotesk everywhere, matching the shipped app. A full text-content parity check across all 13 slides of the design-system library — now confirmed to exist as **two separate Figma files that don't auto-sync**, a Deck and a Design file — found no further divergence beyond the two already caught and fixed. This pass also turned up **3 small, isolated code bugs** (one-file fixes each), and the Design Sprint Summary deck and Workshop FigJam comparison (Section 5) is now fully reviewed and corroborates the shipped app's scope.

Recommendation: run the Claude Code fix prompt for the 3 remaining code bugs (Section 3) before calling this launch-certified. Everything else — including the design-system library and both scope decisions — is done and can ship as-is.

---

## 2. Re-verification of the Aug 28 QA report (9 findings)

| # | Finding | Verdict | Evidence |
|---|---|---|---|
| 1 | Header: black line + flat white bar | ✅ **Fixed** | `barra-superior.tsx`: header is now `bg-canvas/55 backdrop-blur-md` with no hard border. Confirmed live on Home, quiz-results, and Wallet screens — clean translucent bar, no line. |
| 2 | Missing shadows on credits pill / avatar | ✅ **Fixed** | Both elements now carry the `shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]` recipe used elsewhere in the system. |
| 3 | Flat pastel Balance / hero cards | ✅ **Fixed** | New frosted-glass token pair `CARTAO_DESTAQUE_BG` / `CARTAO_DESTAQUE_BORDA` (`career-path-color.ts`) replaced the old literal `bg-[#E0AFFF]`. Confirmed live on the Wallet balance card and the Home banner — both now read as translucent glass over the ambient mesh, not a flat purple block. |
| 4 | Banner auto-advance / discoverability / mobile-desktop mismatch | ✅ **Fixed** | Auto-advance now gated on `prefs.reduzirMovimento`; `ControlesBanner` adds 24px prev/next arrows plus dots; both breakpoints render the same CTA/banner logic. Confirmed live on Home — banner shows arrows and dots, matches source. |
| 5 | High-contrast mode not fully taking over (inline style beat the stylesheet) | ✅ **Fixed** | Root cause addressed: tokens now injected via a `<style>` tag in `<head>` (`layout.tsx`) instead of an inline `style` attribute on `<html>`, so the `html[data-alto-contraste="true"]` stylesheet rule can win the cascade. The high-contrast block itself was also strengthened (thicker hairline, disabled blur, solid header). |
| 6 | Language switch required a reload to take effect | ✅ **Fixed** | `useSyncExternalStore`-based architecture. **Confirmed live**: switching to Português retranslated the accessibility panel itself, the Home dashboard greeting, banner, progress copy, and nav labels instantly, with no reload. |
| 7 | No captions or read-aloud | ✅ **Fixed** | New `useLerEmVozAlta()` hook (Web Speech API) with a visible "reading aloud" status banner; video lessons gate a CC badge and a full transcript block on `prefs.legendas`. Both toggles are exposed in the accessibility panel with proper `aria-pressed`/`aria-checked` states. |
| 8 | "Mark all as read" didn't sync across screens | ✅ **Fixed** (source-verified) | `notificacoes.ts` uses the same `useSyncExternalStore` + module-level cache pattern as the language fix. Not independently re-clicked live this pass — flagging as source-verified only, not live-reconfirmed. |
| 9 | Orphaned Settings page (dead link, no way back) | ✅ **Fixed — and the scope question below is resolved** | `settings/page.tsx` now does a hard `redirect("/app")`; the dead-end is gone, and a new mobile "More" panel (`painel-mais.tsx`) replaced the old settings entry point in navigation. |

### Resolution on #9: Settings page vs. the Brief's Scope of Work

The Brief's Scope of Work section used to list a **"Settings screen (placeholder)"** as an in-scope, reachable screen, while the shipped app redirects `/app/settings` straight back to `/app` — clean, but no longer a screen at all, placeholder or otherwise. The four legacy settings sub-components (`SeletorDesignSystem`, `CaminhoDeCarreira`, `DadosExemplo`, `Perfil`) remain in the codebase, unused.

**Isabela's call: Option A — keep the clean redirect.** The new "More" panel plus the in-app Language & Accessibility panel cover what a user would expect from Settings in this app. The Design Brief's Notion source (Scope of Work → Includes) has been reworded to match: the "Settings screen (placeholder — no configurable options live yet)" line now reads "Settings (redirects to Home — configuration lives in the Language & Accessibility panel and, on mobile, the More menu)." No code changes were needed — only the Brief's documentation had drifted from what shipped.

---

## 3. New bugs found this pass

Both were caught live, not by reading source in isolation — the kind of thing a click-through catches that a code read alone can miss.

### B1 — Progress ring shows a hardcoded English "done" label that never translates

**File:** `src/app/app/page.tsx`, line 560 (function `AnelProgresso`, used at lines 240 and 351)

```tsx
<span className="text-[18px] leading-none font-bold text-ink">{pct}%</span>
<span className="text-[11px] leading-none font-medium text-muted">done</span>
```

**How it was found:** switched the app language to Português live. Every other string on the Home dashboard retranslated instantly — "Boa noite, Test," "Seu quiz semanal está pronto," "Você aprendeu 3 de 8 tópicos" — except the small "done" caption inside both progress rings (the 84px ring on mobile, the 92px ring on desktop), which stayed in English.

**Why it matters:** the accessibility panel's own subtitle promises *"Trocar aqui traduz o app inteiro — menu, botões, formulários e estados vazios"* ("Switching this translates the whole app — nav, buttons, forms, and empty states — not just screen-reader pronunciation"). This is a small but visible break of that promise, sitting right on the Home screen, in a product whose whole brand pillar is accessibility.

**Fix:** route the label through `useSite()` copy like every other string in this component, instead of the literal `"done"`.

### B2 — Topic-detail screen shows a self-contradicting progress readout

**File:** `src/components/app/learn/topic-detail.tsx`, line 30

```tsx
const pct = aprendidos.has(topico.id) ? 100 : Math.round((feitas / total) * 100)
```

**How it was found:** opened a topic that was already shown as "Concluído" (with a checkmark) in the Learn topics list — part of the seed data's "3 of 8 topics learned" starting state. Its detail screen showed:

- Header line: **"0 de 3 lições feitas" (0 of 3 lessons done) — 100%** — displayed side by side, with a fully-filled progress bar
- All three individual lesson rows below it (Vídeo, Flashcards, Cenário do mundo real) labeled **"Ainda não concluído"** (not yet completed)

**Why it matters:** two numbers on the same small card directly contradict each other. A user has no way to tell whether they've completed 0 lessons or all of them — and this is precisely the kind of place the Brief's Tone rules care most about (never make the learner feel behind or confused about where they stand; be precise and honest about progress).

**Root cause:** `pct` is pinned to 100% whenever the topic-level `aprendidos` (learned) flag is set, regardless of the per-format lesson tracker (`feitas`/`total`) shown right next to it. The seed data pre-populates the topic-level flag for 3 of 8 topics without pre-populating the matching per-format completion records, so the two numbers can disagree for any pre-seeded "already learned" topic.

**Fix:** pick one source of truth for a topic's progress card — either derive both the label and the percentage from `feitas/total` consistently, or, if a topic can legitimately be marked complete without every format being read (e.g., older seed data), reconcile the individual lesson rows' "Ainda não concluído" state against the same `aprendidos` flag so the two never disagree on screen.

### B3 — A third hardcoded English string, found while fixing the card-radius token

**File:** `src/app/app/page.tsx`, line 377

```tsx
<span className="text-[15px] font-semibold text-ink">Continue where you left off</span>
```

This is the desktop version of the "continue where you left off" card on Home. Its mobile counterpart (line 271) correctly reads from copy: `{painel.continuarOnde}`. The desktop one is a raw literal, so it never translates — the same class of bug as B1, just a different screen. Not yet fixed in code (out of scope of the design-system pass Isabela asked for this round); added as Task 3 in the updated Claude Code fix prompt.

---

## 4. Design-system library vs. the app — status after the September 1 fix pass

These started as gaps between the Figma library (the documented source of truth) and what actually shipped. Isabela asked me to fix what could be fixed directly; here's what happened to each.

**Important correction from this pass:** the design-system library turned out to exist as **two separate Figma files sharing the exact same name** ("Cortex - Mobile and Web App Library") — a Deck (the one originally shared for this QA pass) and a separate Design file (the one Isabela was actually editing by hand). The two do not auto-sync, so a fix applied to one silently doesn't appear in the other. Every fix below was verified and, where needed, applied independently in **both** files.

### D2 — No dedicated "card" radius design token — ✅ Fixed

Added a fourth radius token through the full pipeline: `radiusCard: "24px"` in `design-system.json` → `DesignTokens`/`toCssVars()` in `src/lib/design-system.ts` → `--ds-radius-card` fallback and `@theme inline` mapping in `globals.css` → registered in the `tailwind-merge` config in `src/lib/cn.ts` (so `pill`/other radius overrides keep resolving correctly) → applied as `rounded-ds-card` everywhere the old literal `rounded-3xl` appeared, including the shared `Card` primitive itself (`src/components/ui/card.tsx`, which alone propagates the token to the ~19 screens that use `<Card>`), plus `not-found.tsx`, `wallet/page.tsx`, `topic-detail.tsx`, the lesson-format page, and all 13 remaining call sites in `app/page.tsx`. All 20 original occurrences are gone; `grep -rn "rounded-3xl" src` now returns nothing.

One thing left open: `src/lib/design-systems.json` (the alternate 71-theme file behind the now-unreachable Settings screen) was **not** touched — I couldn't confirm whether that switcher is still reachable anywhere, and backfilling `radiusCard` across 71 entries isn't something I wanted to do blind. If that switcher is still live somewhere, it needs the same field added.

### D3 — Primary button pill shape lives in convention, not in the component — ✅ Fixed

Added a `pill?: boolean` prop to `Button` (`src/components/ui/button.tsx`) that applies `rounded-full` via the same `cn()`/tailwind-merge mechanism the codebase already uses for conflict resolution — confirmed safe because `cn.ts` already registers the design-system radius tokens in the same Tailwind "rounded" class group. Mirrored the identical prop on `BotaoLink` (`src/components/marketing/botao-link.tsx`), per that file's own docstring instruction to keep the two in sync. Converted the one confirmed call site (`not-found.tsx`) to use `pill` instead of a raw `className="rounded-full"` override, as a working example. I did not go hunting through every CTA in the app to convert existing `rounded-full` overrides — those aren't broken (tailwind-merge already resolves them correctly), so converting them is optional cleanup, not a fix.

### D4 — Figma library's own button slide contradicted both the Brief and the shipped app — ✅ Fixed

The library's "Actions & state" slide drew six button shapes — Primary, Secondary, Ghost, Delete project (danger), Start free, and the icon-only button — as moderately-rounded rectangles (11px radius on a 55px-tall shape). Updated all six to `radius = height / 2`, i.e. true pills, matching what's actually shipped. Verified visually via screenshot. Left the status badges (Draft/Live/In review/etc.) and the disabled button alone — they were never part of this finding and use a deliberately different, smaller radius. Applied in both the Deck (node `1:784`) and the Design file (node `1:719`), since the button dimensions differ slightly between the two files.

### D1 — Figma library prescribed a third typeface ("Newsreader") that the app never adopted — ✅ Fixed

The library's typography slide showed a genuine third pairing: the "02 · EDITORIAL" card's sample paragraph was actually *set* in Newsreader (not just labeled), described as "carries the paragraph — higher contrast and true italics slow the eye to a reading pace," for blog/case-study/long-form content. The Brief is explicit that the type system is a single display/body pairing with no third face anywhere, and the shipped app was already compliant — `layout.tsx` imports only Inter (silent fallback), Syne (brand wordmark only), and Host Grotesk (everything else, blog included).

**Isabela's call: retire Newsreader from the library**, matching the shipped app. She made the font-family change herself in the Design file; from this side, I rewrote the slide's title ("Two pairings" → "One Grotesk to keep it simple"), subtitle, and the editorial card's descriptive paragraph so the copy no longer describes a font the card doesn't use — it now reads "No special treatment — same size, weight, and line-height as the rest of the app, so a blog post never reads like a different product," set in Host Grotesk Regular like the rest of the slide. Synced identically across both the Deck (node `1:393`) and the Design file (node `1:341`); verified pixel-identical via screenshot.

### Full parity check, all 13 slides

Beyond the two fixes above, I pulled every text string from all 13 slides in the Deck and all 13 top-level frames in the Design file and diffed them pairwise. All 13 pairs matched exactly, word for word — no further divergence found. Between the confirmed-identical text and the two now-fixed visual differences (button radius, typography), the Deck and the Design file are in full parity.

---

## 5. Design Sprint Summary vs. Workshop FigJam — now fully reviewed

Isabela opened up access to the Sprint Summary deck after the first pass of this report (no password needed). All 12 slides read in full; here's what they say and how it checks out against the shipped app and the FigJam board's structure.

**The deck's account of the process:** a 2-day challenge ("Workshop: From Figma to App," by Leandro Rezende) with the brief goal stated verbatim — "Create an app that is leader in teaching, routine organization, and learning prioritization for those who seek career transition." The recap slide names the actual Design Sprint activities: identifying pain points and constraints, lightning demos, rapid note-taking and sketching, Crazy 8s, wireframing, storyboards, and user flows — this matches the FigJam board's frame structure I could already see (numbered frames consistent with Map & Target, Lightning Demos, Crazy-8s, Storyboard), so the two artifacts corroborate each other on process.

**The sprint questions** ("Can we create a strong hook to keep users interested? Can we help adults learn new topics and switch careers? Can we make the app truly useful in their daily routine?") map directly onto what the app actually tries to do — the onboarding hook, the learning content, and the daily-habit mechanics (streaks, weekly quiz, credits).

**The storyboard/user-flow slide is the most useful cross-check.** It lays out the intended journey — *Choose and get to know a new career path → Diagnostics → Learn → Practice → Apply → Excel at a new career* — and then explicitly lists which features were added on top of the original storyboard: quizzes, games, and a credit system under "Practice"; Mentoring added "to guide users more closely" and as a potential monetization path; Blog added "to keep users interested, logged in," and go deeper than lessons; Events added for networking. Every one of those — Learn, Quizzes, Game, Credits/Wallet, Mentoring, Blog, Events — is a real, reachable section in the shipped app. **This is strong, direct evidence that the shipped app's scope matches the design process's own documented intent**, not scope creep or drift.

**What's still not directly inspected:** the FigJam board's sticky-note-level content (guest view still can't zoom, only pan). But the Sprint Summary deck is itself a synthesis of that FigJam work, written in enough detail (the HMW-questions-then-voting process, the specific feature rationale above) that it corroborates the FigJam structure rather than leaving it an open question. I'd call this closed out for the purposes of a launch decision — going further would mean literally reading individual sticky notes, which wouldn't change the verdict.

---

## 6. Tone, Branding, and Accessibility — spot-checked against the Brief

- **Tone:** confirmed live in the career-quiz results screen — "Where you're already strong" / "Worth building up," never pass/fail framing, matching the Brief's tone-by-context table.
- **Accessibility as a brand pillar:** live-tested this pass — instant language switching (English → Português), captions + transcript on video lessons, read-aloud with a visible status banner, high-contrast mode's root-cause fix, and a visible keyboard-focus ring on the marketing site's nav (spot-checked via Tab key). All working as designed, with the one caveat in B1 above.
- **Success Criteria's two explicit callouts:** both directly verified live — the custom on-brand 404 page (`Esta página ainda não existe`, tone-matched copy, works in the current UI language), and hands-on confirmation of the accessibility features WCAG 2.1 AA calls for (focus visibility, text alternatives via captions/transcripts, language-of-page changes with the switcher).
- **Already-known, still-open content gap (not new):** `DECISIONS.md` already discloses that `CareerPath`, `Quiz`, `Mentor`, and `EventItem` content remains English-only even after the language-switching architecture fix. Confirmed live this pass: the career-path name "Software Engineering" stayed in English on an otherwise fully-Portuguese Home dashboard, and Wallet transaction history topic titles (from seed data) did too. Note this is narrower than a blanket i18n failure — Learning-topic titles and lesson content in `Learn` *do* translate correctly (confirmed live: "Como a Pesquisa com Usuários Realmente Funciona," etc.), so the gap is specifically confined to the content types `DECISIONS.md` already named.

---

## 7. Prioritized checklist

**Must-fix before certifying launch-ready**
- [ ] B1 — hardcoded `"done"` string in the progress ring (`src/app/app/page.tsx:560`)
- [ ] B2 — 100% / "0 of 3 done" contradiction on the topic-detail screen (`src/components/app/learn/topic-detail.tsx:30`)
- [ ] B3 — hardcoded `"Continue where you left off"` on the desktop Home card (`src/app/app/page.tsx:377`) — found Sept 1, added to the fix prompt

**Resolved September 1, 2026 (were "your call" items)**
- [x] Settings: Isabela chose to keep the clean redirect; the Brief's Scope of Work wording updated to match (Section 2)
- [x] D1 — Newsreader retired from the library; typography slide's title, subtitle, and paragraph rewritten and synced to both Figma files (Section 4)

**Fixed September 1, 2026**
- [x] D2 — added the `--ds-radius-card` token end to end; all 20 hardcoded `rounded-3xl` call sites now use it
- [x] D3 — `Button` and `BotaoLink` both gained a real `pill` prop; `not-found.tsx` converted as a working example
- [x] D4 — the "Actions & state" slide in both Figma files now draws all six buttons as true pills, matching the shipped app
- [x] Full 13-slide text-content parity check between the Deck and the Design file — no further divergence found

**Already known, still open (re-confirmed, not new)**
- [ ] `CareerPath` / `Quiz` / `Mentor` / `EventItem` content stays English-only across language switches (per `DECISIONS.md`)

**Coverage — resolved**
- [x] Design Sprint Summary deck — fully reviewed, all 12 slides; corroborates the FigJam structure and the shipped app's scope (Section 5)
- FigJam sticky-note-level content is still not directly inspected (guest view can't zoom), but the Sprint Summary deck's detail is enough to close this out for launch purposes

---

## 8. Methodology / what was checked

- Full read of the 13-page Design Brief; `AGENTS.md`, `PROMPT.md`, `DECISIONS.md`, `PROXIMOS-PASSOS.md`, `design-system.json`.
- Full read of the Aug 28 QA report and its Claude Code fix prompt, used as the baseline for Section 2.
- Source-level review of ~20 files covering the header, wallet, home dashboard, accessibility system, learn/lesson screens, notifications, settings redirect, 404 page, button component, and design tokens.
- Live click-through of the deployed app: marketing site → login → career quiz (all 5 questions) → results screen → Home dashboard → language switcher (English → Português) → Wallet/Credits → Learn topics list → topic detail → lesson formats (video with captions/transcript) → 404 → keyboard-focus spot check.
- Full read of all 13 slides of the Figma design-system library, cross-referenced against the live token file and components; discovered the library exists as two separate, non-syncing Figma files (a Deck and a Design file) sharing the same name — direct edits made to both (button-shape and typography corrections), verified with screenshots and a full 13-slide text-content diff between the two files.
- Full read of all 12 slides of the Design Sprint Summary deck (access granted September 1); Workshop FigJam board reviewed structurally as a guest viewer (sticky-note-level detail still not directly accessible, see Section 5).
- Code fixes applied directly to the repository via the connected device (card-radius token pipeline, Button/BotaoLink pill variant), staged, edited, and committed back to `C:\Users\isabe\Documents\CORTEX APP`.
- Design Brief's canonical Notion source updated directly (Scope of Work → Settings wording) to match the shipped redirect decision.
