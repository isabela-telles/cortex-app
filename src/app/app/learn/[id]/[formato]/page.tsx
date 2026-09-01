"use client"

import { useState } from "react"
import { useParams, useRouter, notFound } from "next/navigation"
import Link from "next/link"
import { Icone } from "@/components/app/icone"
import { useSite } from "@/content/site"
import { useLerEmVozAlta, usePreferenciasDeAcessibilidade } from "@/lib/acessibilidade"
import { duracaoDaLicao, licaoEstaLida, marcarLicaoLida, useLicoesLidas } from "@/lib/licoes"
import { useDados } from "@/lib/store"
import type { Flashcard, ReviewFormat } from "@/lib/types"

const FORMATOS: ReviewFormat[] = ["video", "photo", "flashcard", "scenario"]

export default function PaginaLicao() {
  const { id, formato: formatoParam } = useParams<{ id: string; formato: string }>()
  const router = useRouter()
  const { dados, markTopicLearned } = useDados()
  const lidas = useLicoesLidas()
  const { prefs } = usePreferenciasDeAcessibilidade()
  const { falando: emVozAlta, alternar: alternarVozAltaTexto } = useLerEmVozAlta()
  const { sistema } = useSite()
  const copy = sistema.learn
  const FORMATO_ROTULO: Record<ReviewFormat, string> = {
    video: copy.detalhe.video,
    photo: copy.detalhe.foto,
    flashcard: copy.detalhe.flashcards,
    scenario: copy.detalhe.cenario,
  }

  const topico = dados.topics.find((t) => t.id === id)
  if (!topico) notFound()

  const formato = FORMATOS.includes(formatoParam as ReviewFormat) ? (formatoParam as ReviewFormat) : null
  if (!formato || !topico.reviewFormats.includes(formato)) notFound()

  const indiceLicao = topico.reviewFormats.indexOf(formato)
  const lida = licaoEstaLida(lidas, topico.id, formato)
  const proximoFormato = topico.reviewFormats[indiceLicao + 1]
  const textoLegivel = textoDaLicao(topico, formato)

  function alternarVozAlta() {
    alternarVozAltaTexto(`${FORMATO_ROTULO[formato!]}. ${textoLegivel}`)
  }

  const completar = () => {
    if (lida) return
    const topicoFinalizado = marcarLicaoLida(topico, formato!)
    if (topicoFinalizado) markTopicLearned(topico.id)
    window.setTimeout(() => router.push(`/app/learn/${topico.id}`), 700)
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col">
      <div className="mb-2 flex items-center justify-between">
        <Link
          href={`/app/learn/${topico.id}`}
          aria-label={sistema.acoes.voltar}
          className="-ml-2 flex size-11 shrink-0 items-center justify-center rounded-ds text-muted transition-colors hover:text-ink"
        >
          <Icone nome="seta-esquerda" className="size-5" />
        </Link>
        <span className="text-[15px] font-semibold text-muted">
          {copy.licaoContador.replace("{n}", String(indiceLicao + 1)).replace("{total}", String(topico.reviewFormats.length))}
        </span>
        {prefs.lerEmVozAlta ? (
          <button
            type="button"
            onClick={alternarVozAlta}
            aria-label={copy.detalhe.lerEmVozAlta}
            className="flex size-11 shrink-0 items-center justify-center rounded-ds text-ink"
          >
            <Icone nome="som" className="size-5" />
          </button>
        ) : (
          <span aria-hidden="true" className="size-11 shrink-0" />
        )}
      </div>

      <div className="mb-5 h-1 shrink-0 rounded-full bg-[color:var(--ds-hairline)]">
        <div
          className="h-1 rounded-full bg-ink transition-[width]"
          style={{ width: `${Math.round(((indiceLicao + 1) / topico.reviewFormats.length) * 100)}%` }}
        />
      </div>

      <div className="flex flex-col gap-4">
        <h1 className="text-[28px] leading-9 font-semibold text-ink">{FORMATO_ROTULO[formato]}</h1>

        {emVozAlta && (
          <div className="flex items-center gap-2.5 rounded-xl bg-elevated px-3.5 py-3">
            <Icone nome="raio" className="size-5 shrink-0 text-ink" />
            <span className="text-base leading-6 text-ink">{copy.ouvirEmVozAlta}</span>
          </div>
        )}

        {(formato === "video" || formato === "photo") && (
          <div className="relative flex h-[180px] shrink-0 items-center justify-center overflow-hidden rounded-ds-card bg-elevated">
            {formato === "photo" && topico.photoUrl ? (
              <img src={topico.photoUrl} alt="" className="absolute inset-0 size-full object-cover" />
            ) : formato === "video" && topico.videoUrl ? (
              <video
                src={topico.videoUrl}
                controls
                playsInline
                className="absolute inset-0 size-full object-cover"
              />
            ) : (
              <Icone nome={formato === "video" ? "play-circulo" : "imagem"} className="size-11 text-ink" />
            )}
            <div className="absolute bottom-3 left-3 flex gap-2">
              <span className="rounded-lg px-2.5 py-1 text-[13px] font-semibold text-white" style={{ background: "rgba(23,24,28,.86)" }}>
                {copy.detalhe.duracaoFormato
                  .replace("{n}", String(duracaoDaLicao(formato)))
                  .replace("{formato}", FORMATO_ROTULO[formato].toLowerCase())}
              </span>
              {formato === "video" && prefs.legendas && (
                <span
                  className="flex items-center gap-1 rounded-lg px-2.5 py-1 text-[13px] font-semibold text-white"
                  style={{ background: "rgba(23,24,28,.86)" }}
                >
                  <Icone nome="legenda" className="size-4" />
                  {copy.detalhe.legendasAtivas}
                </span>
              )}
            </div>
          </div>
        )}

        {formato === "video" && <p className="text-[17px] leading-[26px] text-ink">{topico.videoNote}</p>}

        {formato === "video" && prefs.legendas && (
          <div className="flex flex-col gap-1.5 rounded-2xl border border-hairline bg-elevated p-4">
            <span className="flex items-center gap-1.5 text-[13px] font-semibold tracking-[0.04em] text-muted uppercase">
              <Icone nome="legenda" className="size-4" />
              {copy.detalhe.transcricao}
            </span>
            <p className="text-sm leading-relaxed text-ink">{topico.videoNote}</p>
          </div>
        )}
        {formato === "photo" && <p className="text-[17px] leading-[26px] text-ink">{topico.photoNote}</p>}
        {formato === "scenario" && <p className="text-[17px] leading-[26px] text-ink">{topico.scenario}</p>}
        {formato === "flashcard" && (
          <Flashcards cartas={topico.flashcards} rotuloVirar={copy.detalhe.virarCartao} dicaVirar={copy.detalhe.dicaVirar} />
        )}
      </div>

      <div className="mt-6 flex flex-col gap-2 py-3">
        <button
          type="button"
          onClick={completar}
          disabled={lida}
          className={`flex h-[52px] w-full items-center justify-center gap-2 rounded-full text-[15px] font-semibold ${
            lida ? "bg-elevated text-muted" : "bg-ink text-canvas"
          }`}
        >
          <Icone nome={lida ? "check-circulo" : "check"} className="size-5" />
          {lida ? copy.jaCompleto : copy.marcarCompleto}
        </button>
        <span className="text-center text-[13px] font-medium text-muted">
          {proximoFormato ? copy.proximaLicao.replace("{licao}", FORMATO_ROTULO[proximoFormato]) : copy.ultimaLicao}
        </span>
      </div>
    </div>
  )
}

