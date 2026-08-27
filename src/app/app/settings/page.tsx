import type { Metadata } from "next"
import { marca, sistema } from "@/content/site"

const copy = sistema.configuracoes

export const metadata: Metadata = {
  title: `${copy.titulo} · ${marca.nome}`,
}

/**
 * Página esvaziada de propósito: sem seletor de design system, sem troca de
 * trilha, sem reset de dados de exemplo, sem perfil. Nenhum desses blocos
 * está pronto pra ficar exposto agora, e o avatar/nome na barra de topo
 * parou de apontar pra cá (ver `barra-superior.tsx`) — a única porta que
 * sobra é quem digitar o endereço à mão, e essa pessoa cai aqui, não num
 * erro 404.
 */
export default function PaginaConfiguracoes() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <p className="text-sm text-muted">Nothing to configure here yet.</p>
    </div>
  )
}
