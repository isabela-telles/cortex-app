"use client"

import { useState } from "react"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { QuizTaking } from "@/components/app/quizzes/quiz-taking"
import { Button, Card, CardConteudo, Input } from "@/components/ui"
import { useSite } from "@/content/site"
import { useDados } from "@/lib/store"

type Etapa = "modo" | "oponente" | "escolher" | "jogando"

export default function PaginaGame() {
  const { dados } = useDados()
  const { sistema } = useSite()
  const copy = sistema.game
  const [etapa, setEtapa] = useState<Etapa>("modo")
  const [oponente, setOponente] = useState("")
  const [quizId, setQuizId] = useState<string | null>(null)

  if (etapa === "jogando" && quizId) {
    return (
      <QuizTaking
        quizId={quizId}
        mode="game"
        opponentName={oponente || undefined}
        voltarHref="/app/game"
      />
    )
  }

  return (
    <>
      <CabecalhoPagina titulo={copy.titulo} descricao={copy.descricao} />

      {etapa === "modo" && (
        <div className="mx-auto grid max-w-xl gap-4 sm:grid-cols-2">
          <button type="button" onClick={() => setEtapa("escolher")} className="text-left">
            <Card interativo className="h-full">
              <CardConteudo className="flex flex-col gap-3 py-7">
                <Icone nome="play" className="size-6 text-primary" />
                <h2 className="font-display text-base text-ink">{copy.modo.solo}</h2>
                <p className="text-sm leading-relaxed text-muted">{copy.modo.soloTexto}</p>
              </CardConteudo>
            </Card>
          </button>

          <button type="button" onClick={() => setEtapa("oponente")} className="text-left">
            <Card interativo className="h-full">
              <CardConteudo className="flex flex-col gap-3 py-7">
                <Icone nome="trophy" className="size-6 text-primary" />
                <h2 className="font-display text-base text-ink">{copy.modo.desafio}</h2>
                <p className="text-sm leading-relaxed text-muted">{copy.modo.desafioTexto}</p>
              </CardConteudo>
            </Card>
          </button>
        </div>
      )}

      {etapa === "oponente" && (
        <Card className="mx-auto max-w-md">
          <CardConteudo className="flex flex-col gap-4 py-7">
            <Input
              rotulo={copy.campoOponente.rotulo}
              placeholder={copy.campoOponente.placeholder}
              ajuda={copy.campoOponente.ajuda}
              value={oponente}
              onChange={(e) => setOponente(e.target.value)}
              autoFocus
            />
            <Button onClick={() => setEtapa("escolher")} iconeDireita={<Icone nome="seta-direita" />}>
              {copy.escolherQuiz}
            </Button>
          </CardConteudo>
        </Card>
      )}

      {etapa === "escolher" && (
        <div className="mx-auto flex max-w-xl flex-col gap-3">
          <h2 className="text-sm font-medium text-ink">{copy.escolherQuiz}</h2>
          {dados.quizzes.map((quiz) => (
            <button key={quiz.id} type="button" onClick={() => { setQuizId(quiz.id); setEtapa("jogando") }}>
              <Card interativo>
                <CardConteudo className="flex items-center gap-3">
                  <Icone nome="quebra-cabeca" className="size-4 text-primary" />
                  <span className="text-sm text-ink">{quiz.title}</span>
                </CardConteudo>
              </Card>
            </button>
          ))}
        </div>
      )}
    </>
  )
}
