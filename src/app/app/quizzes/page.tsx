"use client"

import { useState } from "react"
import Link from "next/link"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { EstadoVazio } from "@/components/ui"
import { useSite } from "@/content/site"
import { tintaDaTrilha } from "@/lib/career-path-color"
import { totalCredits } from "@/lib/progress"
import { useDados } from "@/lib/store"
import type { Level } from "@/lib/types"

const NIVEIS: Level[] = ["easy", "medium", "advanced"]

export default function PaginaQuizzes() {
  const { dados } = useDados()
  const { sistema } = useSite()
  const copy = sistema.quizzes
  const creditos = totalCredits(dados)
  const [nivel, setNivel] = useState<Level>("easy")

  const quizzesDoNivel = dados.quizzes.filter((q) => q.level === nivel)

  return (
    <>
      <CabecalhoPagina
        titulo={copy.titulo}
        descricao={copy.descricao}
        acoes={
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]"
            style={{ background: "var(--ds-mint)", color: "#0F5C43" }}
          >
            <Icone nome="dinheiro" className="size-3.5" />
            {copy.creditos.replace("{n}", String(creditos))}
          </span>
        }
      />

      {dados.quizzes.length === 0 ? (
        <EstadoVazio icone={<Icone nome="quebra-cabeca" />} titulo={sistema.vazio.titulo} />
      ) : (
        <>
          <div className="mb-4 flex border-b border-ink">
            {NIVEIS.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setNivel(n)}
                className="flex h-[52px] flex-1 flex-col items-center justify-center gap-2"
              >
                <span className={`text-[15px] font-semibold ${nivel === n ? "text-ink" : "text-muted"}`}>
                  {copy.nivel[n]}
                </span>
                <div className={`h-[3px] w-full rounded-full ${nivel === n ? "bg-ink" : "bg-transparent"}`} />
              </button>
            ))}
          </div>

          {quizzesDoNivel.length === 0 ? (
            <p className="px-1 text-sm text-muted">{copy.semResultados}</p>
          ) : (
            <div className="grid gap-4 lg:grid-cols-3">
              {quizzesDoNivel.map((quiz) => {
                const topico = dados.topics.find((t) => t.id === quiz.topicId)
                const tinta = topico ? tintaDaTrilha(dados.careerPaths, topico.careerPathId) : "var(--ds-lavender)"

                return (
                  <div
                    key={quiz.id}
                    className="flex flex-col gap-3 rounded-3xl bg-surface p-4 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]"
                  >
                    <span
                      className="flex size-11 shrink-0 items-center justify-center rounded-xl"
                      style={{ background: tinta }}
                    >
                      <Icone nome="quebra-cabeca" className="size-6" style={{ color: "#000000" }} />
                    </span>
                    <div className="flex-1">
                      <p className="text-[18px] leading-[26px] font-semibold text-ink">{quiz.title}</p>
                      <p className="text-base text-muted">
                        {topico?.title ? `${topico.title} · ` : ""}
                        {copy.perguntas.replace("{n}", String(quiz.questions.length))}
                      </p>
                    </div>
                    <Link
                      href={`/app/quizzes/${quiz.id}`}
                      className="flex min-h-[52px] items-center justify-center rounded-xl bg-ink text-[15px] font-semibold text-canvas"
                    >
                      {copy.comecar}
                    </Link>
                  </div>
                )
              })}
            </div>
          )}
        </>
      )}
    </>
  )
}
