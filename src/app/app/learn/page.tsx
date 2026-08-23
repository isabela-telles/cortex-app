"use client"

import Link from "next/link"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { Badge, Card, CardConteudo, EstadoVazio } from "@/components/ui"
import { sistema } from "@/content/site"
import { learnedTopicIds } from "@/lib/progress"
import { useDados } from "@/lib/store"

const copy = sistema.learn

export default function PaginaLearn() {
  const { dados } = useDados()
  const aprendidos = learnedTopicIds(dados)

  return (
    <>
      <CabecalhoPagina titulo={copy.titulo} descricao={copy.descricao} />

      {dados.topics.length === 0 ? (
        <Card>
          <EstadoVazio icone={<Icone nome="brain" />} titulo={sistema.vazio.titulo} />
        </Card>
      ) : (
        <div className="flex flex-col gap-3">
          {dados.topics.map((topico) => {
            const caminho = dados.careerPaths.find((c) => c.id === topico.careerPathId)
            const feito = aprendidos.has(topico.id)

            return (
              <Link key={topico.id} href={`/app/learn/${topico.id}`}>
                <Card interativo>
                  <CardConteudo className="flex items-center gap-4">
                    <span
                      className={`superficie-elevada flex size-10 shrink-0 items-center justify-center rounded-ds-fine border border-hairline ${feito ? "text-success" : "text-primary"}`}
                    >
                      <Icone nome={feito ? "check" : "brain"} className="size-[18px]" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-base text-ink">{topico.title}</p>
                      <p className="mt-0.5 truncate text-sm text-muted">{topico.summary}</p>
                    </div>
                    <div className="hidden shrink-0 flex-col items-end gap-1.5 sm:flex">
                      {caminho && <Badge variante="neutra">{caminho.name}</Badge>}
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
      )}
    </>
  )
}
