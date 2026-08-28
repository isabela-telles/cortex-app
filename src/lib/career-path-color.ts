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
 * Um cartão cheio (não um ícone, não um badge) pintado com o tom exato pode
 * somar dentro da mancha em vez de se destacar dela.
 *
 * Uma primeira tentativa resolveu isso escurecendo e saturando o lilás
 * (`#C48CFF`) só para esses cartões — mas aí ele deixa de ser a MESMA cor da
 * marca usada em todo o resto do app (ícones, avatar, badge, o próprio
 * `#E0AFFF` de `TINTAS` acima) e passa a destoar por conta própria. Em vez
 * disso, o cartão em tela cheia (Balance do Wallet, o banner de Home, o
 * resultado de quiz) usa o `#E0AFFF` de sempre e se separa da malha por
 * borda + sombra (ver `CARTAO_DESTAQUE_BORDA` e o `shadow-[...]` já usado
 * nesses cartões), não por uma cor diferente.
 */
export const CARTAO_DESTAQUE_LILAS = "#E0AFFF"

/**
 * Borda sutil só para os cartões em tela cheia acima — é o que os separa da
 * malha de fundo agora que a cor de preenchimento voltou a ser a mesma do
 * resto da marca. `black/10` em vez de um tom fixo porque funciona sobre
 * qualquer uma das quatro tintas (lilás, azul, menta, lilás claro), sem
 * introduzir mais uma cor no sistema.
 */
export const CARTAO_DESTAQUE_BORDA = "border border-black/10"
