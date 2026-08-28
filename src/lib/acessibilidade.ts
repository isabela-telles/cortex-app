"use client"

import { useCallback, useEffect, useState } from "react"

export type TamanhoTexto = "sm" | "md" | "lg" | "xl"

export type Idioma = "en" | "pt" | "es"

export type Preferencias = {
  altoContraste: boolean
  reduzirMovimento: boolean
  tamanhoTexto: TamanhoTexto
  idioma: Idioma
  legendas: boolean
  lerEmVozAlta: boolean
}

const CHAVE = "cortex:acessibilidade:v1"

const PADRAO: Preferencias = {
  altoContraste: false,
  reduzirMovimento: false,
  tamanhoTexto: "md",
  idioma: "en",
  legendas: true,
  lerEmVozAlta: true,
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

/**
 * Aplica as preferências como atributos no `<html>`; o CSS em `globals.css`
 * reage a elas de verdade. `lang` também muda de verdade: é o que faz um
 * leitor de tela escolher a pronúncia certa, mesmo sem o app ter tradução.
 */
function aplicar(prefs: Preferencias) {
  if (typeof document === "undefined") return
  const raiz = document.documentElement
  raiz.dataset.altoContraste = String(prefs.altoContraste)
  raiz.dataset.reduzirMovimento = String(prefs.reduzirMovimento)
  raiz.dataset.tamanhoTexto = prefs.tamanhoTexto
  raiz.dataset.legendas = String(prefs.legendas)
  raiz.dataset.lerEmVozAlta = String(prefs.lerEmVozAlta)
  raiz.lang = prefs.idioma
}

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

/**
 * Fala um texto em voz alta pelo Web Speech API (sem servidor, sem áudio
 * gravado). Extraído daqui em vez de ficar só na lição (`[formato]/page.tsx`)
 * porque o artigo do blog precisa do mesmo botão liga/desliga — o painel de
 * acessibilidade promete "speaker em lições E artigos", não só lições.
 */
export function useLerEmVozAlta() {
  const [falando, setFalando] = useState(false)

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel()
    }
  }, [])

  function alternar(texto: string) {
    if (falando) {
      window.speechSynthesis.cancel()
      setFalando(false)
      return
    }
    const fala = new SpeechSynthesisUtterance(texto)
    fala.onend = () => setFalando(false)
    fala.onerror = () => setFalando(false)
    window.speechSynthesis.speak(fala)
    setFalando(true)
  }

  return { falando, alternar }
}
