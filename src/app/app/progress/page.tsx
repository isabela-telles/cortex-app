"use client"

import Link from "next/link"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { Card, CardConteudo, EstadoVazio } from "@/components/ui"
import { useSite } from "@/content/site"
import { dataCurta } from "@/lib/formato"
import { dayStreak, learnedTopicIds, topicsNeedingReview, totalCredits } from "@/lib/progress"
import { useDados } from "@/lib/store"

export default function PaginaProgress() {
  const { dados } = useDados()
  const { sistema } = useSite()
  const copy = sistema.progress
  const streak = dayStreak(dados)
  const creditos = totalCredits(dados)
  const aprendidos = learnedTopicIds(dados)
  const paraRevisar = topicsNeedingReview(dados)

  return (
    <>
      <CabecalhoPagina titulo={copy.titulo} descricao={copy.descricao} />

      <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Metrica icone="flame" rotulo={copy.streak.rotulo} dica={copy.streak.dica} valor={String(streak)} />
        <Metrica
          icone="brain"
          rotulo={copy.topicos.rotulo}
          dica={copy.topicos.dica}
          valor={`${aprendidos.size} / ${dados.topics.length}`}
        />
        <Metrica
          icone="quebra-cabeca"
          rotulo={copy.quizzes.rotulo}
          dica={copy.quizzes.dica}
          valor={String(dados.quizAttempts.length)}
        />
        <Metrica icone="dinheiro" rotulo={copy.creditos.rotulo} dica={copy.creditos.dica} valor={String(creditos)} />
      </dl>

      {paraRevisar.length > 0 && (
        <div className="mt-8">
          <h2 className="text-sm font-medium text-ink">{copy.revisar.titulo}</h2>
          <p className="mt-1 text-[13px] text-muted">{copy.revisar.descricao}</p>
          <div className="mt-3 flex flex-col gap-2.5">
            {paraRevisar.map(({ topic }) => (
              <Link key={topic.id} href={`/app/learn/${topic.id}`}>
                <Card interativo>
                  <CardConteudo className="flex items-center justify-between gap-3 py-3.5">
                    <span className="text-sm text-ink">{topic.title}</span>
                    <span className="inline-flex items-center gap-1 text-[13px] font-medium text-primary">
                      {copy.revisar.acao}
                      <Icone nome="seta-direita" className="size-3.5" />
                    </span>
                  </CardConteudo>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8">
        <h2 className="text-sm font-medium text-ink">{copy.historico.titulo}</h2>
        {dados.quizAttempts.length === 0 ? (
          <Card className="mt-3">
            <EstadoVazio icone={<Icone nome="trending-up" />} titulo={sistema.vazio.titulo} tamanho="sm" />
          </Card>
        ) : (
          <div className="mt-3 flex flex-col gap-2">
            {dados.quizAttempts.slice(0, 8).map((tentativa) => {
              const quiz = dados.quizzes.find((q) => q.id === tentativa.quizId)
              return (
                <Card key={tentativa.id}>
                  <CardConteudo className="flex flex-wrap items-center justify-between gap-2 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm text-ink">{quiz?.title ?? copy.historico.quiz}</p>
                      <p className="text-[12px] text-muted">
                        {modoRotulo(tentativa.mode, copy)} · {dataCurta((tentativa.completedAt).slice(0, 10))}
                      </p>
                    </div>
                    <span className="shrink-0 font-display text-sm text-ink tabular-nums">
                      {tentativa.score}%
                    </span>
                  </CardConteudo>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </>
  )
}

type CopyProgress = ReturnType<typeof useSite>["sistema"]["progress"]

function modoRotulo(modo: "practice" | "weekly" | "game", copy: CopyProgress) {
  if (modo === "weekly") return copy.historico.semanal
  if (modo === "game") return copy.historico.jogo
  return copy.historico.pratica
}

function Metrica({ icone, rotulo, dica, valor }: { icone: string; rotulo: string; dica: string; valor: string }) {
  return (
    <div className="superficie rounded-ds-surface border border-hairline p-4">
      <dt className="flex items-center gap-1.5 text-[13px] text-muted">
        <Icone nome={icone} className="size-3.5" />
        {rotulo}
      </dt>
      <dd className="mt-2 font-display text-2xl text-ink tabular-nums">{valor}</dd>
      <p className="mt-1 text-[11px] text-muted">{dica}</p>
    </div>
  )
}
