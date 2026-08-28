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

/**
 * A malha de fundo (`.malha-cortex` em `globals.css`) é feita destes mesmos
 * três tons — `#E0AFFF`, `#B4E0FF`, `#A5FFDD` — como manchas translúcidas.
 * Um cartão cheio (não um ícone, não um badge) pintado com o tom exato some
 * dentro da mancha em vez de se destacar dela, sombra ou não. Este é o mesmo
 * lilás, só que mais escuro e mais saturado, reservado para cartão em tela
 * cheia (Balance do Wallet, o banner de Home, o resultado de quiz) — nunca
 * para ícone, badge ou avatar, que continuam com `#E0AFFF` puro.
 */
export const CARTAO_DESTAQUE_LILAS = "#C48CFF"
