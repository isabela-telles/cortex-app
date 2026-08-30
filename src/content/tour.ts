/**
 * O texto do tour de boas-vindas — seletor por idioma, mesmo esquema de
 * `site.ts`. Ver `tour.en.ts` / `tour.pt.ts` / `tour.es.ts` para o conteúdo
 * e `useTour()` abaixo para o pacote reativo ao idioma ativo.
 *
 * Ele roda uma vez, na primeira visita, e ATRAVESSA PÁGINAS: começa no site,
 * continua dentro do app e termina lá. A última parada é de propósito: ela
 * conta que o tour inteiro é código do projeto e pode ser mudado ou removido a
 * pedido, porque quem abriu este app tem que sair sabendo que manda nele.
 *
 * `pagina` é o endereço onde a parada acontece, e ele vale também pras telas de
 * dentro dele: "/app" acontece em "/app/clientes" também. Vazio significa "onde
 * a pessoa estiver". As paradas seguem a ordem desta lista, então elas são
 * também o roteiro da jornada: site, depois app.
 *
 * `alvo` é um seletor de CSS. Parada sem alvo aparece no centro da tela. Se o
 * alvo não existir na página (você renomeou a tela, tirou o menu), a parada é
 * PULADA em vez de quebrar o tour: veja `tour.tsx`.
 */
import { usePreferenciasDeAcessibilidade, type Idioma } from "@/lib/acessibilidade"
import { tour as en } from "./tour.en"
import { tour as pt } from "./tour.pt"
import { tour as es } from "./tour.es"

export type TourBundle = typeof en

const BUNDLES: Record<Idioma, TourBundle> = { en, pt, es }

/** Pacote de texto do tour no idioma ativo. Só pode ser chamado de dentro de um Client Component. */
export function useTour(): TourBundle {
  const { prefs } = usePreferenciasDeAcessibilidade()
  return BUNDLES[prefs.idioma]
}

// Pacote estático em inglês, para uso fora de componentes clientes.
export const tour = en
