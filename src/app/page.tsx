import { Beneficios } from "@/components/marketing/beneficios"
import { CabecalhoMarketing } from "@/components/marketing/cabecalho-marketing"
import { ComoFunciona } from "@/components/marketing/como-funciona"
import { Divisor } from "@/components/marketing/divisor"
import { Heroi } from "@/components/marketing/heroi"
import { ExitModal } from "@/components/onboarding/exit-modal"
import { Tour } from "@/components/onboarding/tour"
import { RodapeMarketing } from "@/components/marketing/rodape-marketing"

/**
 * `planos.tsx` (preços) e `time.tsx` (equipe) continuam no projeto, sem
 * import nenhum aqui: este app é de uso interno, sem preço, sem plano e sem
 * vitrine de fundadores para mostrar. Ver DECISIONS.md.
 */

/**
 * A landing é 100% servidor: nenhuma dobra tem estado, então nada aqui carrega
 * JavaScript para o navegador além do que o Next já manda. As âncoras do
 * cabeçalho e o link "Ver como funciona" são navegação nativa. Sem hook, sem
 * listener, sem piscar.
 *
 * Cada dobra vive em `src/components/marketing/`, uma por arquivo: para mexer
 * nos planos você abre `planos.tsx` e não precisa entender o resto da página.
 *
 * A separação entre dobras é o `Divisor`, e não uma borda na própria seção: o
 * fio some nas duas pontas em vez de riscar a página de lado a lado. Ele fica
 * aqui, entre as dobras, porque separar é assunto de quem monta a página, não
 * de quem escreve a dobra.
 */
export default function PaginaInicial() {
  return (
    // `.malha-cortex` é o mesmo fundo de marca que a área logada usa em toda
    // tela (ver `src/app/app/layout.tsx`): sem ele, a landing pública ficava
    // com um branco liso que não parecia o mesmo produto do login pra cá.
    <div className="malha-cortex flex min-h-dvh flex-col">
      <CabecalhoMarketing />

      {/* A primeira parada do tour de boas-vindas mora aqui, ancorada no botão
          de entrar. Da segunda em diante, quem retoma é a casca do app. */}
      <Tour />
      <ExitModal />

      {/* `tabIndex={-1}` é o que faz o "Pular para o conteúdo" realmente mover
          o foco para cá, e não só rolar a página. */}
      <main id="conteudo" tabIndex={-1} className="flex-1">
        <Heroi />
        <Divisor />
        <Beneficios />
        <Divisor />
        <ComoFunciona />
      </main>

      <RodapeMarketing />
    </div>
  )
}
