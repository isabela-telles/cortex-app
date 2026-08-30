"use client"

import Link from "next/link"
import { notFound } from "next/navigation"
import { Icone } from "@/components/app/icone"
import { useSite } from "@/content/site"
import { licaoEstaLida, licoesLidasDoTopico, useLicoesLidas } from "@/lib/licoes"
import { learnedTopicIds } from "@/lib/progress"
import { useDados } from "@/lib/store"

export function TopicDetail({ topicId }: { topicId: string }) {
  const { dados } = useDados()
  const lidas = useLicoesLidas()
  const { sistema } = useSite()
  const copy = sistema.learn
  const FORMATO_ROTULO = {
    video: copy.detalhe.video,
    photo: copy.detalhe.foto,
    flashcard: copy.detalhe.flashcards,
    scenario: copy.detalhe.cenario,
  }

  const indice = dados.topics.findIndex((t) => t.id === topicId)
  const topico = dados.topics[indice]
  if (!topico) notFound()

  const aprendidos = learnedTopicIds(dados)
  const feitas = licoesLidasDoTopico(lidas, topico)
  const total = topico.reviewFormats.length
  const pct = aprendidos.has(topico.id) ? 100 : Math.round((feitas / total) * 100)

  // A primeira lição ainda não lida é a "atual" — as depois dela aparecem
  // fechadas, do mesmo jeito que o protótipo mostra a sequência.
  let jaAchouAtual = false

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-5">
      <Link
        href="/app/learn"
        className="-mx-2 inline-flex w-fit items-center gap-1.5 rounded-ds px-2 py-2 text-[13px] text-muted transition-colors hover:text-ink pointer-coarse:min-h-11"
      >
        <Icone nome="seta-esquerda" className="size-4" />
        {copy.detalhe.voltar}
      </Link>

      <span className="text-[13px] font-semibold tracking-[0.04em] text-muted uppercase">
        {copy.topicoContador.replace("{n}", String(indice + 1)).replace("{total}", String(dados.topics.length))}
      </span>

      <div className="flex flex-col gap-2">
        <h1 className="text-[28px] leading-9 font-semibold text-ink">{topico.title}</h1>
        <p className="text-base text-muted">{topico.summary}</p>
      </div>

      <div className="flex flex-col gap-2.5 rounded-3xl bg-elevated p-4">
        <div className="flex items-center justify-between">
          <span className="text-[15px] font-semibold text-ink">
            {copy.licoesFeitasLinha.replace("{feitas}", String(feitas)).replace("{total}", String(total))}
          </span>
          <span className="text-[15px] font-semibold text-ink">{pct}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-[color:var(--ds-hairline)]">
          <div className="h-2 rounded-full bg-ink transition-[width]" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-[22px] leading-[30px] font-semibold text-ink">{copy.licoesTitulo}</span>
        {topico.reviewFormats.map((formato) => {
          const lida = licaoEstaLida(lidas, topico.id, formato)
          const atual = !lida && !jaAchouAtual
          if (atual) jaAchouAtual = true

          const icone = lida ? "check" : atual ? "play-circulo" : "cadeado"
          const tint = lida ? "var(--ds-mint)" : atual ? "var(--ds-lavender)" : "#F3F5FA"
          const ink = "#000000"

          return (
            <Link
              key={formato}
              href={`/app/learn/${topico.id}/${formato}`}
              className="flex min-h-16 items-center gap-3 rounded-2xl bg-surface p-3.5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]"
            >
              <span
                className="flex size-9 shrink-0 items-center justify-center rounded-full"
                style={{ background: tint }}
              >
                <Icone nome={icone} className="size-5" style={{ color: lida || atual ? ink : "#4A4F5C" }} />
              </span>
              <div className="min-w-0 flex-1">
                <p className={`text-base leading-6 font-semibold ${lida ? "text-muted" : "text-ink"}`}>
                  {FORMATO_ROTULO[formato]}
                </p>
                <p className="text-[13px] font-medium text-muted">
                  {lida ? copy.licaoStatusFeito : copy.licaoStatusPendente}
                </p>
              </div>
              <Icone nome="seta-direita" className="size-[22px] shrink-0 text-ink" />
            </Link>
          )
        })}
      </div>
    </div>
  )
}
