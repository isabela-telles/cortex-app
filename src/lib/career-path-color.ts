import type { CareerPath } from "./types"

/**
 * Uma tinta por trilha de carreira, nas MESMAS quatro cores que já pintam os
 * quatro atalhos de Home (Learning topics, Quizzes, Mentoring, Credits) e o
 * cartão de destaque do Wallet: `#E0AFFF`, `#B4E0FF`, `#A5FFDD`, `#EDE3FF`.
 * Aplicado aqui ao ícone de cada tópico em Learn e aos filtros por trilha, pra
 * usar o mesmo sistema de cor em vez de inventar uma paleta nova.
 *
 * A ordem segue a ordem em que as trilhas nascem no seed (`cp-ux`, `cp-data`,
 * `cp-instructional`, `cp-swe`); uma trilha nova cai na quinta cor por `%`,
 * então nunca fica sem tinta.
 */
const TINTAS = ["#E0AFFF", "#B4E0FF", "#A5FFDD", "#EDE3FF"]

export function tintaDaTrilha(caminhos: CareerPath[], caminhoId: string) {
  const indice = caminhos.findIndex((c) => c.id === caminhoId)
  return TINTAS[(indice < 0 ? 0 : indice) % TINTAS.length]
}
