/**
 * The product's data model.
 *
 * Cortex helps a busy teacher learn a new field, one short session at a time.
 * Six of these types are content the product ships with: CareerPath, Topic,
 * Quiz, Article, and Mentor never get created or edited from inside the app,
 * because nothing in the brief asks a teacher to author them. QuizAttempt,
 * CareerQuizResult, and TopicProgress are the three a person actually
 * produces by using the app.
 */

import type { Idioma } from "./acessibilidade"

/** One string, once per UI language `usePreferenciasDeAcessibilidade` supports. */
export type Texto = Record<Idioma, string>

export type Level = "easy" | "medium" | "advanced"

export type ReviewFormat = "video" | "photo" | "flashcard" | "scenario"

export type QuizMode = "practice" | "weekly" | "game"

export type SelfRating = "easy" | "okay" | "tough"

export type ArticleCategory = "path" | "interview" | "story"

export type CareerPath = {
  id: string
  name: string
  summary: string
  whatYoullLearn: string
}

/** Same idea as `TopicSeed`, for `CareerPath`: name, summary, and whatYoullLearn are localized, the id isn't. */
export type CareerPathSeed = {
  id: string
  name: Texto
  summary: Texto
  whatYoullLearn: Texto
}

export type Flashcard = {
  front: string
  back: string
}

export type Topic = {
  id: string
  title: string
  careerPathId: string
  level: Level
  summary: string
  content: string
  reviewFormats: ReviewFormat[]
  videoNote: string
  photoNote: string
  photoUrl?: string
  videoUrl?: string
  flashcards: Flashcard[]
  scenario: string
}

/** `Flashcard`, before a language has been picked: one `Texto` per side instead of one string. */
export type FlashcardSeed = {
  front: Texto
  back: Texto
}

/**
 * The authored, not-yet-localized shape of a `Topic`.
 *
 * Everything a person actually reads (title, summary, lesson body, review-
 * format captions, flashcards, scenario) is a `Texto` — one string per
 * language. Everything else (id, career path, level, which review formats
 * exist, media URLs) doesn't change with language, so it's written once here
 * instead of once per language file. `src/lib/store.ts` is the only place
 * that turns one of these into the flat `Topic` screens actually receive —
 * see `localizarTopic` in `src/lib/seed.ts`.
 */
export type TopicSeed = {
  id: string
  careerPathId: string
  level: Level
  reviewFormats: ReviewFormat[]
  photoUrl?: string
  videoUrl?: string
  title: Texto
  summary: Texto
  content: Texto
  videoNote: Texto
  photoNote: Texto
  flashcards: FlashcardSeed[]
  scenario: Texto
}

export type Question = {
  id: string
  prompt: string
  choices: string[]
  correctIndex: number
}

export type Quiz = {
  id: string
  title: string
  topicId: string
  level: Level
  questions: Question[]
}

export type QuizAttempt = {
  id: string
  quizId: string
  mode: QuizMode
  score: number
  selfRating: SelfRating | null
  opponentName: string
  creditsEarned: number
  completedAt: string
}

export type CareerQuizResult = {
  id: string
  strengths: string[]
  weaknesses: string[]
  recommendedPathIds: string[]
  chosenPathId: string
  completedAt: string
}

export type TopicProgress = {
  id: string
  topicId: string
  completedAt: string
}

export type Article = {
  id: string
  title: string
  category: ArticleCategory
  excerpt: string
  body: string
  author: string
  publishedAt: string
  imageUrl: string
}

/** Same idea as `TopicSeed`, for `Article`: title, excerpt, and body are localized, the rest isn't. */
export type ArticleSeed = {
  id: string
  category: ArticleCategory
  author: string
  publishedAt: string
  imageUrl: string
  title: Texto
  excerpt: Texto
  body: Texto
}

export type Mentor = {
  id: string
  name: string
  role: string
  /** First-person pull-quote, shown on the mentor's profile page. */
  bio: string
  /** Already formatted for display, e.g. "4.9 · 112 reviews". */
  rating: string
  /** Card price, e.g. "$80". */
  price: string
  /** Same session, priced in credits instead of card. */
  credits: number
  focusPathIds: string[]
  avatarUrl: string
}

/** A booked one-to-one mentoring session. */
export type MentorBooking = {
  id: string
  mentorId: string
  dateISO: string
  timeLabel: string
  paymentMethod: "credits" | "card"
  /** Credits actually deducted. 0 when paid by card. */
  amountSpent: number
  bookedAt: string
}

export type EventItem = {
  id: string
  title: string
  description: string
  location: string
  startsAt: string
  seats: number
  imageUrl: string
  hostMentorId: string
}

/** Uma inscrição num evento. Cancelar remove o registro, não marca como cancelado. */
export type EventRegistration = {
  id: string
  eventId: string
  registeredAt: string
}

/** Compra de créditos simulada, como o resto do app: sem gateway de pagamento real por trás. */
export type CreditPurchase = {
  id: string
  amount: number
  price: string
  purchasedAt: string
}

export type Data = {
  careerPaths: CareerPath[]
  topics: Topic[]
  quizzes: Quiz[]
  quizAttempts: QuizAttempt[]
  careerQuizResults: CareerQuizResult[]
  topicProgress: TopicProgress[]
  articles: Article[]
  mentors: Mentor[]
  events: EventItem[]
  eventRegistrations: EventRegistration[]
  creditPurchases: CreditPurchase[]
  mentorBookings: MentorBooking[]
}

/**
 * The session type keeps its original shape and name on purpose: it's what
 * `src/lib/google.ts`, `src/lib/sessao-servidor.ts`, and the sign-in shell
 * already read and write, and none of those dormant-capability files gets
 * rewritten just to rename a type that Part Zero says stays as it is.
 */
export type Sessao = {
  nome: string
  email: string
  entrouEm: string
}
