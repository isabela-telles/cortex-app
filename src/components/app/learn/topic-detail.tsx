"use client"

import { useState } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { Badge, Button, Card, CardConteudo } from "@/components/ui"
import { sistema } from "@/content/site"
import { tintaDaTrilha } from "@/lib/career-path-color"
import { cn } from "@/lib/cn"
import type { ReviewFormat } from "@/lib/types"
import { useDados } from "@/lib/store"

const copy = sistema.learn.detalhe

const FORMATO_ICONE: Record<ReviewFormat, string> = {
  video: "video",
  photo: "dados",
  flashcard: "restaurar",
  scenario: "compass",
}

const FORMATO_ROTULO: Record<ReviewFormat, string> = {
  video: copy.video,
  photo: copy.foto,
  flashcard: copy.flashcards,
  scenario: copy.cenario,
}

export function TopicDetail({ topicId }: { topicId: string }) {
  const { dados, markTopicLearned } = useDados()
  const topico = dados.topics.find((t) => t.id === topicId)
  const [aba, setAba] = useState<ReviewFormat | null>(null)

  if (!topico) notFound()

  const aprendido = dados.topicProgress.some((p) => p.topicId === topico.id)
  const caminho = dados.careerPaths.find((c) => c.id === topico.careerPathId)
  const quiz = dados.quizzes.find((q) => q.topicId === topico.id)
  const abaAtiva = aba ?? topico.reviewFormats[0] ?? null

  return (
    <>
      <Link
        href="/app/learn"
        className="-mx-2 mb-4 inline-flex items-center gap-1.5 rounded-ds px-2 py-2 text-[13px] text-muted transition-colors hover:text-ink pointer-coarse:min-h-11"
      >
        <Icone nome="seta-esquerda" className="size-4" />
        {copy.voltar}
      </Link>

      <CabecalhoPagina
        titulo={topico.title}
        descricao={topico.summary}
        acoes={
          caminho ? (
            <span
              className="rounded-full px-2.5 py-1 text-xs font-medium"
              style={{ background: tintaDaTrilha(dados.careerPaths, caminho.id), color: "#000000" }}
            >
              {caminho.name}
            </span>
          ) : undefined
        }
      />

      <div className="flex flex-col gap-6">
        <Card>
          <CardConteudo className="flex flex-col gap-3 py-6">
            <h2 className="text-sm font-medium text-ink">{copy.conteudo}</h2>
            <p className="text-sm leading-relaxed text-muted">{topico.content}</p>
          </CardConteudo>
        </Card>

        {topico.reviewFormats.length > 0 && (
          <div>
            <div role="tablist" className="flex flex-wrap gap-2">
              {topico.reviewFormats.map((formato) => (
                <button
                  key={formato}
                  type="button"
                  role="tab"
                  aria-selected={abaAtiva === formato}
                  onClick={() => setAba(formato)}
                  className={cn(
                    "inline-flex h-10 items-center gap-1.5 rounded-ds border px-3.5 text-[13px] font-medium transition-colors pointer-coarse:min-h-11",
                    abaAtiva === formato
                      ? "border-primary/40 bg-primary/12 text-primary"
                      : "border-hairline text-muted hover:bg-elevated hover:text-ink"
                  )}
                >
                  <Icone nome={FORMATO_ICONE[formato]} className="size-4" />
                  {FORMATO_ROTULO[formato]}
                </button>
              ))}
            </div>

            <Card className="mt-3">
              <CardConteudo className="py-6">
                {abaAtiva === "video" && (
                  <PlaceholderMidia icone="video" texto={topico.videoNote} />
                )}
                {abaAtiva === "photo" && (
                  <PlaceholderMidia icone="dados" texto={topico.photoNote} />
                )}
                {abaAtiva === "flashcard" && <Flashcards cartas={topico.flashcards} />}
                {abaAtiva === "scenario" && (
                  <p className="text-sm leading-relaxed text-ink">{topico.scenario}</p>
                )}
              </CardConteudo>
            </Card>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          {aprendido ? (
            <Badge variante="sucesso" ponto>
              {copy.jaAprendido}
            </Badge>
          ) : (
            <Button
              iconeEsquerda={<Icone nome="check" />}
              onClick={() => markTopicLearned(topico.id)}
            >
              {copy.marcarAprendido}
            </Button>
          )}

          {quiz && (
            <Link
              href={`/app/quizzes/${quiz.id}`}
              className="superficie inline-flex h-11 items-center gap-2 rounded-ds border border-hairline px-4 text-sm font-medium text-ink transition-colors hover:bg-elevated pointer-coarse:min-h-11"
            >
              {copy.irParaQuiz}
              <Icone nome="seta-direita" className="size-4" />
            </Link>
          )}
        </div>
      </div>
    </>
  )
}

/** Nem vídeo nem foto real existem no projeto: é uma nota descrevendo o que apareceria ali. */
function PlaceholderMidia({ icone, texto }: { icone: string; texto: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="superficie-elevada flex size-10 shrink-0 items-center justify-center rounded-ds-fine border border-hairline text-primary">
        <Icone nome={icone} className="size-[18px]" />
      </span>
      <p className="text-sm leading-relaxed text-muted">{texto}</p>
    </div>
  )
}

function Flashcards({ cartas }: { cartas: { front: string; back: string }[] }) {
  const [indice, setIndice] = useState(0)
  const [virado, setVirado] = useState(false)
  const carta = cartas[indice]

  if (!carta) return null

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        type="button"
        onClick={() => setVirado((v) => !v)}
        className="superficie-elevada flex min-h-32 w-full max-w-md items-center justify-center rounded-ds-fine border border-hairline p-6 text-center text-sm text-ink transition-colors hover:border-primary/40"
      >
        {virado ? carta.back : carta.front}
      </button>

      <div className="flex items-center gap-3">
        <Button
          variante="secundaria"
          tamanho="sm"
          disabled={indice === 0}
          onClick={() => {
            setIndice((i) => Math.max(0, i - 1))
            setVirado(false)
          }}
          iconeEsquerda={<Icone nome="seta-esquerda" />}
        />
        <Button variante="fantasma" tamanho="sm" onClick={() => setVirado((v) => !v)}>
          {copy.virarCartao}
        </Button>
        <Button
          variante="secundaria"
          tamanho="sm"
          disabled={indice === cartas.length - 1}
          onClick={() => {
            setIndice((i) => Math.min(cartas.length - 1, i + 1))
            setVirado(false)
          }}
          iconeDireita={<Icone nome="seta-direita" />}
        />
      </div>
      <p role="status" className="text-[13px] text-muted">
        {indice + 1} / {cartas.length}
      </p>
    </div>
  )
}
