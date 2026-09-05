"use client"

import { useState } from "react"
import Link from "next/link"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { Button, Card, CardConteudo } from "@/components/ui"
import { useSite } from "@/content/site"
import { resultFromAnswers } from "@/lib/career-quiz"
import { careerQuizFoiConcluidoNestaSessao, marcarCareerQuizConcluido } from "@/lib/career-quiz-gate"
import { tintaDaTrilha } from "@/lib/career-path-color"
import { useDados } from "@/lib/store"
import { usePreferenciasDeAcessibilidade } from "@/lib/acessibilidade"
import type { CareerQuizResult } from "@/lib/types"

type Etapa = "intro" | "perguntas" | "analisando" | "resultado"

export function CareerQuizFlow({ resultadoExistente }: { resultadoExistente: CareerQuizResult | null }) {
  const { dados, submitCareerQuizResult } = useDados()
  const { sistema } = useSite()
  const { prefs } = usePreferenciasDeAcessibilidade()
  const copy = sistema.careerQuiz
  const [etapa, setEtapa] = useState<Etapa>(
    resultadoExistente && careerQuizFoiConcluidoNestaSessao() ? "resultado" : "intro"
  )
  const [indice, setIndice] = useState(0)
  const [respostas, setRespostas] = useState<number[]>([])
  const [resultado, setResultado] = useState<CareerQuizResult | null>(resultadoExistente)

  const perguntas = copy.perguntas
  const pergunta = perguntas[indice]

  const caminhoEscolhido = resultado
    ? dados.careerPaths.find((c) => c.id === resultado.chosenPathId)
    : null

  function escolher(opcaoIndex: number) {
    const novas = [...respostas, opcaoIndex]
    setRespostas(novas)

    if (indice + 1 < perguntas.length) {
      setIndice(indice + 1)
      return
    }

    setEtapa("analisando")
    window.setTimeout(() => {
      const calculo = resultFromAnswers(novas, prefs.idioma)
      const novo = submitCareerQuizResult({
        strengths: calculo.strengths,
        weaknesses: calculo.weaknesses,
        recommendedPathIds: calculo.recommendedPathIds,
        chosenPathId: calculo.recommendedPathIds[0] ?? "",
      })
      marcarCareerQuizConcluido()
      setResultado(novo)
      setEtapa("resultado")
    }, 1400)
  }

  function refazer() {
    setRespostas([])
    setIndice(0)
    setEtapa("perguntas")
  }

  function escolherCaminho(id: string) {
    if (!resultado) return
    const atualizado = submitCareerQuizResult({
      strengths: resultado.strengths,
      weaknesses: resultado.weaknesses,
      recommendedPathIds: resultado.recommendedPathIds,
      chosenPathId: id,
    })
    setResultado(atualizado)
  }

  return (
    <>
      <CabecalhoPagina titulo={copy.titulo} descricao={copy.descricao} />

      {etapa === "intro" && (
        <Card className="mx-auto max-w-xl">
          <CardConteudo className="flex flex-col items-center gap-4 py-10 text-center">
            <span className="superficie-elevada flex size-12 items-center justify-center rounded-full border border-hairline text-primary">
              <Icone nome="compass" className="size-5" />
            </span>
            <h2 className="font-display text-lg text-ink">{copy.intro.titulo}</h2>
            <p className="max-w-md text-sm leading-relaxed text-muted">{copy.intro.texto}</p>
            <div className="flex items-center gap-3">
              <Button tamanho="lg" iconeDireita={<Icone nome="seta-direita" />} onClick={() => setEtapa("perguntas")}>
                {copy.intro.acao}
              </Button>
            </div>
          </CardConteudo>
        </Card>
      )}

      {etapa === "perguntas" && pergunta && (
        <Card className="mx-auto max-w-xl">
          <CardConteudo className="flex flex-col gap-5 py-8">
            <p role="status" className="text-[13px] font-medium text-muted">
              {copy.progresso.replace("{atual}", String(indice + 1)).replace("{total}", String(perguntas.length))}
            </p>
            <h2 className="font-display text-lg text-ink">{pergunta.prompt}</h2>
            <div className="flex flex-col gap-2.5">
              {pergunta.opcoes.map((opcao, i) => (
                <button
                  key={opcao}
                  type="button"
                  onClick={() => escolher(i)}
                  className="superficie flex min-h-14 items-center rounded-ds-surface border border-hairline px-4 py-3 text-left text-sm text-ink transition-colors duration-150 hover:border-primary/40 hover:bg-elevated"
                >
                  {opcao}
                </button>
              ))}
            </div>
          </CardConteudo>
        </Card>
      )}

      {etapa === "analisando" && (
        <div className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-center justify-center gap-6 px-10 text-center">
          <span
            className="size-16 animate-spin rounded-full border-4"
            style={{ borderColor: "var(--ds-hairline)", borderTopColor: "var(--ds-ink)" }}
          />
          <span className="text-[22px] leading-[30px] font-semibold text-ink">{copy.analisando.titulo}</span>
          <span className="text-base leading-6 text-muted">{copy.analisando.texto}</span>
        </div>
      )}

      {etapa === "resultado" && resultado && (
        <div className="mx-auto flex max-w-2xl flex-col gap-6">
          <Card>
            <CardConteudo className="flex flex-col gap-6 py-7">
              <h2 className="font-display text-lg text-ink">{copy.resultado.titulo}</h2>

              <div>
                <h3 className="text-sm font-medium text-ink">{copy.resultado.pontosFortes}</h3>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {resultado.strengths.map((s) => (
                    <li key={s} className="flex gap-2 text-sm leading-relaxed text-muted">
                      <Icone nome="check" className="mt-0.5 size-4 shrink-0 text-success" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-medium text-ink">{copy.resultado.pontosFracos}</h3>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {resultado.weaknesses.map((s) => (
                    <li key={s} className="flex gap-2 text-sm leading-relaxed text-muted">
                      <Icone nome="alerta" className="mt-0.5 size-4 shrink-0 text-warning" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </CardConteudo>
          </Card>

          <div>
            <h3 className="mb-3 text-sm font-medium text-ink">{copy.resultado.caminhosRecomendados}</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {resultado.recommendedPathIds.map((id) => {
                const caminho = dados.careerPaths.find((c) => c.id === id)
                if (!caminho) return null
                const ativo = caminho.id === resultado.chosenPathId
                const tinta = tintaDaTrilha(dados.careerPaths, caminho.id)
                return (
                  <Card
                    key={id}
                    style={ativo ? { outline: `2px solid ${tinta}`, outlineOffset: -2 } : undefined}
                  >
                    <CardConteudo className="flex flex-col gap-3">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-base text-ink">{caminho.name}</h4>
                        {ativo && (
                          <span
                            className="rounded-full px-2.5 py-1 text-xs font-medium"
                            style={{ background: tinta, color: "#000000" }}
                          >
                            {copy.resultado.caminhoEscolhido}
                          </span>
                        )}
                      </div>
                      <p className="text-sm leading-relaxed text-muted">{caminho.summary}</p>
                      {!ativo && (
                        <Button variante="secundaria" tamanho="sm" onClick={() => escolherCaminho(caminho.id)}>
                          {copy.resultado.escolherCaminho}
                        </Button>
                      )}
                    </CardConteudo>
                  </Card>
                )
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/app"
              className="preenchimento-acao inline-flex h-11 items-center gap-2 rounded-ds px-4 text-sm font-medium text-primary-ink transition-[filter] duration-150 hover:brightness-[1.08]"
            >
              {copy.resultado.concluir}
              <Icone nome="seta-direita" className="size-4" />
            </Link>
            <Button variante="fantasma" iconeEsquerda={<Icone nome="restaurar" />} onClick={refazer}>
              {copy.resultado.refazer}
            </Button>
          </div>
        </div>
      )}
    </>
  )
}
