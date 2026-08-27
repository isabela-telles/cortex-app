"use client"

import { useCallback, useEffect, useState } from "react"

export type TamanhoTexto = "sm" | "md" | "lg"

export type Preferencias = {
  altoContraste: boolean
  reduzirMovimento: boolean
  tamanhoTexto: TamanhoTexto
}

const CHAVE = "cortex:acessibilidade:v1"

const PADRAO: Preferencias = {
  altoContraste: false,
  reduzirMovimento: false,
  tamanhoTexto: "md",
}

function ler(): Preferencias {
  if (typeof window === "undefined") return PADRAO
  try {
    const bruto = window.localStorage.getItem(CHAVE)
    if (!bruto) return PADRAO
    return { ...PADRAO, ...JSON.parse(bruto) }
  } catch {
    return PADRAO
  }
}

/** Aplica as preferências como atributos no `<html>`; o CSS em `globals.css` reage a eles de verdade. */
function aplicar(prefs: Preferencias) {
  if (typeof document === "undefined") return
  const raiz = document.documentElement
  raiz.dataset.altoContraste = String(prefs.altoContraste)
  raiz.dataset.reduzirMovimento = String(prefs.reduzirMovimento)
  raiz.dataset.tamanhoTexto = prefs.tamanhoTexto
}

/**
 * Três preferências reais (não decorativas): alto contraste, reduzir
 * movimento e tamanho do texto. Idioma e legenda ficam de fora de propósito
 * — este app não tem tradução nem vídeo/áudio para legendar ainda, e um
 * seletor que não faz nada seria pior que não ter o botão.
 */
export function usePreferenciasDeAcessibilidade() {
  const [prefs, setPrefs] = useState<Preferencias>(PADRAO)

  useEffect(() => {
    const carregadas = ler()
    setPrefs(carregadas)
    aplicar(carregadas)
  }, [])

  const atualizar = useCallback((parcial: Partial<Preferencias>) => {
    setPrefs((atual) => {
      const proximo = { ...atual, ...parcial }
      aplicar(proximo)
      try {
        window.localStorage.setItem(CHAVE, JSON.stringify(proximo))
      } catch {
        // Modo privado ou cota estourada: a preferência vale só para esta sessão.
      }
      return proximo
    })
  }, [])

  return { prefs, atualizar }
}
