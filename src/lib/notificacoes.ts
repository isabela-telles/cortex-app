"use client"

import { useCallback, useEffect, useState } from "react"
import { topicsNeedingReview, weeklyQuizDoneThisWeek } from "./progress"
import type { Data } from "./types"

export type Notificacao = { id: string; texto: string; href: string }

/**
 * Nada de lista falsa: cada item aqui vem de um dado real (`quizAttempts`,
 * `topicProgress`, `topicsNeedingReview`). Sem atividade recente, a lista
 * vem vazia — e a tela mostra isso, em vez de inventar um aviso.
 */
export function notificacoesDe(dados: Data): Notificacao[] {
  const lista: Notificacao[] = []

  if (!weeklyQuizDoneThisWeek(dados)) {
    lista.push({ id: "quiz-semanal", texto: "Your weekly quiz is ready.", href: "/app/quizzes" })
  }

  const revisar = topicsNeedingReview(dados)[0]
  if (revisar) {
    lista.push({
      id: `revisar-${revisar.topic.id}`,
      texto: `${revisar.topic.title} could use a second look.`,
      href: `/app/learn/${revisar.topic.id}`,
    })
  }

  const recentes = [...dados.topicProgress]
    .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime())
    .slice(0, 2)
  for (const p of recentes) {
    const topico = dados.topics.find((t) => t.id === p.topicId)
    if (topico) {
      lista.push({ id: `feito-${p.id}`, texto: `You finished ${topico.title}.`, href: `/app/learn/${topico.id}` })
    }
  }

  return lista
}

const CHAVE_LIDAS = "cortex:notificacoes-lidas:v1"

function lerLidas(): Set<string> {
  if (typeof window === "undefined") return new Set()
  try {
    const bruto = window.localStorage.getItem(CHAVE_LIDAS)
    return new Set(bruto ? (JSON.parse(bruto) as string[]) : [])
  } catch {
    return new Set()
  }
}

export function useNotificacoes(dados: Data) {
  const [lidas, setLidas] = useState<Set<string>>(new Set())

  useEffect(() => {
    setLidas(lerLidas())
  }, [])

  const notificacoes = notificacoesDe(dados)
  const naoLidas = notificacoes.filter((n) => !lidas.has(n.id)).length

  const marcarTodasComoLidas = useCallback(() => {
    const proximas = new Set(notificacoes.map((n) => n.id))
    setLidas(proximas)
    try {
      window.localStorage.setItem(CHAVE_LIDAS, JSON.stringify([...proximas]))
    } catch {
      // Sem persistência: a marcação vale só para esta sessão.
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dados])

  return { notificacoes, naoLidas, marcarTodasComoLidas }
}
