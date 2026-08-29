"use client"

import { useSyncExternalStore } from "react"
import type { NomeIcone } from "@/components/app/icone"
import { resumoPorExtenso } from "./mentoring"
import { topicsNeedingReview, weeklyQuizDoneThisWeek } from "./progress"
import type { Data } from "./types"

export type Notificacao = { id: string; texto: string; href: string; quando: string; icone: NomeIcone; tint: string }

/**
 * "há 2 horas", "Ontem", "há 3 dias" — o mesmo vocabulário relativo do
 * protótipo (`2 hours ago`, `Yesterday`, `3 days ago`), calculado a partir
 * de um timestamp real em vez de um texto fixo repetido em todo item.
 */
function formatarQuando(dataISO: string): string {
  const diffMs = Date.now() - new Date(dataISO).getTime()
  const diffMin = Math.round(diffMs / 60_000)
  if (diffMin < 60) return diffMin <= 1 ? "Just now" : `${diffMin} minutes ago`
  const diffHoras = Math.round(diffMin / 60)
  if (diffHoras < 24) return diffHoras === 1 ? "1 hour ago" : `${diffHoras} hours ago`
  const diffDias = Math.round(diffHoras / 24)
  if (diffDias === 1) return "Yesterday"
  if (diffDias < 7) return `${diffDias} days ago`
  const diffSemanas = Math.round(diffDias / 7)
  return diffSemanas === 1 ? "1 week ago" : `${diffSemanas} weeks ago`
}

/**
 * Nada de lista falsa: cada item aqui vem de um dado real (`quizAttempts`,
 * `topicProgress`, `topicsNeedingReview`). Sem atividade recente, a lista
 * vem vazia — e a tela mostra isso, em vez de inventar um aviso.
 */
export function notificacoesDe(dados: Data): Notificacao[] {
  const lista: Notificacao[] = []

  if (!weeklyQuizDoneThisWeek(dados)) {
    lista.push({
      id: "quiz-semanal",
      texto: "Your weekly quiz is ready.",
      href: "/app/quizzes",
      quando: "This week",
      icone: "quebra-cabeca",
      tint: "var(--ds-sky)",
    })
  }

  const reserva = dados.mentorBookings[0]
  if (reserva) {
    const mentor = dados.mentors.find((m) => m.id === reserva.mentorId)
    if (mentor) {
      lista.push({
        id: `sessao-${reserva.id}`,
        texto: `${mentor.name} confirmed ${resumoPorExtenso(reserva.dateISO, reserva.timeLabel)}.`,
        href: "/app/mentoring",
        quando: formatarQuando(reserva.bookedAt),
        icone: "calendar",
        tint: "var(--ds-mint)",
      })
    }
  }

  const revisar = topicsNeedingReview(dados)[0]
  if (revisar) {
    lista.push({
      id: `revisar-${revisar.topic.id}`,
      texto: `${revisar.topic.title} could use a second look.`,
      href: `/app/learn/${revisar.topic.id}`,
      quando: formatarQuando(revisar.attempt.completedAt),
      icone: "brain",
      tint: "var(--ds-lavender)",
    })
  }

  const recentes = [...dados.topicProgress]
    .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime())
    .slice(0, 2)
  for (const p of recentes) {
    const topico = dados.topics.find((t) => t.id === p.topicId)
    if (topico) {
      lista.push({
        id: `feito-${p.id}`,
        texto: `You finished ${topico.title}.`,
        href: `/app/learn/${topico.id}`,
        quando: formatarQuando(p.completedAt),
        icone: "check",
        tint: "var(--ds-mint)",
      })
    }
  }

  return lista
}

const CHAVE_LIDAS = "cortex:notificacoes-lidas:v1"

/*
 * "Lidas" é ESTADO COMPARTILHADO, não estado de componente.
 *
 * A barra de topo (o sino, com a contagem) e o painel de notificações (o
 * "Mark all as read") chamam `useNotificacoes` em dois componentes
 * diferentes. Com `useState` local em cada um — como era antes —, marcar
 * como lida no painel só atualizava o `Set` DAQUELE componente: a contagem
 * do sino ficava presa no número antigo pra sempre, porque seu próprio
 * `useState` nunca soube que algo mudou. O mesmo padrão de "um dado só,
 * publicado pra quem escuta" que `store.ts` já usa pra sessão.
 */
let lidasCache: Set<string> | null = null

function lerLidas(): Set<string> {
  if (lidasCache) return lidasCache
  try {
    const bruto = window.localStorage.getItem(CHAVE_LIDAS)
    lidasCache = new Set(bruto ? (JSON.parse(bruto) as string[]) : [])
  } catch {
    lidasCache = new Set()
  }
  return lidasCache
}

const ouvintes = new Set<() => void>()

function inscrever(o: () => void) {
  ouvintes.add(o)
  return () => {
    ouvintes.delete(o)
  }
}

function gravarLidas(proximas: Set<string>) {
  lidasCache = proximas
  try {
    window.localStorage.setItem(CHAVE_LIDAS, JSON.stringify([...proximas]))
  } catch {
    // Sem persistência: a marcação vale só para esta sessão.
  }
  for (const o of ouvintes) o()
}

/** Marca uma notificação como lida — o clique num item do painel usa esta. */
export function marcarNotificacaoLida(id: string) {
  const atuais = lerLidas()
  if (atuais.has(id)) return
  gravarLidas(new Set(atuais).add(id))
}

function marcarTodasComoLidas(ids: string[]) {
  gravarLidas(new Set(ids))
}

export function useNotificacoes(dados: Data) {
  const lidas = useSyncExternalStore(inscrever, lerLidas, () => new Set<string>())
  const notificacoes = notificacoesDe(dados).map((n) => ({ ...n, lida: lidas.has(n.id) }))
  const naoLidas = notificacoes.filter((n) => !n.lida).length

  return {
    notificacoes,
    naoLidas,
    marcarTodasComoLidas: () => marcarTodasComoLidas(notificacoes.map((n) => n.id)),
  }
}
