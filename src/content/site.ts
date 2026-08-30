/**
 * TODA a copy do produto mora aqui (e nos irmãos `site.en.ts` / `site.pt.ts` /
 * `site.es.ts`, um por idioma).
 *
 * Este arquivo em si é só o seletor: `useSite()` olha pra preferência de
 * idioma guardada em `usePreferenciasDeAcessibilidade()` e devolve o pacote
 * de texto certo, pra qualquer componente cliente. As mesmas seis chaves
 * (`marca`, `landing`, `sistema`, `entrada`, `naoEncontrada`, `comoUsar`)
 * também são exportadas aqui como o pacote em inglês, estático, pra quem não
 * pode chamar hook (Server Components, `generateMetadata`, Storybook).
 *
 * Personalizar o app pra outro segmento ainda é editar só estes arquivos: as
 * três traduções têm exatamente a mesma forma, então trocar o inglês em
 * `site.en.ts` continua bastando pra maioria dos casos, e as traduções podem
 * ser refeitas depois com a mesma estrutura.
 */
import { usePreferenciasDeAcessibilidade, type Idioma } from "@/lib/acessibilidade"
import * as en from "./site.en"
import * as pt from "./site.pt"
import * as es from "./site.es"

export type SiteBundle = {
  marca: typeof en.marca
  landing: typeof en.landing
  sistema: typeof en.sistema
  entrada: typeof en.entrada
  naoEncontrada: typeof en.naoEncontrada
  comoUsar: typeof en.comoUsar
}

const BUNDLES: Record<Idioma, SiteBundle> = { en, pt, es }

/** Pacote de texto do idioma ativo. Só pode ser chamado de dentro de um Client Component. */
export function useSite(): SiteBundle {
  const { prefs } = usePreferenciasDeAcessibilidade()
  return BUNDLES[prefs.idioma]
}

// Pacote estático em inglês, para uso fora de componentes clientes (metadata,
// Server Components, Storybook).
export const marca = en.marca
export const landing = en.landing
export const sistema = en.sistema
export const entrada = en.entrada
export const naoEncontrada = en.naoEncontrada
export const comoUsar = en.comoUsar
