/**
 * Scoring for the career quiz. Each question's four choices are written in
 * the same order every time (technical, people, design, data), so scoring is
 * just counting which column got picked. Kept out of the component so the
 * mapping from answers to a result is easy to read in one place.
 */

export const TRAITS = ["technical", "people", "design", "data"] as const
export type Trait = (typeof TRAITS)[number]

export const PATH_BY_TRAIT: Record<Trait, string> = {
  technical: "cp-swe",
  people: "cp-instructional",
  design: "cp-ux",
  data: "cp-data",
}

const STRENGTH_TEXT: Record<Trait, string> = {
  technical: "You dig into how things work and enjoy tracking down why something broke.",
  people: "You notice how something lands with the people around you, and you check in.",
  design: "You care about how things look, feel, and flow, and you fix what feels off.",
  data: "You reach for evidence before you reach for an opinion.",
}

const WEAKNESS_TEXT: Record<Trait, string> = {
  technical: "Technical troubleshooting is still new territory. Worth practicing.",
  people: "Reading a room and adjusting on the fly takes practice. Worth building up.",
  design: "Visual and interaction design instincts are still developing.",
  data: "Working comfortably with numbers and evidence takes some getting used to.",
}

export function scoreAnswers(answers: number[]): Record<Trait, number> {
  const pontuacao: Record<Trait, number> = { technical: 0, people: 0, design: 0, data: 0 }
  for (const resposta of answers) {
    const traco = TRAITS[resposta]
    if (traco) pontuacao[traco] += 1
  }
  return pontuacao
}

export function resultFromAnswers(answers: number[]) {
  const pontuacao = scoreAnswers(answers)
  const ordenado = [...TRAITS].sort((a, b) => pontuacao[b] - pontuacao[a])

  const fortes = ordenado.slice(0, 2)
  const fracos = ordenado.slice(2)

  return {
    strengths: fortes.map((t) => STRENGTH_TEXT[t]),
    weaknesses: fracos.map((t) => WEAKNESS_TEXT[t]),
    recommendedPathIds: fortes.map((t) => PATH_BY_TRAIT[t]),
  }
}
