"use client"

import { useSyncExternalStore } from "react"
import type { ArticleCategory } from "./types"

/**
 * Cor da etiqueta de categoria no Blog, nas MESMAS tintas de roxo e verde que
 * já aparecem em Home e Wallet (`lavender`, `mint`) e no selo de vagas do
 * Events (`mint` com texto `#0F5C43`). A etiqueta cinza do `Badge` padrão
 * lia como sem-graça ao lado do resto do app, que é bem colorido.
 *
 * "path" fica roxo (a mesma cor do cartão de destaque em Home); "interview" e
 * "story" ficam verde (a mesma cor do selo "vagas disponíveis" em Events),
 * o que também equilibra as quatro matérias do seed em duas roxas e duas
 * verdes.
 */
const CORES: Record<ArticleCategory, { background: string; color: string }> = {
  path: { background: "var(--ds-lavender)", color: "#581C87" },
  interview: { background: "var(--ds-mint)", color: "#0F5C43" },
  story: { background: "var(--ds-mint)", color: "#0F5C43" },
}

export function corCategoria(categoria: ArticleCategory) {
  return CORES[categoria]
}

/**
 * Artigos salvos, no navegador — mesmo padrão de "um Set só, publicado pra
 * quem escuta" que `notificacoes.ts` usa pras notificações lidas e
 * `licoes.ts` usa pras lições lidas.
 */
const CHAVE_SALVOS = "cortex:artigos-salvos:v1"

let salvosCache: Set<string> | null = null

function lerSalvos(): Set<string> {
  if (salvosCache) return salvosCache
  try {
    const bruto = window.localStorage.getItem(CHAVE_SALVOS)
    salvosCache = new Set(bruto ? (JSON.parse(bruto) as string[]) : [])
  } catch {
    salvosCache = new Set()
  }
  return salvosCache
}

const ouvintesSalvos = new Set<() => void>()

function inscreverSalvos(o: () => void) {
  ouvintesSalvos.add(o)
  return () => {
    ouvintesSalvos.delete(o)
  }
}

function gravarSalvos(proximos: Set<string>) {
  salvosCache = proximos
  try {
    window.localStorage.setItem(CHAVE_SALVOS, JSON.stringify([...proximos]))
  } catch {
    // Sem persistência: o salvo vale só para esta sessão.
  }
  for (const o of ouvintesSalvos) o()
}

export function useArtigosSalvos() {
  return useSyncExternalStore(inscreverSalvos, lerSalvos, () => new Set<string>())
}

export function alternarArtigoSalvo(artigoId: string) {
  const atuais = lerSalvos()
  const proximos = new Set(atuais)
  if (proximos.has(artigoId)) proximos.delete(artigoId)
  else proximos.add(artigoId)
  gravarSalvos(proximos)
}
