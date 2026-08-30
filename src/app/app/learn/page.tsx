"use client"

import { useState } from "react"
import Link from "next/link"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { Card, EstadoVazio } from "@/components/ui"
import { useSite } from "@/content/site"
import { chaveDeBusca, contar } from "@/lib/formato"
import { duracaoDoTopico, statusDoTopico, useLicoesLidas } from "@/lib/licoes"
import { learnedTopicIds, totalCredits } from "@/lib/progress"
import { useDados } from "@/lib/store"

type FiltroStatus = "all" | "doing" | "todo"

export default function PaginaLearn() {
  const { dados } = useDados()
  const aprendidos = learnedTopicIds(dados)
  const lidas = useLicoesLidas()
  const creditos = totalCredits(dados)
  const { sistema } = useSite()
  const copy = sistema.learn

  const [busca, setBusca] = useState("")
  const [filtro, setFiltro] = useState<FiltroStatus>("all")

  const chave = chaveDeBusca(busca)
  const topicos = dados.topics
    .map((t) => ({ topico: t, status: statusDoTopico(t, aprendidos.has(t.id), lidas, copy.status) }))
    .filter(({ topico, status }) => {
      const casaBusca = chave === "" || chaveDeBusca(topico.title).includes(chave) || chaveDeBusca(topico.summary).includes(chave)
      const casaFiltro = filtro === "all" || (filtro === "doing" && status.chave === "doing") || (filtro === "todo" && status.chave === "todo")
      return casaBusca && casaFiltro
    })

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

      {dados.topics.length === 0 ? (
        <Card>
          <EstadoVazio icone={<Icone nome="brain" />} titulo={sistema.vazio.titulo} />
        </Card>
      ) : (
        <>
          <div className="mb-3 flex h-[52px] items-center gap-2.5 rounded-xl border border-hairline bg-elevated px-3.5">
            <Icone nome="busca" className="size-[22px] shrink-0 text-ink" />
            <input
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder={copy.buscarPlaceholder}
              className="w-full bg-transparent text-base text-ink placeholder:text-muted focus:outline-none"
            />
            {busca.length > 0 && (
              <button type="button" onClick={() => setBusca("")} aria-label={copy.limparBusca} className="shrink-0">
                <Icone nome="fechar" className="size-[22px] text-ink" />
              </button>
            )}
          </div>

          <div className="mb-3 flex gap-2">
            {(
              [
                ["all", copy.filtros.todos],
                ["doing", copy.filtros.emAndamento],
                ["todo", copy.filtros.naoIniciado],
              ] as const
            ).map(([chaveFiltro, rotulo]) => (
              <button
                key={chaveFiltro}
                type="button"
                onClick={() => setFiltro(chaveFiltro)}
                className={`flex h-11 items-center rounded-lg px-3.5 text-[15px] font-semibold ${
                  filtro === chaveFiltro ? "bg-ink text-canvas" : "border border-hairline bg-white text-ink"
                }`}
              >
                {rotulo}
              </button>
            ))}
          </div>

          <p className="mb-3 text-[13px] font-medium text-muted">
            {contar(topicos.length, copy.contagemTopicos.singular, copy.contagemTopicos.plural)}
          </p>

          {topicos.length === 0 ? (
            <div className="flex flex-col items-center gap-4 px-5 py-10 text-center">
              <span className="flex size-24 items-center justify-center rounded-full bg-elevated">
                <Icone nome="busca-vazia" className="size-11 text-ink" />
              </span>
              <span className="text-[22px] leading-[30px] font-semibold text-ink">{copy.semResultados.titulo}</span>
              <span className="text-base leading-6 text-muted">
                {copy.semResultados.texto.replace("{n}", String(dados.topics.length))}
              </span>
              <button
                type="button"
                onClick={() => {
                  setBusca("")
                  setFiltro("all")
                }}
                className="flex h-[52px] items-center rounded-full bg-ink px-5 text-[15px] font-semibold text-canvas"
              >
                {copy.semResultados.limpar}
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {topicos.map(({ topico, status }) => (
                <Link
                  key={topico.id}
                  href={`/app/learn/${topico.id}`}
                  className="flex items-start gap-3 rounded-3xl bg-surface p-3.5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]"
                >
                  <span
                    className="flex size-11 shrink-0 items-center justify-center rounded-full"
                    style={{ background: status.tint }}
                  >
                    <Icone nome={status.icone} className="size-[22px]" style={{ color: status.ink }} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[18px] leading-[26px] font-semibold text-ink">{topico.title}</p>
                    <p className="text-base text-muted">{topico.summary}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="rounded-lg bg-elevated px-2 py-0.5 text-[13px] font-semibold text-muted">
                        {duracaoDoTopico(topico.reviewFormats)}
                      </span>
                      <span
                        className="rounded-lg px-2 py-0.5 text-[13px] font-semibold"
                        style={{ background: status.tint, color: status.ink }}
                      >
                        {status.rotulo}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </>
  )
}
