"use client"

import { useState } from "react"
import Link from "next/link"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { Card, CardConteudo, EstadoVazio } from "@/components/ui"
import { sistema } from "@/content/site"
import { tintaDaTrilha } from "@/lib/career-path-color"
import { cn } from "@/lib/cn"
import { learnedTopicIds } from "@/lib/progress"
import { useDados } from "@/lib/store"

const copy = sistema.learn

export default function PaginaLearn() {
  const { dados } = useDados()
  const aprendidos = learnedTopicIds(dados)
  const [filtro, setFiltro] = useState<string | null>(null)

  const topicos = filtro ? dados.topics.filter((t) => t.careerPathId === filtro) : dados.topics

  return (
    <>
      <CabecalhoPagina titulo={copy.titulo} descricao={copy.descricao} />

      {dados.topics.length === 0 ? (
        <Card>
          <EstadoVazio icone={<Icone nome="brain" />} titulo={sistema.vazio.titulo} />
        </Card>
      ) : (
        <>
          {/* Filtro por trilha, na mesma tinta do disco de cada linha: escolher
              "UX & Product Design" aqui e ver o mesmo roxo nos cartões abaixo
              é o que faz o filtro e a lista lerem como uma coisa só. */}
          <div className="mb-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFiltro(null)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors",
                filtro === null
                  ? "border-ink bg-ink text-canvas"
                  : "border-hairline text-muted hover:bg-elevated hover:text-ink"
              )}
            >
              All
            </button>
            {dados.careerPaths.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setFiltro(c.id)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-opacity",
                  filtro === c.id ? "opacity-100" : "opacity-60 hover:opacity-90"
                )}
                style={{ background: tintaDaTrilha(dados.careerPaths, c.id), color: "#000000" }}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {topicos.map((topico) => {
              const caminho = dados.careerPaths.find((c) => c.id === topico.careerPathId)
              const feito = aprendidos.has(topico.id)
              const tinta = tintaDaTrilha(dados.careerPaths, topico.careerPathId)

              return (
                <Link key={topico.id} href={`/app/learn/${topico.id}`}>
                  <Card interativo>
                    <CardConteudo className="flex items-center gap-4">
                      <span
                        className="flex size-10 shrink-0 items-center justify-center rounded-ds-fine"
                        style={{ background: tinta }}
                      >
                        <Icone
                          nome={feito ? "check" : "brain"}
                          className="size-[18px]"
                          style={{ color: "#000000" }}
                        />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-base text-ink">{topico.title}</p>
                        <p className="mt-0.5 truncate text-sm text-muted">{topico.summary}</p>
                      </div>
                      <div className="hidden shrink-0 flex-col items-end gap-1.5 sm:flex">
                        {caminho && (
                          <span
                            className="rounded-full px-2.5 py-1 text-xs font-medium"
                            style={{ background: tinta, color: "#000000" }}
                          >
                            {caminho.name}
                          </span>
                        )}
                        <span className="text-[11px] text-muted capitalize">
                          {sistema.quizzes.nivel[topico.level]}
                        </span>
                      </div>
                      <Icone nome="seta-direita" className="size-4 shrink-0 text-muted" />
                    </CardConteudo>
                  </Card>
                </Link>
              )
            })}
          </div>
        </>
      )}
    </>
  )
}
