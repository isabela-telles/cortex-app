"use client"

import { useState } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Icone } from "@/components/app/icone"
import { Button, Confirmar } from "@/components/ui"
import { useSite } from "@/content/site"
import { CARTAO_DESTAQUE_BG, CARTAO_DESTAQUE_BORDA } from "@/lib/career-path-color"
import { REVIEW_THRESHOLD } from "@/lib/model"
import { totalCredits } from "@/lib/progress"
import { useDados } from "@/lib/store"
import type { QuizMode, SelfRating } from "@/lib/types"

const AVANCO_MS = 1200

type Props = {
  quizId: string
  mode: QuizMode
  opponentName?: string
  voltarHref: string
}

export function QuizTaking({ quizId, mode, opponentName, voltarHref }: Props) {
  const { dados, submitQuizAttempt } = useDados()
  const { sistema } = useSite()
  const copy = sistema.quizzes.tentar
  const copyResult = sistema.quizzes.resultado
  const quiz = dados.quizzes.find((q) => q.id === quizId)
  const [indice, setIndice] = useState(0)
  const [acertos, setAcertos] = useState(0)
  const [saindo, setSaindo] = useState(false)
  const [escolha, setEscolha] = useState<number | null>(null)
  const [revelado, setRevelado] = useState(false)
  const [resultado, setResultado] = useState<{ score: number; creditsEarned: number } | null>(null)
  const [autoavaliacao, setAutoavaliacao] = useState<SelfRating | null>(null)

  if (!quiz) notFound()

  const pergunta = quiz.questions[indice]

  function escolher(escolhaIndex: number) {
    if (revelado) return
    setEscolha(escolhaIndex)
    setRevelado(true)

    const certa = escolhaIndex === pergunta.correctIndex
    const novosAcertos = certa ? acertos + 1 : acertos

    window.setTimeout(() => {
      if (indice + 1 < quiz!.questions.length) {
        setAcertos(novosAcertos)
        setIndice(indice + 1)
        setEscolha(null)
        setRevelado(false)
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
    }, AVANCO_MS)
  }

  function escolherAutoavaliacao(nota: SelfRating) {
    setAutoavaliacao(nota)
  }

  if (resultado) {
    const precisaRevisar = resultado.score < REVIEW_THRESHOLD
    const acertosTexto = Math.round((resultado.score / 100) * quiz.questions.length)
    const saldo = totalCredits(dados)

    return (
      <div className="mx-auto flex max-w-xl flex-col gap-5">
        <div
          className={`flex flex-col gap-1.5 rounded-3xl p-6 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)] ${CARTAO_DESTAQUE_BORDA} ${CARTAO_DESTAQUE_BG}`}
        >
          <span className="text-[13px] font-semibold tracking-[0.06em] text-subtle uppercase">
            {mode === "game" && opponentName
              ? sistema.game.resultado.desafioTitulo
              : copyResult.tituloCompleto}
          </span>
          <span className="text-[34px] leading-[42px] font-bold text-ink">
            {copyResult.acertou.replace("{certas}", String(acertosTexto)).replace("{total}", String(quiz.questions.length))}
          </span>
          <span className="text-[17px] leading-[26px]" style={{ color: "#3D4250" }}>
            {mode === "game" && opponentName
              ? sistema.game.resultado.contra.replace("{nome}", opponentName)
              : resultado.score === 100
                ? copyResult.limpo
                : copyResult.solido}
          </span>
        </div>

        <div className="flex gap-3">
          <div className="flex flex-1 flex-col gap-1 rounded-3xl bg-elevated p-4">
            <span className="text-[13px] font-semibold text-muted">{copyResult.creditosGanhos}</span>
            <span className="text-[28px] leading-[34px] font-bold text-success">+{resultado.creditsEarned}</span>
          </div>
          <div className="flex flex-1 flex-col gap-1 rounded-3xl bg-elevated p-4">
            <span className="text-[13px] font-semibold text-muted">{copyResult.precisao}</span>
            <span className="text-[28px] leading-[34px] font-bold text-ink">{resultado.score}%</span>
          </div>
        </div>

        <p className="text-base leading-6 text-ink">{copyResult.saldoLinha.replace("{n}", String(saldo))}</p>

        {!autoavaliacao ? (
          <div className="flex flex-col items-start gap-2.5">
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
          <p className="max-w-sm text-[13px] leading-relaxed text-warning">{copyResult.revisarAviso}</p>
        ) : null}

        <div className="mt-2 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => {
              setIndice(0)
              setAcertos(0)
              setEscolha(null)
              setRevelado(false)
              setAutoavaliacao(null)
              setResultado(null)
            }}
            className="flex h-[52px] items-center justify-center rounded-full bg-ink text-[15px] font-semibold text-canvas"
          >
            {copyResult.jogarDeNovo}
          </button>
          <Link
            href={voltarHref}
            className="flex h-[52px] items-center justify-center rounded-full bg-surface text-[15px] font-semibold text-ink shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]"
          >
            {copyResult.voltar}
          </Link>
          <Link href="/app/progress" className="text-center text-[13px] font-medium text-muted hover:text-ink">
            {copyResult.verProgresso}
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <p role="status" className="text-[15px] font-semibold text-muted">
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

      <div className="h-2 overflow-hidden rounded-full bg-[color:var(--ds-hairline)]">
        <div
          className="h-2 rounded-full bg-ink transition-[width]"
          style={{ width: `${Math.round(((indice + 1) / quiz.questions.length) * 100)}%` }}
        />
      </div>

      <h2 className="text-[22px] leading-[30px] font-semibold text-ink">{pergunta.prompt}</h2>

      <div className="flex flex-col gap-2.5">
        {pergunta.choices.map((escolhaTexto, i) => {
          const foiEscolhida = escolha === i
          const ehCorreta = i === pergunta.correctIndex
          const mostrarComoCorreta = revelado && ehCorreta
          const mostrarComoErrada = revelado && foiEscolhida && !ehCorreta

          return (
            <button
              key={escolhaTexto}
              type="button"
              onClick={() => escolher(i)}
              disabled={revelado}
              className={`flex min-h-[60px] items-center gap-3 rounded-xl border-2 px-4 py-3.5 text-left text-base leading-6 disabled:cursor-default ${
                mostrarComoCorreta
                  ? "border-success bg-success/15 font-semibold text-ink"
                  : mostrarComoErrada
                    ? "border-danger bg-danger/15 font-semibold text-ink"
                    : "border-hairline bg-surface text-ink"
              }`}
            >
              <span className="flex-1">{escolhaTexto}</span>
              {mostrarComoCorreta && <Icone nome="check-circulo" className="size-[22px] shrink-0 text-success" />}
              {mostrarComoErrada && <Icone nome="x-circulo" className="size-[22px] shrink-0 text-danger" />}
            </button>
          )
        })}
      </div>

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
    </div>
  )
}
