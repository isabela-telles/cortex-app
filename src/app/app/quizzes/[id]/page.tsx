"use client"

import { useParams, useSearchParams } from "next/navigation"
import { QuizTaking } from "@/components/app/quizzes/quiz-taking"
import type { QuizMode } from "@/lib/types"

export default function PaginaQuiz() {
  const { id } = useParams<{ id: string }>()
  const searchParams = useSearchParams()
  const modeParam = searchParams.get("mode")
  const mode: QuizMode = modeParam === "weekly" ? "weekly" : "practice"

  return <QuizTaking quizId={id} mode={mode} voltarHref="/app/quizzes" />
}
