"use client"

import Link from "next/link"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { Card, CardConteudo, EstadoVazio } from "@/components/ui"
import { sistema } from "@/content/site"
import { tintaDaTrilha } from "@/lib/career-path-color"
import { corDoNivel } from "@/lib/nivel-color"
import { useDados } from "@/lib/store"

const copy = sistema.quizzes

export default function PaginaQuizzes() {
  const { dados } = useDados()

  return (
    <>
      <CabecalhoPagina titulo={copy.titulo} descricao={copy.descricao} />

      {dados.quizzes.length === 0 ? (
        <Card>
          <EstadoVazio icone={<Icone nome="quebra-cabeca" />} titulo={sistema.vazio.titulo} />
        </Card>
      ) : (
        <div className="flex flex-col gap-3">
          {dados.quizzes.map((quiz) => {
            const topico = dados.topics.find((t) => t.id === quiz.topicId)
            const tentativas = dados.quizAttempts.filter((a) => a.quizId === quiz.id)
            const ultima = tentativas[0]
            const tinta = topico
              ? tintaDaTrilha(dados.careerPaths, topico.careerPathId)
              : "#EDE3FF"

            return (
              <Link key={quiz.id} href={`/app/quizzes/${quiz.id}`}>
                <Card interativo>
                  <CardConteudo className="flex items-center gap-4">
                    <span
                      className="flex size-10 shrink-0 items-center justify-center rounded-ds-fine"
                      style={{ background: tinta }}
                    >
                      <Icone nome="quebra-cabeca" className="size-[18px]" style={{ color: "#000000" }} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-base text-ink">{quiz.title}</p>
                      <p className="mt-0.5 truncate text-sm text-muted">
                        {topico?.title ?? ""} · {copy.perguntas.replace("{n}", String(quiz.questions.length))}
                      </p>
                    </div>
                    <div className="hidden shrink-0 flex-col items-end gap-1.5 sm:flex">
                      <span
                        className="rounded-full px-2.5 py-1 text-xs font-medium capitalize"
                        style={corDoNivel(quiz.level)}
                      >
                        {copy.nivel[quiz.level]}
                      </span>
                      {ultima && (
                        <span className="text-[11px] text-muted">
                          {ultima.score}%
                        </span>
                      )}
                    </div>
                    <Icone nome="seta-direita" className="size-4 shrink-0 text-muted" />
                  </CardConteudo>
                </Card>
              </Link>
            )
          })}
        </div>
      )}
    </>
  )
}
