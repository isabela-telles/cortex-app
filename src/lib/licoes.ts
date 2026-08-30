"use client"

import { useSyncExternalStore } from "react"
import type { NomeIcone } from "@/components/app/icone"
import type { ReviewFormat, Topic } from "./types"

export const FORMATO_ICONE: Record<ReviewFormat, NomeIcone> = {
  video: "video",
  photo: "imagem",
  flashcard: "restaurar",
  scenario: "compass",
}

/** Minutos estimados por formato — não é um dado real, é o que estampa a duração de cada tópico. */
const DURACAO_MIN: Record<ReviewFormat, number> = {
  video: 6,
  photo: 4,
  flashcard: 5,
  scenario: 8,
}

export function duracaoDaLicao(formato: ReviewFormat): number {
  return DURACAO_MIN[formato]
}

export function formatarDuracao(minutos: number): string {
  const horas = Math.floor(minutos / 60)
  const resto = minutos % 60
  if (horas === 0) return `${resto}m`
  if (resto === 0) return `${horas}h`
  return `${horas}h ${resto}m`
}

/** Soma das lições do tópico — o "1h 15m" que aparece na lista de Learn. */
export function duracaoDoTopico(formatos: ReviewFormat[]): string {
  return formatarDuracao(formatos.reduce((soma, f) => soma + DURACAO_MIN[f], 0))
}

/**
 * Cada `reviewFormat` de um tópico (`video`, `photo`, `flashcard`, `scenario`)
 * é uma lição própria, com sua própria leitura marcada — não um caso a mais
 * dentro de uma aba só. "Lida" é ESTADO COMPARTILHADO no localStorage, do
 * mesmo jeito que `notificacoes.ts` marca notificação como lida: um Set só,
 * publicado pra quem escuta, pra a barra de progresso do tópico e a tela da
 * lição nunca discordarem uma da outra.
 */
const CHAVE_LICOES_LIDAS = "cortex:licoes-lidas:v1"

function chaveLicao(topicId: string, formato: ReviewFormat) {
  return `${topicId}:${formato}`
}

let licoesLidasCache: Set<string> | null = null

function lerLicoesLidas(): Set<string> {
  if (licoesLidasCache) return licoesLidasCache
  try {
    const bruto = window.localStorage.getItem(CHAVE_LICOES_LIDAS)
    licoesLidasCache = new Set(bruto ? (JSON.parse(bruto) as string[]) : [])
  } catch {
    licoesLidasCache = new Set()
  }
  return licoesLidasCache
}

const ouvintesLicoes = new Set<() => void>()

function inscreverLicoes(o: () => void) {
  ouvintesLicoes.add(o)
  return () => {
    ouvintesLicoes.delete(o)
  }
}

function gravarLicoesLidas(proximas: Set<string>) {
  licoesLidasCache = proximas
  try {
    window.localStorage.setItem(CHAVE_LICOES_LIDAS, JSON.stringify([...proximas]))
  } catch {
    // Sem persistência: a marcação vale só para esta sessão.
  }
  for (const o of ouvintesLicoes) o()
}

/** Marca uma lição como lida. Devolve se essa era a última do tópico. */
export function marcarLicaoLida(topico: Topic, formato: ReviewFormat): boolean {
  const atuais = lerLicoesLidas()
  const chave = chaveLicao(topico.id, formato)
  if (!atuais.has(chave)) gravarLicoesLidas(new Set(atuais).add(chave))
  return topico.reviewFormats.every((f) => lerLicoesLidas().has(chaveLicao(topico.id, f)))
}

export function useLicoesLidas() {
  return useSyncExternalStore(inscreverLicoes, lerLicoesLidas, () => new Set<string>())
}

export function licaoEstaLida(lidas: Set<string>, topicId: string, formato: ReviewFormat) {
  return lidas.has(chaveLicao(topicId, formato))
}

export function licoesLidasDoTopico(lidas: Set<string>, topico: Topic) {
  return topico.reviewFormats.filter((f) => licaoEstaLida(lidas, topico.id, f)).length
}

export type StatusTopico = { chave: "done" | "doing" | "todo"; rotulo: string; icone: NomeIcone; tint: string; ink: string }

export type RotulosStatusTopico = { completo: string; emAndamento: string; naoIniciado: string }

export function statusDoTopico(
  topico: Topic,
  aprendido: boolean,
  lidas: Set<string>,
  rotulos: RotulosStatusTopico
): StatusTopico {
  if (aprendido) return { chave: "done", rotulo: rotulos.completo, icone: "check", tint: "var(--ds-mint)", ink: "#000000" }
  const algumaLida = topico.reviewFormats.some((f) => licaoEstaLida(lidas, topico.id, f))
  if (algumaLida)
    return { chave: "doing", rotulo: rotulos.emAndamento, icone: "play-circulo", tint: "var(--ds-lavender)", ink: "#000000" }
  return { chave: "todo", rotulo: rotulos.naoIniciado, icone: "seta-direita", tint: "#F3F5FA", ink: "#4A4F5C" }
}
