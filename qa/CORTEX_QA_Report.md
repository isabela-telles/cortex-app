# Cortex — QA & Design Bug Report

**Site tested:** https://cortex-app-ivory.vercel.app/
**Repo:** `CORTEX APP` (Next.js, local copy on your machine)
**Date:** August 28, 2026
**Method:** Live testing in a browser against the deployed site, cross-checked against the actual source code (not guesswork — every item below points at a real file and line).

---

## How to read this

Each item has a **Verdict**:

- 🔴 **Confirmed bug** — reproduced and root-caused in the code.
- 🟡 **Design inconsistency** — nothing is "broken," but it doesn't match the rest of the system or reads poorly.
- 🟢 **Works as coded** — I could not reproduce a problem; noted so no one burns time chasing a ghost.
- ⚪ **Non-functional by design (not wired up)** — the control exists and saves a preference, but nothing in the app actually reads that preference yet.

---

## 1. Your items, one by one

### 1.1 Home/Dashboard — white top bar + black line

**Verdict:** 🔴 Confirmed bug (easy fix) + 🟡 design inconsistency

You're right on both counts. The sticky header is styled as:

```
components/app/barra-superior.tsx (line 63)
className="fio-base sticky top-0 z-30 ... border-b border-ink bg-canvas/80 backdrop-blur-md ..."
```

- `border-ink` resolves to a **literal pure black `#000000`**, 1px, across the full width of the header (`design-system.json` sets `"ink": "#000000"`). That's your "black line."
- `bg-canvas/80` washes the header in solid white (`"canvas": "#FFFFFF"`) at 80% opacity, sitting directly on top of the soft lavender/blue/mint gradient mesh (`.malha-cortex` in `src/app/globals.css`) that's used as the background for the *entire rest of the app frame*. That flat white slab against the colorful mesh is your "white bar."

The app already has a softer token for exactly this purpose — `border-hairline` (`#E7E8EA`, a near-invisible light gray) — used everywhere else in the app for dividers. The header is the one place still using the harsh `border-ink`.

**Suggested fix:** swap `border-b border-ink` → `border-b border-hairline` (or drop the border entirely and rely on the existing `.fio-base` inset shadow, which is already designed to do this job more subtly). Separately, consider giving the header a background that reads as "floating over the mesh" rather than "a solid white shelf" — e.g. a lighter blur/opacity, or letting the mesh gradient show through.

### 1.2 Colorful bubbles (credits pill, avatar) — add shadow to make them pop

**Verdict:** 🔴 Confirmed — you're right, and it's a one-line-per-element fix.

Both elements currently have **zero elevation styling**:

```
components/app/barra-superior.tsx
Credits pill (desktop, line 149-156): style={{ background: "#A5FFDD" }}   — no shadow class
Avatar circle (line 161-168):          style={{ background: "#E0AFFF" }}  — no shadow class
```

Compare that to virtually every card elsewhere in the app (dashboard tiles, banners, the Credits balance card, etc.), which all use the same soft shadow:
```
shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]
```
Adding that same shadow utility to the credits pill and the avatar circle (mobile and desktop versions of both) will make them "pop" exactly as you described, and make them consistent with the rest of the design system instead of the odd flat exception.

### 1.3 Language options — not working

**Verdict:** 🔴 Confirmed bug — and it's a real gap, not a quick CSS fix.

```
src/lib/acessibilidade.ts, function aplicar() (line 45-54)
raiz.lang = prefs.idioma   // ← this is the ONLY thing "language" does
```

Picking English / Português / Español only changes the `<html lang="...">` attribute, which affects screen-reader pronunciation — it does **not** change any visible text. There is no translation layer anywhere in the codebase: all copy lives hardcoded in English in `src/content/site.ts` (confirmed — no `pt`/`es` string tables exist anywhere in the repo). The code's own comment says as much: *"mesmo sem o app ter tradução"* ("even though the app has no translation").

**This is the biggest item on this list** — it's not a bug fix, it's a missing feature. Either (a) build real i18n (string tables per language + a way to select the active one when rendering `sistema`/`entrada`/etc. from `content/site.ts`), or (b) be upfront in the UI that only English content exists today and the selector currently only affects accessibility/pronunciation (e.g., rename it or add a note), so it stops looking broken.

### 1.4 Accessibility panel — full results

I tested all six controls in `components/app/painel-acessibilidade.tsx` individually, both in the code and live.

