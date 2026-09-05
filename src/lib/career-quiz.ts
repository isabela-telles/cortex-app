/**
 * Scoring for the career quiz. Each question's four choices are written in
 * the same order every time (technical, people, design, data), so scoring is
 * just counting which column got picked. Kept out of the component so the
 * mapping from answers to a result is easy to read in one place.
 */

import type { Idioma } from "./acessibilidade"
import type { Texto } from "./types"

export const TRAITS = ["technical", "people", "design", "data"] as const
export type Trait = (typeof TRAITS)[number]

export const PATH_BY_TRAIT: Record<Trait, string> = {
  technical: "cp-swe",
  people: "cp-instructional",
  design: "cp-ux",
  data: "cp-data",
}

const STRENGTH_TEXT: Record<Trait, Texto> = {
  technical: {
    en: "You dig into how things work and enjoy tracking down why something broke.",
    pt: "Você gosta de entender como as coisas funcionam por dentro e de descobrir por que algo quebrou.",
    es: "Te gusta entender cómo funcionan las cosas por dentro y descubrir por qué algo se rompió.",
  },
  people: {
    en: "You notice how something lands with the people around you, and you check in.",
    pt: "Você percebe como algo é recebido pelas pessoas ao redor, e se importa em checar como elas estão.",
    es: "Te das cuenta de cómo algo afecta a quienes te rodean, y te preocupas por ver cómo están.",
  },
  design: {
    en: "You care about how things look, feel, and flow, and you fix what feels off.",
    pt: "Você se importa com a aparência, a sensação e o fluxo das coisas, e ajusta o que não está certo.",
    es: "Te importa cómo se ven, se sienten y fluyen las cosas, y arreglas lo que no cuadra.",
  },
  data: {
    en: "You reach for evidence before you reach for an opinion.",
    pt: "Você busca evidências antes de formar uma opinião.",
    es: "Buscas evidencia antes de formar una opinión.",
  },
}

const WEAKNESS_TEXT: Record<Trait, Texto> = {
  technical: {
    en: "Technical troubleshooting is still new territory. Worth practicing.",
    pt: "Resolver problemas técnicos ainda é terreno novo. Vale a pena praticar.",
    es: "Resolver problemas técnicos todavía es territorio nuevo. Vale la pena practicar.",
  },
  people: {
    en: "Reading a room and adjusting on the fly takes practice. Worth building up.",
    pt: "Ler o clima de um grupo e se ajustar na hora exige prática. Vale a pena desenvolver.",
    es: "Leer el ambiente de un grupo y ajustarte sobre la marcha requiere práctica. Vale la pena desarrollarlo.",
  },
  design: {
    en: "Visual and interaction design instincts are still developing.",
    pt: "O instinto para design visual e de interação ainda está se desenvolvendo.",
    es: "El instinto para el diseño visual y de interacción todavía se está desarrollando.",
  },
  data: {
    en: "Working comfortably with numbers and evidence takes some getting used to.",
    pt: "Trabalhar com números e evidências com naturalidade ainda exige um tempo de adaptação.",
    es: "Trabajar con comodidad con números y evidencia todavía requiere un poco de práctica.",
  },
}

export function scoreAnswers(answers: number[]): Record<Trait, number> {
  const pontuacao: Record<Trait, number> = { technical: 0, people: 0, design: 0, data: 0 }
  for (const resposta of answers) {
    const traco = TRAITS[resposta]
    if (traco) pontuacao[traco] += 1
  }
  return pontuacao
}

export function resultFromAnswers(answers: number[], idioma: Idioma) {
  const pontuacao = scoreAnswers(answers)
  const ordenado = [...TRAITS].sort((a, b) => pontuacao[b] - pontuacao[a])

  const fortes = ordenado.slice(0, 2)
  const fracos = ordenado.slice(2)

  return {
    strengths: fortes.map((t) => STRENGTH_TEXT[t][idioma]),
    weaknesses: fracos.map((t) => WEAKNESS_TEXT[t][idioma]),
    recommendedPathIds: fortes.map((t) => PATH_BY_TRAIT[t]),
  }
}
