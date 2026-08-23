"use client"

import { CareerQuizFlow } from "@/components/app/career-quiz/career-quiz-flow"
import { latestCareerResult } from "@/lib/progress"
import { useDados } from "@/lib/store"

export default function PaginaCareerQuiz() {
  const { dados } = useDados()
  return <CareerQuizFlow resultadoExistente={latestCareerResult(dados)} />
}
