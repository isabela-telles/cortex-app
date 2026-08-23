"use client"

import { useState } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Icone } from "@/components/app/icone"
import { Button, Card, CardConteudo, Confirmar } from "@/components/ui"
import { sistema } from "@/content/site"
import { cn } from "@/lib/cn"
import { REVIEW_THRESHOLD } from "@/lib/model"
import { useDados } from "@/lib/store"
import type { QuizMode, SelfRating } from "@/lib/types"

const copy = sistema.quizzes.tentar
const copyResult = sistema.quizzes.resultado

type Props = {
  quizId: string
  mode: QuizMode
  opponentName?: string
  voltarHref: string
}

export function QuizTaking({ quizId, mode, opponentName, voltarHref }: Props) {
  const { dados, submitQuizAttempt } = useDados()
  const quiz = dados.quizzes.find((q) => q.id === quizId)
  const [indice, setIndice] = useState(0)
  const [acertos, setAcertos] = useState(0)
  const [saindo, setSaindo] = useState(false)
  const [resultado, setResultado] = useState<{ score: number; creditsEarned: number } | null>(null)
  const [autoavaliacao, setAutoavaliacao] = useState<SelfRating | null>(null)

  if (!quiz) notFound()

  const pergunta = quiz.questions[indice]

  function responder(escolhaIndex: number) {
    const certa = escolhaIndex === pergunta.correctIndex
    const novosAcertos = certa ? acertos + 1 : acertos

    if (indice + 1 < quiz!.questions.length) {
      setAcertos(novosAcertos)
      setIndice(indice + 1)
      return
    }

    const score = Math.round((novosAcertos / quiz!.questions.length) * 100)
    const tentativa = submitQuizAttempt({
      quizId: quiz!.id,
      mode,
      score,
      selfRating: null,
      opponentName,
    })
    setResultado({ score: tentativa.score, creditsEarned: tentativa.creditsEarned })
  }

  function escolherAutoavaliacao(nota: SelfRating) {
    setAutoavaliacao(nota)
  }

  if (resultado) {
    const precisaRevisar = resultado.score < REVIEW_THRESHOLD

    return (
      <Card className="mx-auto max-w-xl">
        <CardConteudo className="flex flex-col items-center gap-4 py-9 text-center">
          <span
            className={cn(
              "flex size-12 items-center justify-center rounded-full border",
              resultado.score >= REVIEW_THRESHOLD
                ? "superficie-elevada border-hairline text-success"
                : "border-warning/30 bg-warning/10 text-warning"
            )}
          >
            <Icone nome={resultado.score >= REVIEW_THRESHOLD ? "check" : "alerta"} className="size-5" />
          </span>

          <h2 className="font-display text-lg text-ink">
            {mode === "game" ? sistema.game.resultado.desafioTitulo : copyResult.titulo}
          </h2>
          {mode === "game" && opponentName && (
            <p className="text-[13px] text-muted">
              {sistema.game.resultado.contra.replace("{nome}", opponentName)}
            </p>
          )}
          <p className="text-sm text-muted">
            {copyResult.acertou
              .replace("{certas}", String(Math.round((resultado.score / 100) * quiz.questions.length)))
              .replace("{total}", String(quiz.questions.length))}
          </p>
          <p className="text-sm font-medium text-primary">
            {copyResult.creditos.replace("{n}", String(resultado.creditsEarned))}
          </p>

          {!autoavaliacao ? (
            <div className="mt-2 flex flex-col items-center gap-2.5">
              <p className="text-[13px] text-muted">{copyResult.autoavaliacao}</p>
              <div className="flex gap-2">
                <Button variante="secundaria" tamanho="sm" onClick={() => escolherAutoavaliacao("easy")}>
                  {copyResult.easy}
                </Button>
                <Button variante="secundaria" tamanho="sm" onClick={() => escolherAutoavaliacao("okay")}>
                  {copyResult.okay}
                </Button>
                <Button variante="secundaria" tamanho="sm" onClick={() => escolherAutoavaliacao("tough")}>
                  {copyResult.tough}
                </Button>
              </div>
            </div>
          ) : precisaRevisar ? (
            <p className="mt-1 max-w-sm text-[13px] leading-relaxed text-warning">
              {copyResult.revisarAviso}
            </p>
          ) : null}

          <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={voltarHref}
              className="preenchimento-acao inline-flex h-11 items-center gap-2 rounded-ds px-4 text-sm font-medium text-primary-ink transition-[filter] duration-150 hover:brightness-[1.08]"
            >
              {copyResult.voltar}
            </Link>
            <Link
              href="/app/progress"
              className="superficie inline-flex h-11 items-center gap-2 rounded-ds border border-hairline px-4 text-sm font-medium text-ink transition-colors hover:bg-elevated"
            >
              {copyResult.verProgresso}
            </Link>
          </div>
        </CardConteudo>
      </Card>
    )
  }

  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-3">
        <p role="status" className="text-[13px] font-medium text-muted">
          {copy.progresso.replace("{atual}", String(indice + 1)).replace("{total}", String(quiz.questions.length))}
        </p>
        <button
          type="button"
          onClick={() => setSaindo(true)}
          className="text-[13px] text-muted transition-colors hover:text-ink"
        >
          {copy.sair}
        </button>
      </div>

      <Card className="mx-auto max-w-xl">
        <CardConteudo className="flex flex-col gap-5 py-8">
          <h2 className="font-display text-lg text-ink">{pergunta.prompt}</h2>
          <div className="flex flex-col gap-2.5">
            {pergunta.choices.map((escolha, i) => (
              <button
                key={escolha}
                type="button"
                onClick={() => responder(i)}
                className="superficie flex min-h-14 items-center rounded-ds-surface border border-hairline px-4 py-3 text-left text-sm text-ink transition-colors duration-150 hover:border-primary/40 hover:bg-elevated"
              >
                {escolha}
              </button>
            ))}
          </div>
        </CardConteudo>
      </Card>

      <Confirmar
        aberto={saindo}
        titulo={copy.confirmarSaidaTitulo}
        texto={copy.confirmarSaidaTexto}
        rotuloConfirmar={copy.confirmarSaidaAcao}
        aoConfirmar={() => {
          window.location.href = voltarHref
        }}
        aoCancelar={() => setSaindo(false)}
      />
    </>
  )
}
