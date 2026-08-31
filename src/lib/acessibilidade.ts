"use client"

import { useCallback, useEffect, useState, useSyncExternalStore } from "react"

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

// --- núcleo reativo ---------------------------------------------------------
//
// Mesmo formato de `useDados`/`useSessao` em `store.ts`: um instantâneo num
// módulo só, um conjunto de ouvintes, e `useSyncExternalStore`. Sem isso, cada
// componente que chama este hook (direto, ou por tabela através de `useSite()`)
// ganhava sua PRÓPRIA cópia de `prefs` num `useState` local — `atualizar()`
// mudava só a cópia de quem chamou, e o resto da tela ficava preso no idioma
// (ou tamanho de texto, ou contraste) antigo até um refresh remontar tudo. A
// mesma correção documentada em `store.ts`: "as telas nunca discordam entre
// si" só é verdade quando existe um único dono do estado.

type Ouvinte = () => void
const ouvintes = new Set<Ouvinte>()

let prefsAtuais: Preferencias = PADRAO
let prefsCarregadas = false

/** Publica o novo estado, aplica o efeito no DOM uma vez só, e avisa todo mundo. */
function publicar(proximo: Preferencias) {
  prefsAtuais = proximo
  aplicar(proximo)
  for (const o of ouvintes) o()
}

function lerInstantaneo(): Preferencias {
  return prefsAtuais
}

/** Lê o localStorage uma única vez, na primeira inscrição (evita divergir do SSR). */
function garantirCarregado() {
  if (prefsCarregadas) return
  prefsCarregadas = true
  publicar(ler())
}

function inscrever(o: Ouvinte) {
  ouvintes.add(o)
  garantirCarregado()
  return () => {
    ouvintes.delete(o)
  }
}

export function usePreferenciasDeAcessibilidade() {
  const prefs = useSyncExternalStore(inscrever, lerInstantaneo, () => PADRAO)

  const atualizar = useCallback((parcial: Partial<Preferencias>) => {
    const proximo = { ...prefsAtuais, ...parcial }
    try {
      window.localStorage.setItem(CHAVE, JSON.stringify(proximo))
    } catch {
      // Modo privado ou cota estourada: a preferência vale só para esta sessão.
    }
    publicar(proximo)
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
