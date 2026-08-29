import type { CareerPath } from "./types"

/**
 * Uma tinta por trilha de carreira, nas MESMAS quatro cores que já pintam os
 * quatro atalhos de Home (Learning topics, Quizzes, Mentoring, Credits) e o
 * cartão de destaque do Wallet: `lavender`, `sky`, `mint`, `#EDE3FF`.
 * Aplicado aqui ao ícone de cada tópico em Learn e aos filtros por trilha, pra
 * usar o mesmo sistema de cor em vez de inventar uma paleta nova.
 *
 * A ordem segue a ordem em que as trilhas nascem no seed (`cp-ux`, `cp-data`,
 * `cp-instructional`, `cp-swe`); uma trilha nova cai na quinta cor por `%`,
 * então nunca fica sem tinta.
 */
const TINTAS = ["var(--ds-lavender)", "var(--ds-sky)", "var(--ds-mint)", "#EDE3FF"]

export function tintaDaTrilha(caminhos: CareerPath[], caminhoId: string) {
  const indice = caminhos.findIndex((c) => c.id === caminhoId)
  return TINTAS[(indice < 0 ? 0 : indice) % TINTAS.length]
}

/**
 * Cartão cheio (não um ícone, não um badge) em vidro fosco: mesma receita da
 * `header` de `barra-superior.tsx` — `bg-canvas/55` (branco translúcido, já
 * que `--ds-canvas` é `#FFFFFF` no tema claro) + `backdrop-blur-md` — em vez
 * do lilás sólido `--ds-lavender` que essas telas usavam antes. Usado no Balance do
 * Wallet, no banner de Home e no resultado de quiz.
 */
export const CARTAO_DESTAQUE_BG = "bg-canvas/55 backdrop-blur-md"

/**
 * Borda sutil só para os cartões em tela cheia acima — é o que os separa da
 * malha de fundo por trás do vidro fosco. `border-hairline` porque é a mesma
 * linha usada nas outras superfícies claras do app (a busca do cabeçalho,
 * por exemplo), não uma cor inventada só para estes cartões.
 */
export const CARTAO_DESTAQUE_BORDA = "border border-hairline"
