import { redirect } from "next/navigation"

/**
 * A rota fica de propósito (endereço digitado à mão não pode virar 404), mas
 * não tem mais nenhuma porta de entrada na UI: o avatar da barra de topo não
 * aponta mais pra cá (ver `barra-superior.tsx`) e a aba "More" do celular
 * abre um painel próprio (`PainelMais`) em vez de navegar. Segurar uma
 * página vazia com "Nothing to configure here yet." só pra alguém digitar o
 * endereço é pior do que mandar direto pra Home, que é onde tudo o que
 * existe de verdade já está. Os quatro componentes que um dia formaram esta
 * página (SeletorDesignSystem, CaminhoDeCarreira, DadosExemplo, Perfil)
 * continuam em `src/components/app/settings/`, sem uso, caso a página volte.
 */
export default function PaginaConfiguracoes() {
  redirect("/app")
}