function textoDaLicao(topico: { videoNote: string; photoNote: string; scenario: string; flashcards: Flashcard[] }, formato: ReviewFormat) {
  if (formato === "video") return topico.videoNote
  if (formato === "photo") return topico.photoNote
  if (formato === "scenario") return topico.scenario
  return topico.flashcards.map((c) => `${c.front}. ${c.back}`).join(". ")
}

function Flashcards({ cartas, rotuloVirar, dicaVirar }: { cartas: Flashcard[]; rotuloVirar: string; dicaVirar: string }) {
  const [indice, setIndice] = useState(0)
  const [virado, setVirado] = useState(false)
  const carta = cartas[indice]

  if (!carta) return null

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        type="button"
        onClick={() => setVirado((v) => !v)}
        className="w-full rounded-ds-card [perspective:1200px] transition-transform duration-150 active:translate-y-px"
      >
        <div
          className="relative grid min-h-40 w-full transition-transform duration-300 ease-out [transform-style:preserve-3d]"
          style={{ transform: virado ? "rotateY(180deg)" : "rotateY(0deg)" }}
        >
          <div className="col-start-1 row-start-1 flex flex-col items-center justify-center gap-2 rounded-ds-card bg-elevated p-6 text-center text-[17px] leading-relaxed text-ink [backface-visibility:hidden]">
            {carta.front}
            <span className="mt-1 flex items-center gap-1 text-[12px] font-medium text-muted">
              <Icone nome="virar" className="size-3.5" />
              {dicaVirar}
            </span>
          </div>
          <div
            className="col-start-1 row-start-1 flex flex-col items-center justify-center gap-2 rounded-ds-card bg-elevated p-6 text-center text-[17px] leading-relaxed text-ink [backface-visibility:hidden]"
            style={{ transform: "rotateY(180deg)" }}
          >
            {carta.back}
            <Icone nome="virar" className="mt-1 size-3.5 text-muted" />
          </div>
        </div>
      </button>

      <div className="flex items-center gap-3">
        <button
          type="button"
          disabled={indice === 0}
          onClick={() => {
            setIndice((i) => Math.max(0, i - 1))
            setVirado(false)
          }}
          className="flex size-11 items-center justify-center rounded-full border border-hairline text-ink disabled:opacity-40"
        >
          <Icone nome="seta-esquerda" className="size-4" />
        </button>
        <button type="button" onClick={() => setVirado((v) => !v)} className="px-2 text-[15px] font-semibold text-ink">
          {rotuloVirar}
        </button>
        <button
          type="button"
          disabled={indice === cartas.length - 1}
          onClick={() => {
            setIndice((i) => Math.min(cartas.length - 1, i + 1))
            setVirado(false)
          }}
          className="flex size-11 items-center justify-center rounded-full border border-hairline text-ink disabled:opacity-40"
        >
          <Icone nome="seta-direita" className="size-4" />
        </button>
      </div>
      <p role="status" className="text-[13px] text-muted">
        {indice + 1} / {cartas.length}
      </p>
    </div>
  )
}
