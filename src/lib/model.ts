/**
 * Where the shape of every screen is declared once, so no component hardcodes
 * a state name or a record's meaning.
 *
 * None of Cortex's records move through a named workflow: a topic is either
 * marked learned or it isn't (a `TopicProgress` row exists or it doesn't),
 * and `level` is a fixed category, not a stage a record travels through. So
 * there's no `ETAPAS`-style open list here, on purpose: inventing one would
 * be exactly the mistake this file exists to prevent.
 */

export const LEVELS = ["easy", "medium", "advanced"] as const

export const REVIEW_FORMATS = ["video", "photo", "flashcard", "scenario"] as const

export const QUIZ_MODES = ["practice", "weekly", "game"] as const

export const SELF_RATINGS = ["easy", "okay", "tough"] as const

export const ARTICLE_CATEGORIES = ["path", "interview", "story"] as const

/** Below this score (out of 100), a topic is flagged for review on Progress. */
export const REVIEW_THRESHOLD = 70

/** Fixed credit awards, one per quiz mode. No pricing engine, just a table. */
export const CREDITS_BY_MODE: Record<(typeof QUIZ_MODES)[number], number> = {
  practice: 10,
  weekly: 15,
  game: 20,
}

/**
 * Screen shapes, chosen in STEP 5 and recorded here so the reasoning lives
 * next to the code it explains, not only in DECISIONS.md.
 *
 *   Home              action queue, large cards, one action each
 *   Career Quiz       short multi-step form, one question per screen
 *   Learn / Quizzes / Blog   short list, no search or filter
 *   Topic detail      single screen, tabs for the review formats that exist
 *   Quiz taking       one question per screen, reused by Game mode
 *   Progress          stat tiles (dl/dt/dd), no chart
 *   Mentoring         card gallery, plus a short interest form
 */