| Control | Verdict | What's actually happening |
|---|---|---|
| **High contrast** | 🔴 Confirmed bug, root cause found | See 1.4a below — a genuine, precisely-diagnosed conflict. |
| **Text size** (Small/Default/Large/Extra) | 🟢 Works | `data-tamanho-texto` really does drive `font-size` on `<html>` in `globals.css`. Confirmed correct. |
| **Reduce motion** | 🟢 Works | `data-reduzir-movimento="true"` really does kill animations/transitions app-wide (`globals.css` line 97-104). Confirmed correct. |
| **Captions on by default** | ⚪ Saved but does nothing | Preference is written to `localStorage` and set as `data-legendas` on `<html>` — but **nothing in the codebase ever reads it.** No video/caption component checks this flag anywhere. |
| **Read aloud** | ⚪ Saved but does nothing | Same story: `data-ler-em-voz-alta` is set and immediately ignored everywhere else. No "speaker" icon or read-aloud feature exists yet to gate on it. |
| **Language** | 🔴 Confirmed bug | Covered in 1.3. |

#### 1.4a High contrast — root cause

This is worth spelling out because it's a genuinely subtle bug, and the fix needs to happen in a specific place:

```
src/app/layout.tsx (line 37-46)
const vars = toCssVars(designSystem) as React.CSSProperties
<html ... style={vars} ...>
```

`vars` includes `--ds-hairline` and `--ds-ink-muted`, set as an **inline style** directly on `<html>`.

```
src/app/globals.css (line 107-110)
html[data-alto-contraste="true"] {
  --ds-hairline: #8a8f98;
  --ds-ink-muted: color-mix(in srgb, var(--ds-ink) 78%, var(--ds-canvas));
}
```

This stylesheet rule targets the **same element** and the **same two custom properties**. In CSS, an inline `style` attribute always wins over a stylesheet rule, no matter how specific the selector is (short of `!important`). So toggling "High contrast" on flips `data-alto-contraste` to `true` exactly as intended, but the CSS meant to react to it is permanently shadowed by the inline style block that's already sitting on the same tag — the toggle is functionally inert. That's exactly why you can't see any difference: **there isn't one.**

Two things need to happen: (1) fix the cascade conflict (e.g. apply the design-system vars via a class/`<style>` tag instead of the `style` attribute, or have the accessibility hook set `--ds-hairline`/`--ds-ink-muted` directly via inline style when contrast is on, so it wins the same way), and (2) once it's actually wired up, make "high contrast" mean something stronger than a slightly darker hairline and muted-text color — real high-contrast mode typically means much higher text/background contrast, heavier borders, and no low-opacity/blur effects.

### 1.5 Notifications — "Mark all as read" not working

**Verdict:** 🟢 Works in code, with two real caveats worth acting on.

I read both places this button lives — the mobile bottom sheet (`components/app/painel-notificacoes.tsx`) and the desktop right-rail widget (`src/app/app/page.tsx`, lines 427-433) — and both call the same shared handler in `src/lib/notificacoes.ts`. I then triggered that exact button programmatically and confirmed: it correctly writes to `localStorage`, the unread bell badge disappears, and unread items lose their bold styling/dot — in both locations, immediately.

Two things to flag anyway:

1. **Check whether the live site is running the latest code.** `src/lib/notificacoes.ts` was modified today (Aug 28), and its own in-code comment describes fixing *exactly this symptom* — the bell's unread count getting permanently stuck because the "read" state used to live in separate component state instead of a shared store. If you tested this on the live Vercel URL before that fix was deployed, you'd have seen precisely what you described. **Confirm this change is committed and pushed, and that Vercel has redeployed from the latest commit** — that alone may resolve this.
2. **Even when it works, there's no real feedback.** Marking as read doesn't remove items from the list or show any confirmation — it only drops the bold weight and a small unread dot. That's subtle enough that a person could reasonably click it and assume nothing happened. Worth adding a small visible confirmation (a brief toast, or a fade transition) regardless of the above.

