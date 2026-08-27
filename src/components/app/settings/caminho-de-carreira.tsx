"use client"

import Link from "next/link"
import { Icone } from "@/components/app/icone"
import { Card, CardCabecalho, CardConteudo, CardDescricao, CardTitulo } from "@/components/ui"
import { latestCareerResult } from "@/lib/progress"
import { useDados } from "@/lib/store"

/**
 * A ficha do dashboard some assim que a pessoa termina o quiz — é o
 * comportamento do protótipo. Sem uma entrada fixa em algum lugar, ninguém
 * mais reencontra o quiz depois disso, nem para rever a recomendação nem para
 * refazer com respostas diferentes. Esta ficha é essa entrada fixa.
 */
export function CaminhoDeCarreira() {
  const { dados } = useDados()
  const resultado = latestCareerResult(dados)
  const caminho = resultado ? dados.careerPaths.find((c) => c.id === resultado.chosenPathId) : null

  return (
    <Card className="flex flex-col">
      <CardCabecalho>
        <div className="flex items-center gap-2">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-ds bg-primary/12 text-primary">
            <Icone nome="compass" className="size-4" />
          </span>
          <CardTitulo como="h2">Career path quiz</CardTitulo>
        </div>
        <CardDescricao>
          {caminho
            ? `Your plan is built around ${caminho.name}. Retake it any time — your latest answers replace it.`
            : "Five minutes to get a recommended path and a plan built around it."}
        </CardDescricao>
      </CardCabecalho>

      <CardConteudo className="flex-1">
        <Link
          href="/app/career-quiz"
          className="superficie inline-flex h-10 items-center gap-2 rounded-ds border border-hairline px-4 text-sm font-medium text-ink transition-colors hover:bg-elevated pointer-coarse:min-h-11"
        >
          <Icone nome="seta-direita" className="size-4" />
          {caminho ? "Retake the quiz" : "Start the quiz"}
        </Link>
      </CardConteudo>
    </Card>
  )
}
