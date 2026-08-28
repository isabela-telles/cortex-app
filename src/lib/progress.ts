import { REVIEW_THRESHOLD } from "./model"
import { paraISO, somarDias } from "./formato"
import type { CareerQuizResult, Data, Quiz, QuizAttempt, Topic } from "./types"

/**
 * Small, pure calculations shared by Home and Progress, so the two screens
 * never disagree about what a streak or a credit total means.
 */

export function totalCredits(dados: Data): number {
  const ganhos = dados.quizAttempts.reduce((soma, tentativa) => soma + tentativa.creditsEarned, 0)
  const comprados = dados.creditPurchases.reduce((soma, compra) => soma + compra.amount, 0)
  const gastos = dados.mentorBookings.reduce((soma, reserva) => soma + reserva.amountSpent, 0)
  return ganhos + comprados - gastos
}

export function latestCareerResult(dados: Data): CareerQuizResult | null {
  return dados.careerQuizResults[0] ?? null
}

export function learnedTopicIds(dados: Data): Set<string> {
  return new Set(dados.topicProgress.map((p) => p.topicId))
}

/** Every calendar date (AAAA-MM-DD) that had a quiz attempt or a topic marked learned. */
function activeDates(dados: Data): Set<string> {
  const datas = new Set<string>()
  for (const t of dados.quizAttempts) datas.add(paraISO(new Date(t.completedAt)))
  for (const p of dados.topicProgress) datas.add(paraISO(new Date(p.completedAt)))
  return datas
}

/** Consecutive days, ending today or yesterday, with at least one activity. */
export function dayStreak(dados: Data): number {
  const datas = activeDates(dados)
  if (datas.size === 0) return 0

  let cursor = paraISO(new Date())
  if (!datas.has(cursor)) {
    const ontem = somarDias(cursor, -1)
    if (!datas.has(ontem)) return 0
    cursor = ontem
  }

  let dias = 0
  while (datas.has(cursor)) {
    dias += 1
    cursor = somarDias(cursor, -1)
  }
  return dias
}

/**
 * Quizzes whose most recent attempt scored below the review threshold,
 * paired with the topic they belong to. Surfaced on Home and Progress as
 * "worth a second look."
 */
export function topicsNeedingReview(dados: Data): Array<{ topic: Topic; quiz: Quiz; attempt: QuizAttempt }> {
  const maisRecentePorQuiz = new Map<string, QuizAttempt>()
  // quizAttempts is newest-first, so the first one seen per quiz is the latest.
  for (const tentativa of dados.quizAttempts) {
    if (!maisRecentePorQuiz.has(tentativa.quizId)) maisRecentePorQuiz.set(tentativa.quizId, tentativa)
  }

  const resultado: Array<{ topic: Topic; quiz: Quiz; attempt: QuizAttempt }> = []
  for (const [quizId, tentativa] of maisRecentePorQuiz) {
    if (tentativa.score >= REVIEW_THRESHOLD) continue
    const quiz = dados.quizzes.find((q) => q.id === quizId)
    if (!quiz) continue
    const topic = dados.topics.find((t) => t.id === quiz.topicId)
    if (!topic) continue
    resultado.push({ topic, quiz, attempt: tentativa })
  }
  return resultado
}

/** Has a "weekly" quiz already been taken in the last 7 days? */
export function weeklyQuizDoneThisWeek(dados: Data): boolean {
  const limite = somarDias(paraISO(new Date()), -6)
  return dados.quizAttempts.some(
    (t) => t.mode === "weekly" && paraISO(new Date(t.completedAt)) >= limite
  )
}