*(Note on how I tested this: I hit some flakiness in my own browser-automation tooling this session — simulated clicks intermittently failed to register at all after I resized the test viewport. I confirmed that was a tooling artifact, not an app problem, by watching for raw click/pointer events at the browser level and by triggering the real button handler directly and checking the resulting state. I'm flagging this so you know the "works in code" verdict is solid, not just a hopeful read of the source.)*

### 1.6 Middle section — "Portfolio Reviews Live" carousel doesn't advance

**Verdict:** 🔴 Confirmed — partially works, but not the way you'd expect.

This is the dashboard's hero banner (`src/app/app/page.tsx`, the `banners` array and `bannerAtivo` logic, lines 73-107 and 190-309). It rotates through up to three real cards: an event you're registered for, the newest blog post, and your weekly quiz status.

- Navigation only exists as **tiny dots** (6px inactive, 20px active) — there is no arrow, no swipe gesture, nothing that reads as "there's more here, click to advance." Easy to miss entirely.
- There is genuinely **no auto-advance**. I checked for a timer (`setInterval`/`useEffect`) driving `bannerIndex` forward — it doesn't exist. `setBannerIndex` is only ever called from a dot's `onClick`. So "it doesn't move on its own" isn't a bug in the sense of something broken — it was simply never built to auto-rotate.
- There's also an inconsistency between mobile and desktop: on mobile this whole banner section is hidden until you've completed the career quiz; on desktop it's always shown regardless. So depending on account state, the same feature can appear or vanish between breakpoints.

**Suggested fix:** add a `setInterval`-driven auto-advance (respecting the "Reduce motion" preference — pause it when that's on), and give the dots real affordance (bigger hit targets, or add prev/next arrows) so manual navigation is discoverable. Also decide whether this section should require a chosen career path on both breakpoints, and make mobile/desktop match.

### 1.7 Card color against the gradient background (Credits balance + "any other application of that color")

**Verdict:** 🟡 Design inconsistency — and it's systemic, not a one-off.

Here's the mechanism: the page background used behind the whole app frame (`.malha-cortex` in `src/app/globals.css`, lines 526-536) is a soft mesh gradient built from exactly three colors:

- lavender `rgba(224,175,255,…)` → **`#E0AFFF`**
- sky blue `rgba(180,224,255,…)` → **`#B4E0FF`**
- mint `rgba(165,255,221,…)` → **`#A5FFDD`**

Several *solid, opaque* cards throughout the app are filled with those **exact same hex values**, flat:

- The dashboard hero/quiz banner — `bg-[#E0AFFF]` (`app/app/page.tsx`)
- The Credits "Balance" card you flagged — `bg-[#E0AFFF]` (`app/app/wallet/page.tsx`, line 49)
- The four dashboard recommendation tiles (Learning/Quizzes/Mentoring/Credits) — tints `#E0AFFF`, `#B4E0FF`, `#A5FFDD`, `#EDE3FF` (`app/app/page.tsx`, lines 118-160)
- Notification icon chips — same tint set (`lib/notificacoes.ts`)
- The mobile "More" panel tiles — same tint set again (`components/app/painel-mais.tsx`)

Because a card is filled with the *identical hue* to the translucent blob already glowing behind it, it doesn't read as a distinct surface sitting on the background — it reads as a denser patch of the same wash, and depending on which part of the mesh (lavender/blue/mint-leaning) happens to be behind or around a given card, the combination can look mismatched. That's very likely what's registering as "strange" to you.

**Suggested fix:** either (a) shift the card fills a few steps away from the exact mesh colors (darker/more saturated versions of the same hues, so they read as intentional accents rather than "more background"), or (b) give these cards a subtle border/shadow (tying back into 1.2) so they separate visually from the mesh regardless of hue overlap. I'd lean toward doing both.

---

## 2. Page-by-page sweep

I navigated every route reachable from the main nav plus the "More" panel and checked each for obvious breakage (crashes, placeholder text, dead content). All of the following rendered correctly with real, populated content — no additional bugs found on these:

Home/Dashboard · Learn · Quizzes · Mentoring · Blog · Events · Credits/Wallet · Progress · Game · UX Challenge

One minor item found along the way:

**`/app/settings` is an orphaned dead-end page.** It renders only "Nothing to configure here yet." and isn't linked from anywhere in the app's navigation (confirmed against `src/lib/nav.ts` and `painel-mais.tsx`) — the avatar in the top bar was deliberately made a non-link specifically *because* this page was emptied out (there's a code comment saying so). Not urgent, but worth deciding: either remove the route, redirect it somewhere, or put something there.

Deeper flows I did **not** click all the way through in this pass (quiz-taking, mentor booking/payment, event registration, individual lesson pages, the career quiz) rendered their entry screens correctly; a full click-through of every step of every flow was out of scope for this pass given the volume of pages, but nothing at the surface level flagged as broken.

---

## 3. Summary checklist for whoever fixes this

| # | Item | Severity | Fix effort |
|---|---|---|---|
| 1 | Header `border-ink` → black line, `bg-canvas/80` → white bar | High (visual, every page) | Trivial |
| 2 | No shadow on credits pill / avatar bubble | Medium | Trivial |
| 3 | Language selector doesn't translate anything (no i18n exists) | High | Large |
| 4 | High-contrast toggle is a no-op (inline-style cascade conflict) | High (accessibility) | Small–Medium |
| 5 | Captions / Read-aloud toggles save a preference nothing reads | Medium (accessibility) | Medium (needs the actual features, not just wiring) |
| 6 | "Mark all as read" — confirm latest fix is deployed; add feedback | Low–Medium | Trivial–Small |
| 7 | Dashboard banner: no auto-advance, poor discoverability, mobile/desktop mismatch | Medium | Small |
| 8 | Flat cards reuse exact background-mesh hues (Credits balance + others) | Medium (visual polish) | Small–Medium |
| 9 | `/app/settings` orphaned stub page | Low | Trivial |
